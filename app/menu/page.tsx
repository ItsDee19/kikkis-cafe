import type { Metadata } from "next";
import Nav from "@/components/sections/Nav";
import Footer from "@/components/sections/Footer";
import MenuFull from "@/components/sections/MenuFull";
import VegBadge from "@/components/ui/VegBadge";
import { SITE } from "@/lib/site";
import { MENU, CUISINES } from "@/lib/menu-data";

export const metadata: Metadata = {
  title:
    "Menu | Kikki's Cafe Raipur — Pure Veg Chinese, Continental, Italian & South Indian",
  description:
    "The full Kikki's Cafe menu: 100% pure-vegetarian Chinese, Continental, Italian, South Indian, and shakes & bites. GE Road, near Vivekananda Ashram, Raipur.",
  alternates: { canonical: "/menu" },
  openGraph: {
    title: "Menu | Kikki's Cafe Raipur",
    description:
      "100% pure-vegetarian Chinese, Continental, Italian, South Indian & shakes — about ₹450 for two.",
    url: "/menu",
    type: "website",
    siteName: "Kikki's Cafe",
  },
};

const priceValue = (p?: string) => (p ? p.replace(/[^0-9.]/g, "") : undefined);

// Menu structured data — strong restaurant SEO signal.
const menuJsonLd = {
  "@context": "https://schema.org",
  "@type": "Menu",
  name: "Kikki's Cafe Menu",
  hasMenuSection: CUISINES.map((cuisine) => ({
    "@type": "MenuSection",
    name: cuisine,
    hasMenuItem: MENU.filter((d) => d.cuisine === cuisine).map((d) => ({
      "@type": "MenuItem",
      name: d.name,
      ...(d.note ? { description: d.note } : {}),
      ...(priceValue(d.price)
        ? {
            offers: {
              "@type": "Offer",
              price: priceValue(d.price),
              priceCurrency: "INR",
            },
          }
        : {}),
    })),
  })),
};

export default function MenuPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(menuJsonLd) }}
      />
      <Nav />
      <main className="min-h-screen bg-void px-6 pb-24 pt-32">
        <div className="mx-auto max-w-6xl">
          <header className="mb-14 text-center">
            <div className="mb-5 flex items-center justify-center gap-2 text-mist">
              <VegBadge size={16} />
              <p className="font-body text-xs uppercase tracking-[0.3em]">
                Pure Veg · Multi-Cuisine
              </p>
            </div>
            <h1 className="font-display text-4xl italic leading-tight text-cream md:text-6xl">
              The Menu
            </h1>
            <p className="mx-auto mt-4 max-w-xl font-body text-mist">
              Chinese, Continental, Italian, South Indian and more — about ₹
              {SITE.priceForTwo} for two. Every dish, 100% vegetarian.
            </p>
          </header>

          <MenuFull />
        </div>
      </main>
      <Footer />
    </>
  );
}
