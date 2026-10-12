import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Hubungi Kami",
  description: "Ada pertanyaan atau pesanan khusus? Hubungi tim FreeNow Bakery & Ice Cream Makassar. Temukan lokasi toko kami di Jl. Poros Sunu.",
  openGraph: {
    title: "Kontak - FreeNow Bakery & Ice Cream",
    description: "Hubungi tim FreeNow Bakery & Ice Cream Makassar.",
    url: "https://freenow-bakeryicecream.vercel.app/contact",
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
