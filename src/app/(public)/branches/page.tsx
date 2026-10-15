import type { Metadata } from "next";
import { getBranches } from "@/lib/redis";
import BranchesClient from "./BranchesClient";

export const dynamic = "force-dynamic";

const SITE_URL = "https://coffeehouselab.vercel.app";
const PAGE_TITLE = "Coffee Sanctuaries & Roastery Bars | Coffeehouse Lab";
const PAGE_DESCRIPTION =
  "Locate Coffeehouse Lab specialty coffee sanctuaries and roastery bars. Experience slow bar pour-overs, micro-batch roasts, and serene workspaces in Central Jakarta.";

export const metadata: Metadata = {
  title: PAGE_TITLE,
  description: PAGE_DESCRIPTION,
  keywords: [
    "Coffeehouse Lab Locations",
    "Coffeehouse Lab Branches",
    "Specialty Coffee Sanctuaries",
    "Coffee Roastery Jakarta",
    "Slow Pour Over Bar Jakarta",
    "Workspace Cafe Central Jakarta",
    "Menteng Coffeehouse",
    "Coffee Sanctuaries",
  ],
  alternates: { canonical: `${SITE_URL}/branches` },
  openGraph: {
    title: PAGE_TITLE,
    description: PAGE_DESCRIPTION,
    url: `${SITE_URL}/branches`,
    type: "website",
    locale: "en_US",
    images: [
      {
        url: `${SITE_URL}/og-image.png`,
        width: 1200,
        height: 630,
        alt: "Coffeehouse Lab Sanctuaries & Roasteries",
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

export default async function BranchesPage() {
  const branches = await getBranches();

  const branchesItemListJsonLd = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "Coffeehouse Lab Sanctuaries & Roastery Locations",
    description: "Official listing of Coffeehouse Lab specialty coffee sanctuaries and roastery bars.",
    numberOfItems: branches.length,
    itemListElement: branches.map((b, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      item: {
        "@type": "CafeOrCoffeeShop",
        name: b.name,
        address: {
          "@type": "PostalAddress",
          streetAddress: b.address || "Jl. Cikini Raya No. 45, Menteng",
          addressLocality: b.city || "Jakarta Pusat",
          addressRegion: "DKI Jakarta",
          addressCountry: "ID",
        },
        url: `${SITE_URL}/branches/${b.slug || b.id}`,
        telephone: b.phone ? `+${b.phone}` : "+6281234567890",
        image: b.imageUrl || `${SITE_URL}/hero-section/Meta%20Data.png`,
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
        name: "Home",
        item: SITE_URL,
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "Sanctuaries & Locations",
        item: `${SITE_URL}/branches`,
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
