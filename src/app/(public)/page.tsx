import type { Metadata } from "next";
import HeroSection from "@/components/home/HeroSection";
import EventSection from "@/components/home/EventSection";
import AboutSnippet from "@/components/home/AboutSnippet";
import FeaturedMenu from "@/components/home/FeaturedMenu";
import Testimonials from "@/components/home/Testimonials";
import InstagramGrid from "@/components/home/InstagramGrid";
import VisitUs from "@/components/home/VisitUs";
import { getAllTestimonials } from "@/lib/redis";

export const metadata: Metadata = {
  title: "FreeNow Bakery & Ice Cream #ToppingLebihBanyak | Makassar",
  description:
    "Toko Kue, Es Krim, Roti, Pizza & Milkshake Premium di Makassar dengan #ToppingLebihBanyak. Buka setiap hari 07.00–23.00 WITA. Pesan & kunjungi outlet terdekat!",
  keywords: [
    "FreeNow",
    "FreeNow Bakery",
    "FreeNow Ice Cream",
    "Bakery Makassar",
    "Toko Kue Makassar",
    "Ice Cream Makassar",
    "Es Krim Makassar",
    "#ToppingLebihBanyak",
    "Roti Makassar",
    "Pizza Makassar",
    "Milkshake Makassar",
    "Kuliner Makassar",
    "Toko Roti Terdekat Makassar",
  ],
  alternates: { canonical: "https://www.freenow-bakery.com" },
  openGraph: {
    title: "FreeNow Bakery & Ice Cream #ToppingLebihBanyak | Makassar",
    description: "Toko Kue & Es Krim Premium Makassar. Buka setiap hari 07.00–23.00 WITA dengan pilihan topping berlimpah.",
    url: "https://www.freenow-bakery.com",
    type: "website",
    locale: "id_ID",
    images: [{ url: "/hero-section/Meta%20Data.png", width: 1200, height: 630, alt: "FreeNow Bakery & Ice Cream Makassar" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "FreeNow Bakery & Ice Cream #ToppingLebihBanyak | Makassar",
    description: "Toko Kue & Es Krim Premium Makassar. Buka setiap hari 07.00–23.00 WITA.",
    creator: "@official.freenow",
    site: "@official.freenow",
    images: ["/hero-section/Meta%20Data.png"],
  },
};

const homeBreadcrumbJsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    {
      "@type": "ListItem",
      position: 1,
      name: "Beranda",
      item: "https://www.freenow-bakery.com",
    },
  ],
};

export default async function HomePage() {
  const testimonials = await getAllTestimonials();

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(homeBreadcrumbJsonLd) }}
      />
      <HeroSection />
      <EventSection />
      <AboutSnippet />
      <FeaturedMenu />
      <Testimonials testimonials={testimonials} />
      <InstagramGrid />
      <VisitUs />
    </>
  );
}
