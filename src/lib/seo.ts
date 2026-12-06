import type { Metadata } from "next";

export const SITE_NAME = "NovaVerse Esports";
export const SITE_ORIGIN = "https://www.novaverseesports.in";
export const SITE_HOST = new URL(SITE_ORIGIN).hostname;

export const pages = {
  "/": ["NovaVerse Esports | Esports & Gaming Solutions India", "NovaVerse Esports connects gaming communities and brands in India through esports tournaments, event production, gaming content and partnerships."],
  "/about": ["About NovaVerse Esports | Team & Vision", "Meet the team behind NovaVerse Esports and learn how it works with players, creators and brands in Indian competitive gaming."],
  "/services": ["Esports Event Management & Production | NovaVerse Esports", "Explore NovaVerse Esports services for tournament operations, white-label production, gaming brand activations, content and media rights."],
  "/events": ["Esports Tournaments & Gaming Events | NovaVerse Esports", "Explore NovaVerse Esports tournaments, discover competitive gaming formats and find registration information for upcoming events."],
  "/partners": ["Gaming & Esports Partnerships | NovaVerse Esports", "Explore partnership opportunities with NovaVerse Esports, from tournament integrations and sponsorships to gaming community engagement."],
  "/blogs": ["Indian Esports News & Insights | NovaVerse Esports", "Read NovaVerse Esports updates and perspectives on Indian esports, competitive gaming, tournaments and player welfare."],
  "/contact": ["Contact NovaVerse Esports | Gaming & Event Inquiries", "Contact NovaVerse Esports to discuss tournament production, gaming brand activations, partnerships or general inquiries."],
  "/privacy-policy": ["Privacy Policy | NovaVerse Esports", "Read how NovaVerse Esports handles personal information and how to contact the team about privacy."],
  "/terms-of-service": ["Terms of Service | NovaVerse Esports", "Read the terms that govern use of the NovaVerse Esports website, services and content."],
} as const;

export type PublicPath = keyof typeof pages;

export function absoluteUrl(path: string) {
  return new URL(path, SITE_ORIGIN).href;
}

export function blogPath(slug: string) {
  return `/blogs/${encodeURIComponent(slug)}`;
}

export function isArticleIndexable(content?: string | null) {
  const body = content?.trim();
  return Boolean(body && !/^\[sample\b/i.test(body));
}

export function articleImageUrl(value?: string | null) {
  if (!value) return;
  try {
    const url = new URL(value, SITE_ORIGIN);
    if (url.protocol === "https:" && !url.username && !url.password) return url.href;
  } catch {
    return;
  }
}

export function pageMetadata(path: PublicPath): Metadata {
  const [title, description] = pages[path];
  return publicMetadata(path, title, description);
}

export function publicMetadata(path: string, title: string, description: string, articleImage?: string | null): Metadata {
  const url = absoluteUrl(path);
  const socialImage = { url: absoluteUrl("/social-preview.png"), width: 1200, height: 630, alt: SITE_NAME };
  return {
    title,
    description,
    alternates: { canonical: url },
    robots: { index: true, follow: true, "max-image-preview": "large" },
    openGraph: {
      title,
      description,
      url,
      siteName: SITE_NAME,
      locale: "en_IN",
      type: articleImage === undefined ? "website" : "article",
      images: [socialImage, ...(articleImage ? [{ url: articleImage, alt: title }] : [])],
    },
    twitter: { card: "summary_large_image", title, description, images: [socialImage] },
  };
}

export const privateMetadata: Metadata = {
  robots: { index: false, follow: false },
};
