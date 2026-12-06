import type { MetadataRoute } from "next";
import { headers } from "next/headers";
import { absoluteUrl, SITE_HOST } from "@/lib/seo";

export default async function robots(): Promise<MetadataRoute.Robots> {
  const host = (await headers()).get("host");
  return {
    rules: { userAgent: "*", allow: "/" },
    ...(host === SITE_HOST && { sitemap: absoluteUrl("/sitemap.xml") }),
  };
}
