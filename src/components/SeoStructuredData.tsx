import { absoluteUrl, pages, SITE_NAME, type PublicPath } from "@/lib/seo";
import { SOCIAL_LINKS } from "@/lib/constants";
import { SERVICES } from "@/lib/services";

const organizationId = absoluteUrl("/#organization");
const websiteId = absoluteUrl("/#website");

export function JsonLd({ data }: { data: Record<string, unknown> }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}

export function PageStructuredData({ path, type = "WebPage" }: { path: PublicPath; type?: string }) {
  const [name, description] = pages[path];
  const url = absoluteUrl(path);
  const graph: Record<string, unknown>[] = [
    { "@type": type, "@id": `${url}#webpage`, url, name, description, inLanguage: "en-IN", isPartOf: { "@id": websiteId } },
  ];

  if (path === "/") {
    graph.push(
      { "@type": "Organization", "@id": organizationId, name: SITE_NAME, url, description, logo: absoluteUrl("/novaverse-logo.png"), email: "contact@novaverseesports.in", sameAs: [SOCIAL_LINKS.INSTAGRAM, SOCIAL_LINKS.YOUTUBE, SOCIAL_LINKS.LINKEDIN] },
      { "@type": "WebSite", "@id": websiteId, name: SITE_NAME, url, inLanguage: "en-IN", publisher: { "@id": organizationId } },
    );
  }

  if (path === "/services") {
    graph.push(...SERVICES.map((service) => ({
      "@type": "Service",
      name: service.title,
      description: service.description,
      url,
      provider: { "@id": organizationId },
    })));
  }

  return <JsonLd data={{ "@context": "https://schema.org", "@graph": graph }} />;
}
