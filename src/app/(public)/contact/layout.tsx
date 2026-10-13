import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Hubungi Kami",
  description: "Ada pertanyaan atau pesanan khusus? Hubungi tim Coffeehouse Lab. Temukan lokasi roastery & sanctuary kami di Menteng, Jakarta Pusat.",
  openGraph: {
    title: "Kontak - Coffeehouse Lab",
    description: "Hubungi tim Coffeehouse Lab Roastery & Cafe Sanctuary Jakarta Pusat.",
    url: "https://www.coffeehouselab.com/contact",
  },
  alternates: {
    canonical: "/contact",
  },
};

export default function ContactLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
