import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Inter, Playfair_Display } from "next/font/google";
import "@fortawesome/fontawesome-free/css/all.min.css";
import "./globals.css";
import Navbar from "@/components/navbar";
import Footer from "@/components/footer";
import { Toaster } from "sonner";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://grantcraft-writing-co.amsitservices.com"),
  title: {
    default: "GrantCraft Writing Co. | Grant Writing Services",
    template: "%s | GrantCraft Writing Co.",
  },
  description:
    "GrantCraft Writing Co. helps nonprofits win funding with expert grant research, proposal writing, editing, management, and fundraising strategy. 94% win rate, $48M+ secured.",
  keywords: [
    "grant writing",
    "grant writer",
    "nonprofit fundraising",
    "grant research",
    "proposal development",
    "grant management",
  ],
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://grantcraft-writing-co.amsitservices.com",
    siteName: "GrantCraft Writing Co.",
    title: "GrantCraft Writing Co. | Grant Writing Services",
    description:
      "Expert grant writing for nonprofits — research, proposals, editing, management. 94% win rate.",
    images: [{ url: "/images/og.jpg", width: 1344, height: 768, alt: "GrantCraft Writing Co." }],
  },
  twitter: {
    card: "summary_large_image",
    title: "GrantCraft Writing Co. | Grant Writing Services",
    description:
      "Expert grant writing for nonprofits — research, proposals, editing, management.",
    images: ["/images/og.jpg"],
  },
  robots: { index: true, follow: true },
};

function BackgroundBlobs() {
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
      <div className="absolute -left-40 -top-40 h-[480px] w-[480px] rounded-full bg-[#0f6b4f]/15 blur-[130px]" />
      <div className="absolute -right-40 top-1/3 h-[520px] w-[520px] rounded-full bg-[#d4a017]/15 blur-[150px]" />
      <div className="absolute bottom-0 left-1/4 h-[420px] w-[420px] rounded-full bg-[#1a8a66]/10 blur-[130px]" />
    </div>
  );
}

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="en" className={`${inter.variable} ${playfair.variable}`}>
      <body className="relative min-h-screen font-sans antialiased">
        <BackgroundBlobs />
        <Navbar />
        <main className="relative z-10">{children}</main>
        <Footer />
        <Toaster position="top-center" richColors closeButton />
      </body>
    </html>
  );
}
