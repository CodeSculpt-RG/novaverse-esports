import assert from "node:assert/strict";
import { request } from "node:http";
import { request as requestHttps } from "node:https";

const canonical = "https://www.novaverseesports.in";
const siteHost = new URL(canonical).host;
const origin = new URL(process.argv[2] ?? "http://127.0.0.1:3000");
const local = origin.hostname === "127.0.0.1" || origin.hostname === "localhost";
const required = ["/", "/about", "/services", "/events", "/partners", "/blogs", "/contact", "/privacy-policy", "/terms-of-service"];

function get(input, { host = local ? siteHost : undefined, agent = "Mozilla/5.0", method = "GET" } = {}) {
  const url = new URL(input, origin);
  return new Promise((resolve, reject) => {
    const send = url.protocol === "https:" ? requestHttps : request;
    const req = send(url, {
      method,
      headers: { "User-Agent": agent, ...(host && { Host: host }) },
      timeout: 20_000,
    }, (res) => {
      res.setEncoding("utf8");
      let body = "";
      res.on("data", (chunk) => { body += chunk; });
      res.on("end", () => resolve({ status: res.statusCode, headers: res.headers, body }));
      res.on("error", reject);
    });
    req.on("timeout", () => req.destroy(new Error(`Timed out: ${url}`)));
    req.on("error", reject);
    req.end();
  });
}

const attribute = (tag, name) => tag.match(new RegExp(`\\s${name}="([^"]*)"`, "i"))?.[1];
const meta = (html, attributeName, value) => [...html.matchAll(/<meta\b[^>]*>/gi)]
  .map(([tag]) => tag).find((tag) => attribute(tag, attributeName) === value);
const content = (html, attributeName, value) => attribute(meta(html, attributeName, value) ?? "", "content");
const noindex = (value) => /\bnoindex\b/i.test(value ?? "");

const [robots, sitemap, social, favicon] = await Promise.all([
  get("/robots.txt"), get("/sitemap.xml"), get("/social-preview.png", { method: "HEAD" }), get("/favicon.png", { method: "HEAD" }),
]);
assert.equal(robots.status, 200);
assert.match(robots.headers["content-type"], /^text\/plain/);
assert.match(robots.body, /^User-Agent: \*\r?\nAllow: \/\r?\n/i);
assert.ok(robots.body.includes(`Sitemap: ${canonical}/sitemap.xml`));
assert.doesNotMatch(robots.body, /^Disallow:\s*\S/m);
assert.equal(sitemap.status, 200);
assert.match(sitemap.headers["content-type"], /(?:application|text)\/xml/);
assert.equal(social.status, 200);
assert.match(social.headers["content-type"], /^image\/png/);
assert.equal(favicon.status, 200);
assert.match(favicon.headers["content-type"], /^image\/png/);
const entries = [...sitemap.body.matchAll(/<url>\s*<loc>([^<]+)<\/loc>(?:\s*<lastmod>[^<]+<\/lastmod>)?\s*<\/url>/g)];
assert.match(sitemap.body.replace(/<url>\s*<loc>[^<]+<\/loc>(?:\s*<lastmod>[^<]+<\/lastmod>)?\s*<\/url>/g, ""), /^<\?xml[^?]*\?>\s*<urlset[^>]*xmlns="http:\/\/www\.sitemaps\.org\/schemas\/sitemap\/0\.9"[^>]*>\s*<\/urlset>\s*$/);
const urls = entries.map(([, url]) => url);
assert.equal(new Set(urls).size, urls.length, "Sitemap contains duplicate URLs");
const paths = new Set(urls.map((url) => {
  const parsed = new URL(url);
  assert.equal(parsed.origin, canonical);
  assert.equal(url, canonical + parsed.pathname);
  assert.ok(required.includes(parsed.pathname) || /^\/blogs\/[^/]+$/.test(parsed.pathname), `Unexpected sitemap route ${url}`);
  return parsed.pathname;
}));
for (const path of required) assert.ok(paths.has(path), `Missing sitemap route ${path}`);

