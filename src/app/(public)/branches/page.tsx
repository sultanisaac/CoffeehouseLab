import type { Metadata } from "next";
import { getBranches } from "@/lib/redis";
import BranchesClient from "./BranchesClient";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Daftar Cabang & Lokasi Outlet FreeNow Bakery & Ice Cream Makassar",
  description:
    "Kunjungi cabang FreeNow Bakery & Ice Cream terdekat di Makassar: Sunu Pusat, Kewargaan, Perintis Kemerdekaan, Hertasning. Nikmati sensasi soft ice cream lezat, aneka roti lembut beraroma butter, dan #ToppingLebihBanyak.",
  keywords: [
    "Cabang FreeNow",
    "Lokasi FreeNow Makassar",
    "Outlet FreeNow Bakery",
    "FreeNow Sunu",
    "FreeNow Kewargaan",
    "FreeNow Perintis",
    "FreeNow Hertasning",
    "Toko Kue Terdekat Makassar",
    "Bakery Terdekat Makassar",
    "Ice Cream Terdekat Makassar",
  ],
  alternates: { canonical: "https://www.freenow-bakery.com/branches" },
  openGraph: {
    title: "Daftar Cabang FreeNow Bakery & Ice Cream Makassar",
    description: "Temukan outlet FreeNow terdekat di Makassar. Nikmati kelezatan pastry & ice cream dengan #ToppingLebihBanyak!",
    url: "https://www.freenow-bakery.com/branches",
    type: "website",
    locale: "id_ID",
    images: [{ url: "/hero-section/Meta%20Data.png", width: 1200, height: 630, alt: "Cabang FreeNow Bakery & Ice Cream Makassar" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Daftar Cabang FreeNow Bakery & Ice Cream Makassar",
    description: "Temukan outlet FreeNow terdekat di Makassar dengan #ToppingLebihBanyak.",
    creator: "@official.freenow",
    site: "@official.freenow",
    images: ["/hero-section/Meta%20Data.png"],
  },
};

export default async function BranchesPage() {
  const branches = await getBranches();

  const branchesItemListJsonLd = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "Daftar Cabang FreeNow Bakery & Ice Cream Makassar",
    description: "Daftar seluruh outlet resmi FreeNow Bakery & Ice Cream di Kota Makassar",
    numberOfItems: branches.length,
    itemListElement: branches.map((b, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      item: {
        "@type": "Bakery",
        name: b.name,
        address: {
          "@type": "PostalAddress",
          streetAddress: b.address || "Makassar",
          addressLocality: b.city || "Makassar",
          addressRegion: "Sulawesi Selatan",
          addressCountry: "ID",
        },
        url: `https://www.freenow-bakery.com/branches/${b.slug || b.id}`,
        telephone: b.phone ? `+${b.phone}` : "+628553215888",
        image: b.imageUrl || "https://www.freenow-bakery.com/hero-section/Meta%20Data.png",
      },
    })),
  };

  const branchesBreadcrumbJsonLd = {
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
        name: "Cabang & Outlet",
        item: "https://www.freenow-bakery.com/branches",
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(branchesItemListJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(branchesBreadcrumbJsonLd) }}
      />
      <BranchesClient branches={branches} />
    </>
  );
}
