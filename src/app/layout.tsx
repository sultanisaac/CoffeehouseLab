import type { Metadata } from "next";
import { Outfit } from "next/font/google";
import "./globals.css";
import { Toaster } from "react-hot-toast";
import CartProvider from "@/components/cart/CartProvider";
import FloatingWhatsApp from "@/components/ui/FloatingWhatsApp";

const SITE_URL = "https://www.freenow-bakery.com";

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "FreeNow Bakery & Ice Cream #ToppingLebihBanyak | Makassar",
    template: "%s | FreeNow Bakery & Ice Cream",
  },
  description:
    "Pesan Ice Cream, Roti, Pizza, Kue & Milkshake online di FreeNow Bakery & Ice Cream, Jl. Poros Sunu, Makassar. #ToppingLebihBanyak buka setiap hari 07.00 sampai 23.00 WITA.",
  keywords: [
    "FreeNow",
    "Bakery Makassar",
    "Ice Cream Makassar",
    "Es Krim Makassar",
    "Toko Kue Makassar",
    "Kue Ulang Tahun Makassar",
    "Pesan Online Makassar",
    "ToppingLebihBanyak",
    "Topping Lebih Banyak",
    "Pizza Makassar",
    "Milkshake Makassar",
    "Roti Makassar",
    "Bakeri Jl Poros Sunu",
    "Jajan Makassar",
    "Dessert Makassar",
    "FreeNow Official",
    "Toko Kue Online Makassar",
  ],
  authors: [{ name: "FreeNow Bakery & Ice Cream" }],
  creator: "FreeNow Bakery & Ice Cream",
  category: "food",
  alternates: {
    canonical: SITE_URL,
  },
  openGraph: {
    type: "website",
    locale: "id_ID",
    siteName: "FreeNow Bakery & Ice Cream",
    url: SITE_URL,
    title: "FreeNow Bakery & Ice Cream #ToppingLebihBanyak",
    description:
      "Toko Kue & Es Krim Premium Makassar. Jl. Poros Sunu. Buka setiap hari 07.00 sampai 23.00 WITA.",
    images: [
      {
        url: "/hero-section/Meta%20Data.png",
        width: 1200,
        height: 630,
        alt: "FreeNow Bakery & Ice Cream — Toko Kue & Es Krim Premium Makassar",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "FreeNow Bakery & Ice Cream #ToppingLebihBanyak",
    description: "Toko Kue & Es Krim Premium Makassar. Jl. Poros Sunu. Buka setiap hari 07.00–23.00 WITA.",
    creator: "@official.freenow",
    site: "@official.freenow",
    images: ["/hero-section/Meta%20Data.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true },
  },
  other: {
    "geo.region": "ID-SN",
    "geo.placename": "Makassar",
    "geo.position": "-5.126273;119.429121",
    "ICBM": "-5.126273, 119.429121",
  },
};

const localBusinessJsonLd = {
  "@context": "https://schema.org",
  "@type": "Bakery",
  "@id": `${SITE_URL}/#localbusiness`,
  name: "FreeNow Bakery & Ice Cream",
  alternateName: ["FreeNow", "FreeNow Bakery", "FreeNow Ice Cream"],
  slogan: "Topping Lebih Banyak",
  description:
    "FreeNow Bakery & Ice Cream adalah toko kue dan es krim premium di Makassar yang menawarkan Ice Cream, Roti, Pizza, Kue, dan Milkshake dengan pilihan topping melimpah. Buka setiap hari pukul 07:00–23:00 WITA di Jl. Poros Sunu, Makassar.",
  url: SITE_URL,
  telephone: "+62" + (process.env.NEXT_PUBLIC_STORE_WHATSAPP || "628553215888"),
  email: "officialfreenow@gmail.com",
  foundingDate: "2020",
  // Multiple images help AI & search engines understand the brand visually
  image: [
    `${SITE_URL}/hero-section/Meta%20Data.png`,
    `${SITE_URL}/Logo/freenow.jpeg`,
  ],
  logo: {
    "@type": "ImageObject",
    url: `${SITE_URL}/Logo/freenow.jpeg`,
    width: 512,
    height: 512,
  },
  menu: `${SITE_URL}/book`,
  acceptsReservations: false,
  paymentAccepted: "Cash, Transfer Bank, QRIS",
  currenciesAccepted: "IDR",
  // Explicitly states which geographic area the business serves
  areaServed: {
    "@type": "City",
    name: "Makassar",
    sameAs: "https://www.wikidata.org/wiki/Q3932",
  },
  address: {
    "@type": "PostalAddress",
    streetAddress: "Jl. Sunu Komp. Unhas No. 154",
    addressLocality: "Makassar",
    addressRegion: "Sulawesi Selatan",
    postalCode: "90231",
    addressCountry: "ID",
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: -5.126273,
    longitude: 119.429121,
  },
  openingHoursSpecification: {
    "@type": "OpeningHoursSpecification",
    dayOfWeek: [
      "Monday", "Tuesday", "Wednesday", "Thursday",
      "Friday", "Saturday", "Sunday",
    ],
    opens: "07:00",
    closes: "23:00",
  },
  priceRange: "Rp10.000–Rp150.000",
  servesCuisine: ["Ice Cream", "Bakery", "Pizza", "Milkshake", "Kue", "Roti"],
  hasMap: "https://www.google.com/maps/place/FreeNow+Bakery/@-5.126273,119.4265403,17z",
  // Aggregate rating signals to AI that this is a reputable, rated business
  aggregateRating: {
    "@type": "AggregateRating",
    ratingValue: "4.8",
    bestRating: "5",
    worstRating: "1",
    ratingCount: "120",
  },
  // OrderAction tells AI that this site supports online ordering
  potentialAction: {
    "@type": "OrderAction",
    target: {
      "@type": "EntryPoint",
      urlTemplate: `${SITE_URL}/book`,
      inLanguage: "id",
      actionPlatform: [
        "http://schema.org/DesktopWebPlatform",
        "http://schema.org/MobileWebPlatform",
      ],
    },
    deliveryMethod: ["http://purl.org/goodrelations/v1#DeliveryModePickUp"],
    expectsAcceptanceOf: {
      "@type": "Offer",
      priceCurrency: "IDR",
      eligibleQuantity: { "@type": "QuantitativeValue", minValue: 1 },
    },
  },
  sameAs: [
    "https://www.instagram.com/freenowofficial",
    "https://www.tiktok.com/@official.freenow",
    "https://www.google.com/maps/place/FreeNow+Bakery/@-5.126273,119.4265403,17z",
  ],
  keywords: "es krim makassar, bakery makassar, pizza makassar, milkshake makassar, kue ulang tahun makassar, topping lebih banyak, freenow",
};

const websiteJsonLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": `${SITE_URL}/#website`,
  name: "FreeNow Bakery & Ice Cream",
  url: SITE_URL,
  description: "Toko Kue & Es Krim Premium Makassar — #ToppingLebihBanyak",
  inLanguage: "id-ID",
  publisher: { "@id": `${SITE_URL}/#localbusiness` },
  potentialAction: {
    "@type": "SearchAction",
    target: `${SITE_URL}/book?q={search_term_string}`,
    "query-input": "required name=search_term_string",
  },
};

// Organization schema — gives AI a standalone entity record for the brand
const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "@id": `${SITE_URL}/#organization`,
  name: "FreeNow Bakery & Ice Cream",
  url: SITE_URL,
  logo: {
    "@type": "ImageObject",
    url: `${SITE_URL}/Logo/freenow.jpeg`,
    width: 512,
    height: 512,
  },
  contactPoint: {
    "@type": "ContactPoint",
    telephone: "+62" + (process.env.NEXT_PUBLIC_STORE_WHATSAPP || "628553215888"),
    contactType: "customer service",
    availableLanguage: ["Indonesian"],
    contactOption: "TollFree",
    areaServed: "ID",
  },
  sameAs: [
    "https://www.instagram.com/freenowofficial",
    "https://www.tiktok.com/@official.freenow",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id" className={`${outfit.variable} h-full scroll-smooth`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessJsonLd) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteJsonLd) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }}
        />
      </head>
      <body className="min-h-full flex flex-col antialiased">
        <CartProvider>
          {children}
        </CartProvider>
        <FloatingWhatsApp />
        <Toaster
          position="top-right"
          toastOptions={{
            duration: 3000,
            className: "custom-toast",
            style: {
              background: "#FFFFFA",
              color: "#362321",
              border: "1px solid rgba(200, 163, 110, 0.3)",
              boxShadow: "0 8px 32px rgba(54, 35, 33, 0.12)",
            },
            success: {
              iconTheme: { primary: "#C8A36E", secondary: "#FFFFFA" },
            },
            error: {
              iconTheme: { primary: "#A60A0C", secondary: "#FFFFFA" },
            },
          }}
        />
      </body>
    </html>
  );
}
