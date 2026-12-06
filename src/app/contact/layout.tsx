import { PageStructuredData } from "@/components/SeoStructuredData";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata("/contact");

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <PageStructuredData path="/contact" type="ContactPage" />
      {children}
    </>
  );
}
