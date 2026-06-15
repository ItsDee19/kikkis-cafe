import type { Metadata, Viewport } from "next";
import { Playfair_Display, DM_Sans, Cormorant_Garamond } from "next/font/google";
import SmoothScrollProvider from "@/components/providers/SmoothScrollProvider";
import "./globals.css";

// Display / hero — warm, bookish. Italic used heavily for headlines.
const playfair = Playfair_Display({
  subsets: ["latin"],
  weight: ["400", "700"],
  style: ["normal", "italic"],
  variable: "--font-playfair",
  display: "swap",
});

// Body / UI — clean, unpretentious.
const dmSans = DM_Sans({
  subsets: ["latin"],
  weight: ["300", "400", "500"],
  variable: "--font-dmsans",
  display: "swap",
});

// Accent / price — elegant, thin.
const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "400", "500"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});

export const metadata: Metadata = {
  // TODO: set production domain once deployed
  metadataBase: new URL("https://kikkis-cafe.vercel.app"),
  title: "Kikki's Cafe Raipur | Pure Veg Comfort Café Since 2015",
  description:
    "Raipur's favourite comfort café. 100% pure vegetarian Chinese, Continental, Italian & South Indian food. Beautiful interiors, books to read, GE Road near Vivekananda Ashram.",
  keywords: [
    "kikki's cafe",
    "kikkis cafe raipur",
    "pure veg cafe raipur",
    "chinese food raipur",
    "best cafe raipur",
  ],
  authors: [{ name: "Kikki's Cafe" }],
  openGraph: {
    title: "Kikki's Cafe Raipur",
    description:
      "Founded with love in 2015. Locally sourced goodness with a healthful twist.",
    type: "website",
    locale: "en_IN",
    siteName: "Kikki's Cafe",
    // TODO: og:image — cold coffee hero shot or sizzler photo
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#1a1208",
  colorScheme: "dark",
};

// LocalBusiness structured data (Section 9 of the brief).
const jsonLd = {
  "@context": "https://schema.org",
  "@type": "CafeOrCoffeeShop",
  name: "Kikki's Cafe",
  description:
    "Raipur's favourite comfort café. 100% pure vegetarian. Founded 2015.",
  servesCuisine: ["Chinese", "Continental", "Italian", "South Indian", "Fast Food"],
  priceRange: "₹₹",
  telephone: "+91-77122-28425",
  address: {
    "@type": "PostalAddress",
    streetAddress: "Great Eastern Road, Near Vivekananda Ashram",
    addressLocality: "Raipur",
    addressRegion: "Chhattisgarh",
    postalCode: "492001",
    addressCountry: "IN",
  },
  openingHours: "Mo-Su 12:00-23:00",
  aggregateRating: {
    "@type": "AggregateRating",
    ratingValue: "3.9",
    reviewCount: "1536",
  },
  sameAs: ["https://www.instagram.com/kikkis_cafe_/"],
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      className={`${playfair.variable} ${dmSans.variable} ${cormorant.variable}`}
    >
      <body className="grain-overlay antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <SmoothScrollProvider>{children}</SmoothScrollProvider>
      </body>
    </html>
  );
}
