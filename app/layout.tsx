import type { Metadata, Viewport } from "next";
import { Playfair_Display, Poppins } from "next/font/google";
import { site } from "@/lib/site";
import "./globals.css";

const serif = Playfair_Display({ variable: "--font-serif", subsets: ["latin"], display: "swap" });
const sans = Poppins({ variable: "--font-sans", subsets: ["latin"], weight: ["300", "400", "500", "600"], display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "Flora Jewels Indore | Biggest Artificial Jewellery Store in Indore",
    template: "%s | Flora Jewels Indore",
  },
  description: site.description,
  keywords: [
    "artificial jewellery Indore",
    "imitation jewellery store Indore",
    "Flora Jewels",
    "kundan jewellery Indore",
    "bridal jewellery sets Indore",
    "earrings shop Indore",
    "necklace sets Indore",
    "Bank Colony Indore jewellery",
    "Narendra Tiwari Marg",
  ],
  applicationName: site.name,
  authors: [{ name: site.name }],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "/",
    siteName: site.name,
    title: "Flora Jewels – Indore's Biggest Artificial Jewellery Store",
    description: site.description,
  },
  twitter: {
    card: "summary_large_image",
    title: "Flora Jewels – Indore's Biggest Artificial Jewellery Store",
    description: site.description,
  },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large" } },
  category: "shopping",
  formatDetection: { telephone: true, address: true },
};

export const viewport: Viewport = {
  themeColor: "#d6246e",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en-IN" className={`${serif.variable} ${sans.variable}`}>
      <body>{children}</body>
    </html>
  );
}
