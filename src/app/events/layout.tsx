import { PageStructuredData } from "@/components/SeoStructuredData";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata("/events");

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <PageStructuredData path="/events" type="CollectionPage" />
      {children}
    </>
  );
}
