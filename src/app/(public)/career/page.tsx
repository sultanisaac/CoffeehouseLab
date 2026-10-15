import type { Metadata } from "next";
import { getAllCareers, Career } from "@/lib/redis";
import CareerClient from "./CareerClient";

export const metadata: Metadata = {
  title: "Careers & Craft | Coffeehouse Lab",
  description:
    "Join the Coffeehouse Lab collective in Cikini, Central Jakarta. Explore open positions for Specialty Baristas, Roastery Apprentices, and Cafe Supervisors.",
  keywords: [
    "Careers Coffeehouse Lab",
    "Barista Jobs Jakarta",
    "Specialty Coffee Careers",
    "Roastery Apprentice Jakarta",
    "Coffeehouse Lab Cikini",
    "F&B Hospitality Jobs Jakarta",
  ],
  alternates: { canonical: "https://coffeehouselab.vercel.app/career" },
  openGraph: {
    title: "Careers & Craft | Coffeehouse Lab",
    description: "Grow your craft alongside dedicated roasters, Q-graders, and hospitality artisans in Central Jakarta.",
    url: "https://coffeehouselab.vercel.app/career",
    type: "website",
    locale: "en_US",
    alternateLocale: ["id_ID"],
    images: [{ url: "https://coffeehouselab.vercel.app/og-image.png", width: 1200, height: 630, alt: "Careers at Coffeehouse Lab", type: "image/png" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Careers & Craft | Coffeehouse Lab",
    description: "Join the Coffeehouse Lab collective in Cikini, Central Jakarta.",
    creator: "@coffeehouselab",
    site: "@coffeehouselab",
    images: ["https://coffeehouselab.vercel.app/og-image.png"],
  },
};

export default async function CareerPage() {
  const careers = await getAllCareers();
  const activeCareers = careers.filter((c) => c.isActive);

  const jobPostingsJsonLd = activeCareers.map((c) => ({
    "@context": "https://schema.org",
    "@type": "JobPosting",
    title: c.title,
    description: `${c.description}\n\nRequirements:\n${(c.requirements || []).map((r) => `• ${r}`).join("\n")}`,
    datePosted: c.createdAt || new Date().toISOString(),
    employmentType: c.type?.toLowerCase().includes("part") ? "PART_TIME" : "FULL_TIME",
    hiringOrganization: {
      "@type": "Organization",
      name: "Coffeehouse Lab",
      sameAs: "https://coffeehouselab.com",
      logo: "https://coffeehouselab.com/Logo/CoffehouseLab.jpg",
    },
    jobLocation: {
      "@type": "Place",
      address: {
        "@type": "PostalAddress",
        streetAddress: "Jl. Cikini Raya No. 45, Menteng",
        addressLocality: c.location || "Jakarta Pusat",
        addressRegion: "DKI Jakarta",
        postalCode: "10330",
        addressCountry: "ID",
      },
    },
  }));

  const careerBreadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: "https://coffeehouselab.com",
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "Careers",
        item: "https://coffeehouselab.com/career",
      },
    ],
  };

  return (
    <>
      {jobPostingsJsonLd.map((job, index) => (
        <script
          key={index}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(job) }}
        />
      ))}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(careerBreadcrumbJsonLd) }}
      />
      <CareerClient careers={activeCareers} />
    </>
  );
}
