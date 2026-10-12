import type { Metadata } from "next";
import { getAllCareers, Career } from "@/lib/redis";
import CareerClient from "./CareerClient";

export const metadata: Metadata = {
  title: "Karir & Lowongan Kerja di FreeNow Bakery & Ice Cream Makassar",
  description:
    "Bergabunglah dengan keluarga besar FreeNow Bakery & Ice Cream Makassar. Temukan info lowongan kerja Store Crew, Barista, Baker, dan posisi menarik lainnya.",
  keywords: [
    "Lowongan Kerja FreeNow",
    "Loker Bakery Makassar",
    "Karir FreeNow Makassar",
    "Lowongan Barista Makassar",
    "Loker Baker Makassar",
    "Loker F&B Makassar",
  ],
  alternates: { canonical: "https://www.freenow-bakery.com/career" },
  openGraph: {
    title: "Karir di FreeNow Bakery & Ice Cream Makassar",
    description: "Bergabung dengan tim FreeNow Bakery & Ice Cream. Temukan peluang karir impianmu di Makassar.",
    url: "https://www.freenow-bakery.com/career",
    type: "website",
    locale: "id_ID",
    images: [{ url: "/hero-section/Meta%20Data.png", width: 1200, height: 630, alt: "Karir FreeNow Bakery" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Karir di FreeNow Bakery & Ice Cream Makassar",
    description: "Temukan lowongan kerja terbaru di FreeNow Bakery & Ice Cream Makassar.",
    creator: "@official.freenow",
    site: "@official.freenow",
    images: ["/hero-section/Meta%20Data.png"],
  },
};

export default async function CareerPage() {
  const careers = await getAllCareers();
  const activeCareers = careers.filter((c) => c.isActive);

  const jobPostingsJsonLd = activeCareers.map((c) => ({
    "@context": "https://schema.org",
    "@type": "JobPosting",
    title: c.title,
    description: `${c.description}\n\nPersyaratan:\n${(c.requirements || []).map((r) => `• ${r}`).join("\n")}`,
    datePosted: c.createdAt || new Date().toISOString(),
    employmentType: c.type?.toLowerCase().includes("part") ? "PART_TIME" : "FULL_TIME",
    hiringOrganization: {
      "@type": "Organization",
      name: "FreeNow Bakery & Ice Cream",
      sameAs: "https://www.freenow-bakery.com",
      logo: "https://www.freenow-bakery.com/Logo/freenow.jpeg",
    },
    jobLocation: {
      "@type": "Place",
      address: {
        "@type": "PostalAddress",
        streetAddress: "Jl. Sunu Komp. Unhas No. 154",
        addressLocality: c.location || "Makassar",
        addressRegion: "Sulawesi Selatan",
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
        name: "Beranda",
        item: "https://www.freenow-bakery.com",
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "Karir & Lowongan Kerja",
        item: "https://www.freenow-bakery.com/career",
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
