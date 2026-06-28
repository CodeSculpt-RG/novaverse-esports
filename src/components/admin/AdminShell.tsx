"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { UserButton } from "@clerk/nextjs";
import { BarChart3, BriefcaseBusiness, FileText, Gamepad2, Home, Settings, Trophy, UsersRound } from "lucide-react";
import { Logo } from "@/components/brand/Logo";

const links = [
  { label: "Dashboard", href: "/admin/dashboard", icon: BarChart3 },
  { label: "Events", href: "/admin/events", icon: Trophy },
  { label: "Blogs", href: "/admin/blogs", icon: FileText },
  { label: "Partners", href: "/admin/partners", icon: BriefcaseBusiness },
  { label: "Services", href: "/admin/services", icon: Gamepad2 },
  { label: "Team", href: "/admin/team", icon: UsersRound },
  { label: "Settings", href: "/admin/settings", icon: Settings },
];

export function AdminShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  return (
    <div className="min-h-screen bg-[#050806] text-white">
      <aside className="fixed inset-y-0 left-0 z-40 hidden w-[260px] border-r border-[rgba(157,255,63,0.16)] bg-[#0B0F0D] px-5 py-6 lg:block">
        <Logo />
        <nav className="mt-10 space-y-2">
          {links.map((link) => {
            const Icon = link.icon;
            const active = pathname === link.href || pathname.startsWith(`${link.href}/`);
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`flex h-11 items-center gap-3 rounded-md px-3 text-sm font-bold uppercase tracking-[0.08em] transition-colors ${
                  active ? "bg-[#9DFF3F] text-black" : "text-white/62 hover:bg-white/[0.04] hover:text-[#9DFF3F]"
                }`}
              >
                <Icon size={17} />
                {link.label}
              </Link>
            );
          })}
        </nav>
        <Link
          href="/"
          className="absolute bottom-6 left-5 right-5 flex h-11 items-center justify-center gap-2 rounded-md border border-white/10 text-xs font-black uppercase tracking-[0.12em] text-white/65 transition-colors hover:border-[#9DFF3F]/50 hover:text-[#9DFF3F]"
        >
          <Home size={16} />
          View Website
        </Link>
      </aside>

      <div className="lg:pl-[260px]">
        <header className="sticky top-0 z-30 border-b border-[rgba(157,255,63,0.14)] bg-[#050806]/88 backdrop-blur-xl">
          <div className="flex min-h-[72px] items-center justify-between gap-4 px-5 lg:px-8">
            <div className="lg:hidden">
              <Logo />
            </div>
            <div className="hidden lg:block">
              <p className="text-[10px] font-black uppercase tracking-[0.26em] text-[#9DFF3F]">NovaVerse Admin</p>
              <p className="mt-1 text-sm text-white/55">Manage live website content securely.</p>
            </div>
            <div className="flex items-center gap-3">
              <Link href="/" className="hidden text-[11px] font-black uppercase tracking-[0.14em] text-white/55 transition-colors hover:text-[#9DFF3F] sm:block">
                View Website
              </Link>
              <UserButton />
            </div>
          </div>
          <nav className="flex gap-2 overflow-x-auto px-5 pb-4 lg:hidden">
            {links.map((link) => {
              const active = pathname === link.href || pathname.startsWith(`${link.href}/`);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`whitespace-nowrap rounded-full px-4 py-2 text-[11px] font-black uppercase tracking-[0.1em] ${
                    active ? "bg-[#9DFF3F] text-black" : "bg-white/[0.05] text-white/65"
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>
        </header>
        <main className="px-5 py-8 lg:px-8">{children}</main>
      </div>
    </div>
  );
}
