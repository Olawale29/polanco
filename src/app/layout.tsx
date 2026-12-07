import type { Metadata, Viewport } from "next";
import "./globals.css";
import { AccountProvider } from "@/hooks/useAccount";
import { CartProvider } from "@/hooks/useCart";
import { MobileBottomNav } from "@/components/layout/MobileBottomNav";

const siteUrl = process.env.VERCEL_PROJECT_PRODUCTION_URL
  ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
  : "http://localhost:3000";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "Polanco Exotic Cars — The Runway",
  description:
    "An editorial digital showroom for Polanco Exotic Cars, Lagos. Walk the runway, open every car, hear the engines and enquire on WhatsApp.",
  openGraph: {
    title: "Polanco Exotic Cars — The Runway",
    description: "Walk the runway of cars on the Polanco floor in Lagos.",
    images: ["/images/vehicles/huracan-green/01.webp"],
  },
  robots: { index: false, follow: false },
};

export const viewport: Viewport = {
  themeColor: "#f4f0e8",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en-NG">
      <body>
        <AccountProvider>
          <CartProvider>
            {children}
            <MobileBottomNav />
          </CartProvider>
        </AccountProvider>
      </body>
    </html>
  );
}
