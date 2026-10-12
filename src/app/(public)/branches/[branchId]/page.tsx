import type { Metadata } from "next";
import { notFound, redirect } from "next/navigation";
import { getBranch } from "@/lib/redis";
import BranchDetailClient from "./BranchDetailClient";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ branchId: string }>;
}): Promise<Metadata> {
  const { branchId } = await params;
  const branch = await getBranch(branchId);

  if (!branch) {
    return { title: "Cabang Tidak Ditemukan | FreeNow Bakery & Ice Cream" };
  }

  const title = `${branch.name} - Info Lengkap, Lokasi & Fasilitas | FreeNow Bakery`;
  const description =
    branch.description ||
    `Kunjungi outlet ${branch.name}. Nikmati aneka soft ice cream segar, roti lembut berkualitas, dan suasana nyaman di ${
      branch.city || "Makassar"
    } dengan #ToppingLebihBanyak.`;
  const canonicalUrl = `https://www.freenow-bakery.com/branches/${branch.slug || branch.id}`;
  const imageUrl = branch.imageUrl || "/hero-section/Meta%20Data.png";

  return {
    title,
    description,
    keywords: [
      branch.name,
      "FreeNow Bakery Makassar",
      "FreeNow Ice Cream",
      branch.city || "Makassar",
      "Toko Kue " + (branch.city || "Makassar"),
      "#ToppingLebihBanyak",
      ...(branch.facilities || []),
    ],
    alternates: { canonical: canonicalUrl },
    openGraph: {
      title,
      description,
      url: canonicalUrl,
      type: "website",
      locale: "id_ID",
      images: [
        {
          url: imageUrl,
          width: 1200,
          height: 630,
          alt: branch.name,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      creator: "@official.freenow",
      site: "@official.freenow",
      images: [imageUrl],
    },
    other: {
      "geo.region": "ID-SN",
      "geo.placename": branch.city || "Makassar",
    },
  };
}

export default async function BranchDetailPage({
  params,
}: {
  params: Promise<{ branchId: string }>;
}) {
  const { branchId } = await params;
  const branch = await getBranch(branchId);

  if (!branch) {
    notFound();
  }

  // Canonical friendly slug redirect: e.g. /branches/branch1 -> /branches/sunu
  if (branch.slug && branchId !== branch.slug) {
    redirect(`/branches/${branch.slug}`);
  }

  const branchCanonical = `https://www.freenow-bakery.com/branches/${branch.slug || branch.id}`;

  const branchLocalBusinessJsonLd = {
    "@context": "https://schema.org",
    "@type": "Bakery",
    "@id": `${branchCanonical}#localbusiness`,
    name: branch.name,
    url: branchCanonical,
    telephone: branch.phone ? `+${branch.phone}` : "+628553215888",
    image: branch.imageUrl ? [branch.imageUrl, ...(branch.galleryImages || [])] : ["https://www.freenow-bakery.com/hero-section/Meta%20Data.png"],
    description: branch.description,
    address: {
      "@type": "PostalAddress",
      streetAddress: branch.address || "Makassar",
      addressLocality: branch.city || "Makassar",
      addressRegion: "Sulawesi Selatan",
      addressCountry: "ID",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: branch.id === "branch1" ? -5.126273 : -5.1477,
      longitude: branch.id === "branch1" ? 119.429121 : 119.4327,
    },
    openingHours: branch.openingHours || "07:00 - 23:00",
    servesCuisine: ["Bakery", "Ice Cream", "Pizza", "Milkshake", "Kue"],
    hasMap: branch.googleMapsUrl || "https://maps.google.com/?q=FreeNow+Bakery+Makassar",
    amenityFeature: (branch.facilities || []).map((f) => ({
      "@type": "LocationFeatureSpecification",
      name: f,
      value: true,
    })),
    parentOrganization: {
      "@type": "Organization",
      name: "FreeNow Bakery & Ice Cream",
      url: "https://www.freenow-bakery.com",
    },
  };

  const branchBreadcrumbJsonLd = {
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
      {
        "@type": "ListItem",
        position: 3,
        name: branch.name,
        item: branchCanonical,
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(branchLocalBusinessJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(branchBreadcrumbJsonLd) }}
      />
      <BranchDetailClient branch={branch} />
    </>
  );
}
