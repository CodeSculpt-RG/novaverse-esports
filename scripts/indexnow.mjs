import { createHash } from "node:crypto";
import { mkdir, open, readFile, rename, unlink, writeFile } from "node:fs/promises";

const origin = "https://www.novaverseesports.in";
const state = ".indexnow";
const timeout = () => AbortSignal.timeout(15_000);
const digest = (value) => createHash("sha256").update(value).digest("hex");
const key = process.env.INDEXNOW_KEY;
const [revision, ...paths] = process.argv.slice(2);
const publicPaths = /^\/(?:about|services|events|partners|blogs(?:\/[a-z0-9]+(?:-[a-z0-9]+)*)?|contact|privacy-policy|terms-of-service)?$/i;

if (!key || !/^[a-zA-Z0-9-]{8,128}$/.test(key) || !revision || !paths.length || paths.length > 100 || paths.some((path) => !publicPaths.test(path))) {
  console.error("Set INDEXNOW_KEY and pass a meaningful change identifier followed by 1–100 canonical public paths.");
  process.exit(1);
}

await mkdir(state, { recursive: true });
const lockPath = `${state}/submit.lock`;
const lock = await open(lockPath, "wx");
try {
  const receiptPath = `${state}/receipts.json`;
  const receipts = JSON.parse(await readFile(receiptPath, "utf8").catch((error) => {
    if (error.code !== "ENOENT") throw error;
    return "{}";
  }));
  const urls = [...new Set(paths.map((path) => new URL(path, origin).href))];
  const changed = urls.filter((url) => !receipts[digest(`${url}\n${revision}`)]);
  if (!changed.length) {
    console.log("All URLs in this change have already been accepted.");
  } else {
    const writeReceipts = async () => {
      await writeFile(`${receiptPath}.tmp`, JSON.stringify(receipts));
      await rename(`${receiptPath}.tmp`, receiptPath);
    };
    if (Date.now() < (receipts.nextAttempt ?? 0)) throw new Error("Submit at most one batch per minute or after the server's retry window.");
    const keyLocation = `${origin}/${key}.txt`;
    const verification = await fetch(keyLocation, { redirect: "error", signal: timeout() });
    if (!verification.ok || (await verification.text()).trim() !== key) throw new Error("The production IndexNow key file could not be verified.");
    receipts.nextAttempt = Date.now() + 60_000;
    await writeReceipts();
    const response = await fetch("https://api.indexnow.org/indexnow", {
      method: "POST",
      headers: { "Content-Type": "application/json; charset=utf-8" },
      body: JSON.stringify({ host: new URL(origin).hostname, key, keyLocation, urlList: changed }),
      signal: timeout(),
    });
    console.log(`IndexNow HTTP ${response.status} for ${changed.length} URL(s).`);
    if (response.status === 200 || response.status === 202) {
      for (const url of changed) receipts[digest(`${url}\n${revision}`)] = true;
      await writeReceipts();
    } else {
      const retryAfter = response.headers.get("retry-after");
      if (retryAfter) {
        const retryAt = /^\d+$/.test(retryAfter) ? Date.now() + Number(retryAfter) * 1000 : Date.parse(retryAfter);
        if (Number.isFinite(retryAt)) receipts.nextAttempt = Math.max(receipts.nextAttempt, retryAt);
        await writeReceipts();
      }
      process.exitCode = 1;
    }
  }
} finally {
  await lock.close();
  await unlink(lockPath);
}