const titles = new Set();
const descriptions = new Set();
const links = new Set();
let schemaCount = 0;
for (const path of paths) {
  const page = await get(path);
  assert.equal(page.status, 200, path);
  const head = page.body.match(/<head>([\s\S]*?)<\/head>/i)?.[1] ?? "";
  const title = head.match(/<title>([^<]+)<\/title>/i)?.[1];
  const description = content(head, "name", "description");
  assert.ok(title && !titles.has(title), `Missing or duplicate title at ${path}`);
  assert.ok(description && !descriptions.has(description), `Missing or duplicate description at ${path}`);
  titles.add(title);
  descriptions.add(description);
  const canonicals = [...head.matchAll(/<link\b[^>]*>/gi)].map(([tag]) => tag)
    .filter((tag) => attribute(tag, "rel") === "canonical").map((tag) => attribute(tag, "href"));
  assert.deepEqual(canonicals.map((url) => new URL(url).href), [canonical + path], path);
  assert.ok(!noindex(content(head, "name", "robots")) && !noindex(page.headers["x-robots-tag"]), `Noindex at ${path}`);
  assert.ok(content(head, "name", "robots")?.includes("index"));
  assert.equal(new URL(content(head, "property", "og:url")).href, canonical + path, path);
  assert.equal(content(head, "property", "og:image:width"), "1200");
  assert.equal(content(head, "property", "og:image:height"), "630");
  assert.equal(content(head, "name", "twitter:card"), "summary_large_image");
  assert.equal([...page.body.matchAll(/<h1(?:\s|>)/gi)].length, 1, `Expected one server-rendered H1 at ${path}`);
  const schemas = [...page.body.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)];
  assert.ok(schemas.length, `No JSON-LD at ${path}`);
  for (const [, raw] of schemas) {
    const data = JSON.parse(raw);
    assert.equal(data["@context"], "https://schema.org");
    assert.ok(data["@graph"]?.length && data["@graph"].every((node) => node["@type"]));
    schemaCount += data["@graph"].length;
  }
  for (const [image] of page.body.matchAll(/<img\b[^>]*>/gi)) {
    assert.notEqual(attribute(image, "alt"), undefined, `Image missing alt at ${path}`);
  }
  for (const [anchor] of page.body.matchAll(/<a\b[^>]*>/gi)) {
    const href = attribute(anchor, "href");
    if (!href || href.startsWith("#")) continue;
    const target = new URL(href.replaceAll("&amp;", "&"), canonical + path);
    if (target.origin === canonical) links.add(target.pathname + target.search);
  }
}

for (const path of paths) assert.ok(links.has(path), `Sitemap route has no internal link: ${path}`);
for (const path of links) {
  if (!paths.has(path)) assert.equal((await get(path, { method: "HEAD" })).status, 200, `Broken or redirecting internal link: ${path}`);
}
for (const agent of ["Googlebot", "bingbot"]) {
  const page = await get("/", { agent });
  assert.equal(page.status, 200, agent);
  assert.ok(!noindex(page.headers["x-robots-tag"]) && page.body.includes(`rel="canonical" href="${canonical}`), agent);
}
for (const path of ["/seo-regression-missing", "/blogs/seo-regression-missing"]) assert.equal((await get(path)).status, 404, path);
const trailing = await get("/services/?seo=1");
assert.equal(trailing.status, 308);
assert.equal(new URL(trailing.headers.location, canonical).pathname + new URL(trailing.headers.location, canonical).search, "/services?seo=1");
assert.equal((await get("/unconfigured-indexnow-key.txt")).status, 404);
if (local) {
  const preview = await get("/", { host: "localhost" });
  assert.ok(noindex(preview.headers["x-robots-tag"]), "Noncanonical host needs noindex");
  const previewRobots = await get("/robots.txt", { host: "localhost" });
  assert.doesNotMatch(previewRobots.body, /sitemap:/i);
} else {
  for (const base of ["http://novaverseesports.in", "https://novaverseesports.in", "http://www.novaverseesports.in"]) {
    let url = new URL("/services?seo=1", base);
    for (let hop = 0; hop < 3 && url.origin !== canonical; hop += 1) {
      const redirect = await get(url);
      assert.ok([301, 308].includes(redirect.status), `${url} must permanently redirect`);
      url = new URL(redirect.headers.location, url);
      assert.equal(url.pathname + url.search, "/services?seo=1");
    }
    assert.equal(url.origin, canonical);
  }
}
console.log(`SEO checks passed for ${paths.size} sitemap pages, ${links.size} internal targets and ${schemaCount} JSON-LD nodes.`);
