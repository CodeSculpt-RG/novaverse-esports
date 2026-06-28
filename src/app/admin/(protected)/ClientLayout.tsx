"use client";

import { AdminShell } from "@/components/admin/AdminShell";

export default function ClientLayout({ children }: { children: React.ReactNode }) {
  return <AdminShell>{children}</AdminShell>;
}
