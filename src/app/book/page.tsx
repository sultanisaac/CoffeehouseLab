import type { Metadata } from "next";
import { getAllProducts, getCategories, getGlobalSettings } from "@/lib/redis";
import MenuBookClient from "./MenuBookClient";

export const metadata: Metadata = {
  title: "Buku Menu FreeNow — Es Krim, Roti, Pizza & Milkshake Makassar",
  description:
    "Lihat buku menu lengkap FreeNow Bakery & Ice Cream Makassar: Es Krim, Roti Manis, Pizza, Kue Ulang Tahun, dan Milkshake dengan #ToppingLebihBanyak. Harga mulai Rp 10.000.",
  keywords: [
    "Menu FreeNow",
    "Buku Menu FreeNow",
    "Harga Menu FreeNow Makassar",
    "Menu Es Krim Makassar",
    "Daftar Menu Roti Makassar",
    "Pizza Makassar",
    "Milkshake Makassar",
    "#ToppingLebihBanyak",
  ],
  alternates: { canonical: "https://www.freenow-bakery.com/book" },
  openGraph: {
    title: "Buku Menu FreeNow — Es Krim, Roti, Pizza & Milkshake Makassar",
    description: "Menu lengkap FreeNow Bakery & Ice Cream Makassar. Harga mulai Rp 10.000 dengan pilihan topping berlimpah.",
    url: "https://www.freenow-bakery.com/book",
    type: "website",
    locale: "id_ID",
    images: [{ url: "/hero-section/Meta%20Data.png", width: 1200, height: 630, alt: "Menu FreeNow Bakery & Ice Cream" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Buku Menu FreeNow — Es Krim, Roti, Pizza & Milkshake Makassar",
    description: "Menu lengkap FreeNow Bakery & Ice Cream Makassar dengan #ToppingLebihBanyak.",
    creator: "@official.freenow",
    site: "@official.freenow",
    images: ["/hero-section/Meta%20Data.png"],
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
    name: "Buku Menu FreeNow Bakery & Ice Cream Makassar",
    description: "Daftar menu lengkap roti, ice cream, kue, pizza, dan milkshake dengan #ToppingLebihBanyak di FreeNow Makassar.",
    url: "https://www.freenow-bakery.com/book",
    inLanguage: "id-ID",
    hasMenuItem: availableProducts.map((p) => ({
      "@type": "MenuItem",
      name: p.name,
      description: p.description || `${p.name} - FreeNow Bakery & Ice Cream Makassar dengan #ToppingLebihBanyak`,
      image: p.imageUrl || "https://www.freenow-bakery.com/hero-section/Meta%20Data.png",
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
        name: "Beranda",
        item: "https://www.freenow-bakery.com",
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "Buku Menu Digital",
        item: "https://www.freenow-bakery.com/book",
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
