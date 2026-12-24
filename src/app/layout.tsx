import type { Metadata } from "next";
import { Cormorant_Garamond, DM_Sans } from "next/font/google";
import "./globals.css";
import { SmoothScrollProvider } from "@/components/SmoothScrollProvider";
import { CartProvider } from "@/components/CartContext";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { CartDrawer } from "@/components/CartDrawer";
import { ScrollProgress } from "@/components/ScrollProgress";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-dm-sans",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://beejom.example"),
  title: {
    default: "Beejom — A living world, rooted in nature.",
    template: "%s | Beejom",
  },
  description:
    "People, animals, soil, craft and community. Stay at Beejom Gram Sanctuary or Shreevanam, explore six regenerative worlds, and take a piece of Beejom home.",
  openGraph: {
    type: "website",
    siteName: "Beejom",
    title: "Beejom — A living world, rooted in nature.",
    description:
      "A living farm ecosystem: indigenous cattle, food forests, weaving, pottery, stays and stories.",
    images: [{ url: "/images/hero-farm.jpg", width: 1678, height: 937, alt: "Beejom farm at sunset" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Beejom — A living world, rooted in nature.",
    description: "Come closer to the land.",
    images: ["/images/hero-farm.jpg"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${cormorant.variable} ${dmSans.variable}`}>
      <body className="min-h-screen bg-[#F6F0E4] font-sans text-[#40342D] antialiased">
        <SmoothScrollProvider>
          <CartProvider>
            <a
              href="#main-content"
              className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-[#2F4728] focus:px-4 focus:py-2 focus:text-white"
            >
              Skip to content
            </a>
            <ScrollProgress />
            <Navbar />
            <main id="main-content">{children}</main>
            <Footer />
            <CartDrawer />
          </CartProvider>
        </SmoothScrollProvider>
      </body>
    </html>
  );
}
