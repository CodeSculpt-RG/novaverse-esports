import type { Metadata } from "next";
import { ClerkProvider } from "@clerk/nextjs";
import { Poppins } from "next/font/google";
import { LoadingScreen } from "@/components/LoadingScreen";
import { CustomCursor } from "@/components/CustomCursor";
import "./globals.css";

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800", "900"],
});

export const metadata: Metadata = {
  title: "NovaVerse Esports | Next-Generation Esports Universe",
  description: "Built for players, creators, tournaments, and competitive gaming culture.",
  openGraph: {
    title: "NovaVerse Esports",
    description: "Enter the NovaVerse. Premier esports ecosystem.",
    type: "website",
    url: "https://novaverseesports.in",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${poppins.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <body className="min-h-full flex flex-col font-sans bg-brand-navy text-foreground" suppressHydrationWarning>
        <LoadingScreen />
        <CustomCursor />
        <ClerkProvider signInUrl="/admin/login">
          {children}
        </ClerkProvider>
      </body>
    </html>
  );
}
