import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "FAQ & Bantuan",
  description: "Temukan jawaban untuk pertanyaan yang sering diajukan mengenai pemesanan, pengiriman, dan produk dari FreeNow Bakery & Ice Cream.",
  openGraph: {
    title: "FAQ - FreeNow Bakery & Ice Cream",
    description: "Pertanyaan yang sering diajukan seputar FreeNow Bakery.",
    url: "https://freenow-bakeryicecream.vercel.app/faq",
  },
  alternates: {
    canonical: "/faq",
  },
};

export default function FAQLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
