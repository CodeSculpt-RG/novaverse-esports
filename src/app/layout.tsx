import type { Metadata } from "next";
import { Poppins } from "next/font/google";
import { SITE_NAME, SITE_ORIGIN } from "@/lib/seo";
import { LoadingScreen } from "@/components/LoadingScreen";
import { CustomCursor } from "@/components/CustomCursor";
import { Analytics } from "@/components/Analytics";
import "./globals.css";

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  display: "swap",
  weight: ["300", "400", "500", "600", "700", "800", "900"],
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_ORIGIN),
  title: SITE_NAME,
  icons: {
    icon: { url: "/favicon.png", sizes: "192x192", type: "image/png" },
    apple: "/favicon.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en-IN"
      className={`${poppins.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <body className="min-h-full flex flex-col font-sans bg-brand-navy text-foreground" suppressHydrationWarning>
        <noscript><style>{".site-loading-screen{display:none} .hero-enter{animation:none} main [style*='opacity:0;'],main [style$='opacity:0']{opacity:1!important;transform:none!important}"}</style></noscript>
        <LoadingScreen />
        <CustomCursor />
        {process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID && <Analytics />}
        {children}
      </body>
    </html>
  );
}
