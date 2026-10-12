import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Menu Buku Digital | FreeNow Bakery & Ice Cream",
  description:
    "Jelajahi menu FreeNow Bakery & Ice Cream dalam tampilan buku digital interaktif. Ice Cream, Roti, Pizza, Kue & Milkshake tersedia.",
};

export default function MenuBookLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
