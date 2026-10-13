import type { Metadata } from "next";
import HeroSection from "@/components/home/HeroSection";
import EventSection from "@/components/home/EventSection";
import AboutSnippet from "@/components/home/AboutSnippet";
import RoastSpectrum from "@/components/home/RoastSpectrum";
import FeaturedMenu from "@/components/home/FeaturedMenu";
import Testimonials from "@/components/home/Testimonials";
import InstagramGrid from "@/components/home/InstagramGrid";
import VisitUs from "@/components/home/VisitUs";
import { getAllTestimonials } from "@/lib/redis";

export const metadata: Metadata = {
  title: "Coffeehouse Lab | Specialty Coffee Roasters & Artisanal Cafe Sanctuary",
  description:
    "Specialty coffee roastery in Central Jakarta featuring curated Single Origin beans, Espresso Lab, Cold Brew Alchemy, precision roast profiles, and a serene sanctuary. Open daily 07:00 AM – 11:00 PM WIB.",
  keywords: [
    "Coffeehouse Lab",
    "Specialty Coffee Central Jakarta",
    "Coffee Roaster Jakarta",
    "Single Origin Coffee",
    "Pour Over V60",
    "Cold Brew Jakarta",
    "Espresso Bar",
    "Menteng Cafe Sanctuary",
    "Artisanal Coffee",
    "Gayo Toraja Coffee Beans",
  ],
  alternates: { canonical: "https://www.coffeehouselab.com" },
  openGraph: {
    title: "Coffeehouse Lab | Specialty Coffee Roasters & Artisanal Cafe Sanctuary",
    description: "Specialty coffee roastery & cafe sanctuary in Central Jakarta. Curated single origin, espresso lab, and an authentic coffee ritual.",
    url: "https://www.coffeehouselab.com",
    type: "website",
    locale: "en_US",
    images: [{ url: "/hero-section/Meta%20Data.png", width: 1200, height: 630, alt: "Coffeehouse Lab Central Jakarta" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Coffeehouse Lab | Specialty Coffee Roasters & Artisanal Cafe Sanctuary",
    description: "Specialty coffee roastery & cafe sanctuary in Central Jakarta. Open daily 07:00 AM – 11:00 PM WIB.",
    creator: "@coffeehouselab",
    site: "@coffeehouselab",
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
      name: "Home",
      item: "https://www.coffeehouselab.com",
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
      <RoastSpectrum />
      <FeaturedMenu />
      <Testimonials testimonials={testimonials} />
      <InstagramGrid />
      <VisitUs />
    </>
  );
}
