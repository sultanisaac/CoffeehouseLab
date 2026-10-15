import type { Metadata } from "next";
import { getAllProducts, getCategories, getGlobalSettings } from "@/lib/redis";
import MenuBookClient from "./MenuBookClient";

const SITE_URL = "https://coffeehouselab.vercel.app";
const PAGE_TITLE = "Digital Tasting Menu Book — Specialty Coffee & Artisanal Pairings";
const PAGE_DESCRIPTION =
  "Browse the Coffeehouse Lab digital tasting book: espresso lab classics, single-origin slow bar pour-overs, cold brew alchemy, botanical refreshers, and artisanal bakery pairings in Central Jakarta.";

export const metadata: Metadata = {
  title: PAGE_TITLE,
  description: PAGE_DESCRIPTION,
  keywords: [
    "Coffeehouse Lab Menu",
    "Coffeehouse Lab Tasting Book",
    "Specialty Coffee Menu Jakarta",
    "Pour Over Jakarta",
    "Espresso Bar Menu",
    "Cold Brew Jakarta",
    "Single Origin Coffee",
    "Artisanal Pastry Pairings",
  ],
  alternates: { canonical: `${SITE_URL}/book` },
  openGraph: {
    title: PAGE_TITLE,
    description: PAGE_DESCRIPTION,
    url: `${SITE_URL}/book`,
    type: "website",
    locale: "en_US",
    images: [
      {
        url: `${SITE_URL}/og-image.png`,
        width: 1200,
        height: 630,
        alt: "Coffeehouse Lab Digital Tasting Menu Book",
        type: "image/png",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: PAGE_TITLE,
    description: PAGE_DESCRIPTION,
    creator: "@coffeehouselab",
    site: "@coffeehouselab",
    images: [`${SITE_URL}/og-image.png`],
  },
};

export const dynamic = "force-dynamic";
export const revalidate = 0;

export default async function MenuBookPage() {
  const products = await getAllProducts();
  const categories = await getCategories();
  const globalSettings = await getGlobalSettings();
  const availableProducts = products
    .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());

  const menuJsonLd = {
    "@context": "https://schema.org",
    "@type": "Menu",
    name: "Coffeehouse Lab Digital Tasting Menu",
    description: "Specialty coffee, slow bar pour-overs, cold brew, botanical refreshers, and artisanal bakery pairings at Coffeehouse Lab, Central Jakarta.",
    url: `${SITE_URL}/book`,
    inLanguage: "en",
    hasMenuItem: availableProducts.map((p) => ({
      "@type": "MenuItem",
      name: p.name,
      description: p.description || `${p.name} — crafted fresh at Coffeehouse Lab, Central Jakarta`,
      image: p.imageUrl || `${SITE_URL}/hero-section/Meta%20Data.png`,
      offers: {
        "@type": "Offer",
        price: p.price,
        priceCurrency: "IDR",
        availability: p.isAvailable ? "https://schema.org/InStock" : "https://schema.org/OutOfStock",
      },
    })),
  };

  const menuBreadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: SITE_URL,
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "Digital Tasting Menu Book",
        item: `${SITE_URL}/book`,
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(menuJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(menuBreadcrumbJsonLd) }}
      />
      <MenuBookClient initialProducts={availableProducts} categories={categories} globalSettings={globalSettings} />
    </>
  );
}
