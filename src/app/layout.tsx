import type { Metadata } from "next";
import { ClerkProvider } from "@clerk/nextjs";
import { Inter, Orbitron } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const orbitron = Orbitron({
  variable: "--font-orbitron",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800", "900"],
});

export const metadata: Metadata = {
  title: "NovaVerse Esports | India's Next-Generation Esports Universe",
  description: "Built for players, creators, tournaments, and competitive gaming culture.",
  openGraph: {
    title: "NovaVerse Esports",
    description: "Enter the NovaVerse. India's premier esports ecosystem.",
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
      className={`${inter.variable} ${orbitron.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <body className="min-h-full flex flex-col font-sans bg-brand-navy text-foreground" suppressHydrationWarning>
        <ClerkProvider signInUrl="/admin/login">
          {children}
        </ClerkProvider>
      </body>
    </html>
  );
}
