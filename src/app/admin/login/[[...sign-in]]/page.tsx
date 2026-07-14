import { SignIn } from "@clerk/nextjs";
import Link from "next/link";

export default function AdminLoginPage() {
  return (
    <main className="min-h-screen bg-[#050806] text-white">
      <div className="mx-auto flex min-h-screen max-w-7xl items-center justify-center px-6 py-20">
        <div className="w-full max-w-md">
          <div className="mb-8 text-center">
            <Link href="/" className="inline-block">
              <div className="text-2xl font-black uppercase tracking-[0.18em]">
                <span className="text-white">NOVA</span>{" "}
                <span className="text-[#9DFF3F]">VERSE</span>
              </div>
              <div className="mt-1 text-xs font-bold uppercase tracking-[0.35em] text-[#9DFF3F]">
                Esports
              </div>
            </Link>

            <h1 className="mt-8 text-3xl font-black uppercase tracking-tight">
              Admin Login
            </h1>
            <p className="mt-3 text-sm leading-6 text-white/60">
              Secure access for NovaVerse Esports administrators.
            </p>
          </div>

          <div className="rounded-3xl border border-[#9DFF3F]/20 bg-[#101714]/80 p-4 shadow-[0_0_80px_rgba(157,255,63,0.12)]">
            <SignIn
              path="/admin/login"
              routing="path"
              forceRedirectUrl="/admin/dashboard"
              fallbackRedirectUrl="/admin/dashboard"
              signUpForceRedirectUrl="/admin/dashboard"
              signUpFallbackRedirectUrl="/admin/dashboard"
            />
          </div>
        </div>
      </div>
    </main>
  );
}
