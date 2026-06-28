export const dynamic = "force-dynamic";

import ClientLayout from "./ClientLayout";
import { requireAdmin } from "@/lib/auth/requireAdmin";

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  await requireAdmin();
  return <ClientLayout>{children}</ClientLayout>;
}
