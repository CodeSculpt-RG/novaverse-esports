import { privateMetadata } from "@/lib/seo";
import { ClerkProvider, SignOutButton } from "@clerk/nextjs";
import Link from "next/link";
import { Home } from "lucide-react";

export const metadata = privateMetadata;

export default async function UnauthorizedPage({ searchParams }: { searchParams: Promise<{ email?: string }> }) {
  const email = (await searchParams).email ?? "unknown";

  return (
    <ClerkProvider signInUrl="/admin/login">
    <main className="min-h-screen bg-[#050806] text-white">
      <div className="mx-auto flex min-h-screen max-w-2xl flex-col items-center justify-center px-6 text-center">
        <div className="mb-8 rounded-full bg-red-500/10 p-4">
          <svg className="h-12 w-12 text-red-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
          </svg>
        </div>

        <h1 className="text-3xl font-black uppercase tracking-tight">Access Denied</h1>
        
        <p className="mt-4 text-base leading-7 text-white/70">
          This account is signed in but is not authorized to access the NovaVerse admin dashboard.
        </p>

        <div className="mt-6 w-full max-w-sm rounded-lg border border-red-500/20 bg-red-500/5 p-4">
          <p className="text-sm font-medium text-white/50">Current Signed-In Email:</p>
          <p className="mt-1 font-mono text-lg font-bold text-white">{email}</p>
        </div>

        <div className="mt-10 flex flex-col gap-4 sm:flex-row">
          <Link
            href="/"
            className="flex items-center justify-center gap-2 rounded-md border border-white/10 bg-white/5 px-6 py-3 text-sm font-bold uppercase tracking-wide transition-colors hover:bg-white/10"
          >
            <Home size={16} />
            Back to Website
          </Link>
          
          <div className="flex flex-1 items-center justify-center rounded-md bg-[#9DFF3F] px-6 py-3 text-sm font-black uppercase tracking-wide text-black transition-colors hover:bg-[#9DFF3F]/80">
            <SignOutButton redirectUrl="/admin/login">
              Sign Out & Switch Account
            </SignOutButton>
          </div>
        </div>
      </div>
    </main>
    </ClerkProvider>
  );
}
