import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Digital Tasting Menu Book",
  description:
    "Explore the Coffeehouse Lab menu as an interactive digital tasting book — espresso, slow bar pour-overs, cold brew, botanical refreshers, and artisanal bakery pairings.",
};

export default function MenuBookLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
