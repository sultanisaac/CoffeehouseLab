import type { Metadata } from "next";
import { Outfit } from "next/font/google";
import "./globals.css";
import { Toaster } from "react-hot-toast";
import CartProvider from "@/components/cart/CartProvider";
import FloatingWhatsApp from "@/components/ui/FloatingWhatsApp";

const SITE_URL = "https://coffeehouselab.vercel.app";

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Coffeehouse Lab | Specialty Coffee Roasters & Cafe Sanctuary",
    template: "%s | Coffeehouse Lab",
  },
  description:
    "Specialty coffee roastery, artisanal pour-over slow bar, espresso lab creations, and tranquil cafe sanctuaries by Coffeehouse Lab. Open daily 07:00 to 23:00 WIB.",
  keywords: [
    "Coffeehouse Lab",
    "Specialty Coffee Jakarta",
    "Coffee Roaster Jakarta",
    "Cafe Jakarta",
    "Pour Over Coffee",
    "Espresso Bar",
    "Cold Brew",
    "Single Origin Coffee",
    "Coffee Sanctuary",
    "Specialty Coffee Beans",
    "Menteng Cafe",
    "Artisanal Coffee",
  ],
  authors: [{ name: "Coffeehouse Lab" }],
  creator: "Coffeehouse Lab",
  category: "food",
  alternates: {
    canonical: SITE_URL,
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    alternateLocale: ["id_ID"],
    siteName: "Coffeehouse Lab",
    url: SITE_URL,
    title: "Coffeehouse Lab | Specialty Coffee Roasters & Cafe Sanctuary",
    description:
      "An Indonesian specialty coffee laboratory featuring curated single-origin beans, precision brewing craft, and serene cafe sanctuaries. Open daily 07:00 AM – 11:00 PM WIB.",
    images: [
      {
        url: `${SITE_URL}/og-image.png`,
        secureUrl: `${SITE_URL}/og-image.png`,
        width: 1200,
        height: 630,
        alt: "Coffeehouse Lab — Crafted to Perfection, Roasted with Passion",
        type: "image/png",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Coffeehouse Lab | Specialty Coffee Roasters & Cafe Sanctuary",
    description:
      "An Indonesian specialty coffee laboratory featuring curated single-origin beans, precision brewing craft, and serene sanctuaries. Open daily 07:00 AM – 11:00 PM WIB.",
    creator: "@coffeehouselab",
    site: "@coffeehouselab",
    images: [`${SITE_URL}/og-image.png`],
  },
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/icon.png", type: "image/png", sizes: "48x48" },
    ],
    shortcut: "/favicon.ico",
    apple: [
      { url: "/apple-icon.png", sizes: "180x180", type: "image/png" },
    ],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  other: {
    "geo.region": "ID-JK",
    "geo.placename": "Central Jakarta",
    "geo.position": "-6.1915;106.8335",
    "ICBM": "-6.1915, 106.8335",
  },
};

const localBusinessJsonLd = {
  "@context": "https://schema.org",
  "@type": "CafeOrCoffeeShop",
  "@id": `${SITE_URL}/#localbusiness`,
  name: "Coffeehouse Lab",
  alternateName: ["Coffeehouse Lab Roastery", "The Coffeehouse Lab"],
  slogan: "Crafted with Precision. Roasted with Passion.",
  description:
    "Coffeehouse Lab is an artisanal coffee roastery and sanctuary in Central Jakarta serving Single Origin Pour Overs, Espresso Lab creations, Cold Brew Alchemy, and fresh bakery pairings. Open daily from 07:00 to 23:00 WIB.",
  url: SITE_URL,
  telephone: "+62" + (process.env.NEXT_PUBLIC_STORE_WHATSAPP || "6281234567890"),
  email: "hello@coffeehouselab.com",
  foundingDate: "2020",
  image: [
    `${SITE_URL}/og-image.png`,
    `${SITE_URL}/Logo/CoffehouseLab.jpg`,
  ],
  logo: {
    "@type": "ImageObject",
    url: `${SITE_URL}/Logo/CoffehouseLab.jpg`,
    width: 512,
    height: 512,
  },
  menu: `${SITE_URL}/book`,
  acceptsReservations: true,
  paymentAccepted: "Cash, Transfer Bank, QRIS, Debit/Credit Card",
  currenciesAccepted: "IDR",
  areaServed: {
    "@type": "City",
    name: "Jakarta Pusat",
    sameAs: "https://www.wikidata.org/wiki/Q10111",
  },
  address: {
    "@type": "PostalAddress",
    streetAddress: "Jl. Cikini Raya No. 45",
    addressLocality: "Menteng",
    addressRegion: "Jakarta Pusat",
    postalCode: "10330",
    addressCountry: "ID",
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: -6.1915,
    longitude: 106.8335,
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
  priceRange: "Rp18.000–Rp85.000",
  servesCuisine: ["Specialty Coffee", "Espresso", "Pour Over", "Cold Brew", "Artisanal Bakery"],
  hasMap: "https://maps.google.com/?q=Jl.+Cikini+Raya+No.+45+Menteng+Jakarta+Pusat",
  aggregateRating: {
    "@type": "AggregateRating",
    ratingValue: "4.9",
    bestRating: "5",
    worstRating: "1",
    ratingCount: "240",
  },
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
    "https://www.instagram.com/coffeehouselab",
    "https://www.tiktok.com/@coffeehouselab",
    "https://maps.google.com/?q=Jl.+Cikini+Raya+No.+45+Menteng+Jakarta+Pusat",
  ],
  keywords: "specialty coffee jakarta pusat, roastery jakarta, cafe sanctuary menteng, coffeehouse lab, manual brew cikini",
};

const websiteJsonLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": `${SITE_URL}/#website`,
  name: "Coffeehouse Lab",
  url: SITE_URL,
  description: "Specialty Coffee Roasters & Cafe Sanctuary — Coffeehouse Lab",
  inLanguage: "en-US",
  publisher: { "@id": `${SITE_URL}/#localbusiness` },
  potentialAction: {
    "@type": "SearchAction",
    target: `${SITE_URL}/book?q={search_term_string}`,
    "query-input": "required name=search_term_string",
  },
};

const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "@id": `${SITE_URL}/#organization`,
  name: "Coffeehouse Lab",
  url: SITE_URL,
  logo: {
    "@type": "ImageObject",
    url: `${SITE_URL}/Logo/CoffehouseLab.jpg`,
    width: 512,
    height: 512,
  },
  contactPoint: {
    "@type": "ContactPoint",
    telephone: "+62" + (process.env.NEXT_PUBLIC_STORE_WHATSAPP || "6281234567890"),
    contactType: "customer concierge",
    availableLanguage: ["English", "Indonesian"],
    contactOption: "TollFree",
    areaServed: "ID",
  },
  sameAs: [
    "https://www.instagram.com/coffeehouselab",
    "https://www.tiktok.com/@coffeehouselab",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${outfit.variable} h-full scroll-smooth`}>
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
      <body className="min-h-full flex flex-col antialiased bg-white text-[#3D3935]">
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
              background: "#FFFFFF",
              color: "#3D3935",
              border: "1px solid #EDEEEE",
              boxShadow: "0 8px 32px rgba(0, 112, 66, 0.08)",
            },
            success: {
              iconTheme: { primary: "#007042", secondary: "#FFFFFF" },
            },
            error: {
              iconTheme: { primary: "#7A003C", secondary: "#FFFFFF" },
            },
          }}
        />
      </body>
    </html>
  );
}
