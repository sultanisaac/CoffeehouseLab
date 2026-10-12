import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Tentang Kami",
  description: "Menyajikan kebahagiaan dalam setiap gigitan sejak awal. Ketahui lebih lanjut tentang visi, misi, dan kualitas premium FreeNow Bakery & Ice Cream Makassar.",
  openGraph: {
    title: "Tentang Kami - FreeNow Bakery & Ice Cream",
    description: "Kisah di balik FreeNow Bakery & Ice Cream Makassar.",
    url: "https://freenow-bakeryicecream.vercel.app/about",
  },
  alternates: {
    canonical: "/about",
  },
};

export default function AboutLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
