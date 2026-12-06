import { ClerkProvider } from "@clerk/nextjs";
import { privateMetadata } from "@/lib/seo";

export const metadata = privateMetadata;

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return <ClerkProvider signInUrl="/admin/login">{children}</ClerkProvider>;
}
