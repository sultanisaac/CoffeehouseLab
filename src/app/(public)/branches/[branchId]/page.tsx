import type { Metadata } from "next";
import { notFound, redirect } from "next/navigation";
import { getBranch } from "@/lib/redis";
import BranchDetailClient from "./BranchDetailClient";
import { DEFAULT_SANCTUARIES } from "@/lib/branches";

export const dynamic = "force-dynamic";

const SITE_URL = "https://coffeehouselab.vercel.app";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ branchId: string }>;
}): Promise<Metadata> {
  const { branchId } = await params;
  let branch = await getBranch(branchId);
  if (!branch) {
    branch = DEFAULT_SANCTUARIES.find(
      (b) => b.id === branchId || b.slug === branchId
    ) ?? null;
  }

  if (!branch) {
    return { title: "Sanctuary Not Found | Coffeehouse Lab" };
  }

  const title = `${branch.name} — Sanctuary Details & Brew Bar | Coffeehouse Lab`;
  const description =
    branch.description ||
    `Visit Coffeehouse Lab ${branch.name}. Experience slow bar pour-overs, freshly roasted specialty beans, and serene cafe ambiance in ${
      branch.city || "Central Jakarta"
    }.`;
  const canonicalUrl = `${SITE_URL}/branches/${branch.slug || branch.id}`;
  const imageUrl = branch.imageUrl || "/hero-section/Meta%20Data.png";

  return {
    title,
    description,
    keywords: [
      branch.name,
      "Coffeehouse Lab",
      "Specialty Coffee Sanctuary",
      branch.city || "Jakarta Pusat",
      "Pour Over Bar " + (branch.city || "Jakarta"),
      "Roastery",
      ...(branch.facilities || []),
    ],
    alternates: { canonical: canonicalUrl },
    openGraph: {
      title,
      description,
      url: canonicalUrl,
      type: "website",
      locale: "en_US",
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
      creator: "@coffeehouselab",
      site: "@coffeehouselab",
      images: [imageUrl],
    },
    other: {
      "geo.region": "ID-JK",
      "geo.placename": branch.city || "Jakarta Pusat",
    },
  };
}

export default async function BranchDetailPage({
  params,
}: {
  params: Promise<{ branchId: string }>;
}) {
  const { branchId } = await params;
  let branch = await getBranch(branchId);
  if (!branch) {
    branch = DEFAULT_SANCTUARIES.find(
      (b) => b.id === branchId || b.slug === branchId
    ) ?? null;
  }

  if (!branch) {
    notFound();
  }

  // Canonical friendly slug redirect: e.g. /branches/branch1 -> /branches/sunu
  if (branch.slug && branchId !== branch.slug) {
    redirect(`/branches/${branch.slug}`);
  }

  const branchCanonical = `${SITE_URL}/branches/${branch.slug || branch.id}`;

  const branchLocalBusinessJsonLd = {
    "@context": "https://schema.org",
    "@type": "CafeOrCoffeeShop",
    "@id": `${branchCanonical}#localbusiness`,
    name: branch.name,
    url: branchCanonical,
    telephone: branch.phone ? `+${branch.phone}` : "+6281234567890",
    image: branch.imageUrl ? [branch.imageUrl, ...(branch.galleryImages || [])] : [`${SITE_URL}/hero-section/Meta%20Data.png`],
    description: branch.description,
    address: {
      "@type": "PostalAddress",
      streetAddress: branch.address || "Jl. Cikini Raya No. 45, Menteng",
      addressLocality: branch.city || "Jakarta Pusat",
      addressRegion: "DKI Jakarta",
      addressCountry: "ID",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: branch.id === "branch1" ? -6.1901 : -6.1855,
      longitude: branch.id === "branch1" ? 106.8406 : 106.8375,
    },
    openingHours: branch.openingHours || "07:00 - 23:00",
    servesCuisine: ["Specialty Coffee", "Pour Over", "Espresso", "Cold Brew", "Artisanal Bakery"],
    hasMap: branch.googleMapsUrl || `https://maps.google.com/?q=${encodeURIComponent(branch.name + " Coffeehouse Lab")}`,
    amenityFeature: (branch.facilities || []).map((f) => ({
      "@type": "LocationFeatureSpecification",
      name: f,
      value: true,
    })),
    parentOrganization: {
      "@type": "Organization",
      name: "Coffeehouse Lab",
      url: SITE_URL,
    },
  };

  const branchBreadcrumbJsonLd = {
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
        name: "Sanctuaries & Locations",
        item: `${SITE_URL}/branches`,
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
