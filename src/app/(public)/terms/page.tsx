import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, Coffee, CheckCircle2 } from "lucide-react";

export const metadata: Metadata = {
  title: "Terms of Service | Coffeehouse Lab",
  description:
    "Terms and conditions of service for Coffeehouse Lab Specialty Coffee Roasters & Artisanal Cafe Sanctuary in Central Jakarta.",
  alternates: { canonical: "https://coffeehouselab.vercel.app/terms" },
  openGraph: {
    title: "Terms of Service | Coffeehouse Lab",
    description:
      "Terms and conditions governing your use of Coffeehouse Lab Specialty Coffee Roasters & Artisanal Cafe Sanctuary.",
    url: "https://coffeehouselab.vercel.app/terms",
    type: "website",
    images: [{ url: "https://coffeehouselab.vercel.app/og-image.png", width: 1200, height: 630, alt: "Terms of Service | Coffeehouse Lab", type: "image/png" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Terms of Service | Coffeehouse Lab",
    description: "Terms and conditions governing your experience with Coffeehouse Lab.",
    images: ["https://coffeehouselab.vercel.app/og-image.png"],
  },
};

export default function TermsOfServicePage() {
  return (
    <div className="pt-32 pb-24 min-h-screen bg-[#FBFBFA]">
      <div className="max-w-4xl mx-auto px-6">
        {/* Back Link */}
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-xs uppercase tracking-wider font-700 text-[#007042] hover:text-[#1E3932] transition-colors mb-8"
        >
          <ArrowLeft size={16} />
          Return to Sanctuary Home
        </Link>

        {/* Page Header Card */}
        <div className="bg-[#1E3932] text-white rounded-3xl p-8 sm:p-12 mb-10 shadow-xl relative overflow-hidden">
          <div
            className="absolute top-0 right-0 w-80 h-80 rounded-full opacity-15 pointer-events-none blur-3xl"
            style={{ background: "#D2A049" }}
          />
          <div className="relative z-10">
            <h1 className="text-3xl sm:text-5xl font-900 tracking-tight text-white mb-4">
              Terms of Service
            </h1>
            <p className="text-sm sm:text-base text-white/80 max-w-2xl font-light leading-relaxed">
              Terms and conditions governing your experience with Coffeehouse Lab — Specialty Coffee Roasters &amp; Artisanal Cafe Sanctuary.
            </p>
            <div className="mt-6 pt-6 border-t border-white/10 flex flex-wrap items-center gap-4 text-xs text-white/60">
              <span>Official URL: <strong className="text-white">coffeehouselab.vercel.app</strong></span>
              <span>•</span>
              <span>Last Updated: <strong className="text-[#D2A049]">October 2026</strong></span>
            </div>
          </div>
        </div>

        {/* Content Body Container */}
        <div className="bg-white rounded-3xl p-8 sm:p-12 border border-[#EDEEEE] shadow-sm space-y-10 text-[#4A4744] leading-relaxed text-sm sm:text-base">
          {/* Section 1 */}
          <div>
            <div className="flex items-center gap-3 mb-3">
              <span className="w-8 h-8 rounded-xl bg-[#E7F1BF] text-[#007042] flex items-center justify-center font-800 text-xs">
                01
              </span>
              <h2 className="text-xl sm:text-2xl font-800 text-[#1E3932]">
                Our Craft &amp; Specialty Offerings
              </h2>
            </div>
            <p className="mb-3">
              Welcome to <strong>Coffeehouse Lab</strong> (<a href="https://coffeehouselab.vercel.app" className="text-[#007042] underline">coffeehouselab.vercel.app</a>). We are dedicated to roasting exceptional Indonesian micro-lot specialty coffees, engineering precision espresso creations, brewing single-origin V60 pour-overs, and crafting daily artisanal pastries at our flagship sanctuary in Menteng, Central Jakarta.
            </p>
            <p>
              All coffee bean metrics (including terroir origin, botanical varietals, post-harvest processing methods, elevation, and calibrated roast profiles) are disclosed with full transparency. Because we roast in micro-batches, specific bean lots and seasonal offerings are subject to harvest availability.
            </p>
          </div>

          {/* Section 2 */}
          <div className="pt-8 border-t border-[#EDEEEE]">
            <div className="flex items-center gap-3 mb-3">
              <span className="w-8 h-8 rounded-xl bg-[#E7F1BF] text-[#007042] flex items-center justify-center font-800 text-xs">
                02
              </span>
              <h2 className="text-xl sm:text-2xl font-800 text-[#1E3932]">
                Ordering &amp; Payment Verification
              </h2>
            </div>
            <p className="mb-3">
              Orders for cafe beverages, artisanal food, and packaged whole-bean retail coffee can be placed directly at our Slow Bar &amp; Cashier counter, via our interactive digital menu catalog, or through our official WhatsApp concierge service.
            </p>
            <ul className="space-y-2.5 pl-2">
              <li className="flex items-start gap-2.5">
                <CheckCircle2 size={16} className="text-[#007042] shrink-0 mt-1" />
                <span>All prices are clearly stated in <strong>Indonesian Rupiah (IDR)</strong> and itemized on your receipt along with any applicable restaurant taxes and service fees.</span>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2 size={16} className="text-[#007042] shrink-0 mt-1" />
                <span>Digital transactions are encrypted and processed through certified payment partners (QRIS, Xendit, Debit/Credit Cards) to safeguard your financial privacy.</span>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2 size={16} className="text-[#007042] shrink-0 mt-1" />
                <span>Once an order is confirmed and entered into barista brewing preparation, it cannot be unilaterally canceled.</span>
              </li>
            </ul>
          </div>

          {/* Section 3 */}
          <div className="pt-8 border-t border-[#EDEEEE]">
            <div className="flex items-center gap-3 mb-3">
              <span className="w-8 h-8 rounded-xl bg-[#E7F1BF] text-[#007042] flex items-center justify-center font-800 text-xs">
                03
              </span>
              <h2 className="text-xl sm:text-2xl font-800 text-[#1E3932]">
                Sanctuary Etiquette &amp; Tasting Reservations
              </h2>
            </div>
            <p className="mb-3">
              Coffeehouse Lab is purposefully envisioned as an acoustic third-place sanctuary — prioritizing tranquility, sensory discovery, focused productivity, and mindful coffee rituals.
            </p>
            <ul className="space-y-2.5 pl-2">
              <li className="flex items-start gap-2.5">
                <CheckCircle2 size={16} className="text-[#007042] shrink-0 mt-1" />
                <span>Guests are kindly requested to maintain peaceful ambient audio levels (please use earphones or headphones for personal calls and digital meetings) to respect all sanctuary visitors.</span>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2 size={16} className="text-[#007042] shrink-0 mt-1" />
                <span>For reserved tasting flights, origin cupping sessions, or lab bulletin events, arrivals delayed by more than 15 minutes without notice may be released to preserve calibrated brewing timelines.</span>
              </li>
            </ul>
          </div>

          {/* Section 4 */}
          <div className="pt-8 border-t border-[#EDEEEE]">
            <div className="flex items-center gap-3 mb-3">
              <span className="w-8 h-8 rounded-xl bg-[#E7F1BF] text-[#007042] flex items-center justify-center font-800 text-xs">
                04
              </span>
              <h2 className="text-xl sm:text-2xl font-800 text-[#1E3932]">
                Quality Guarantee &amp; Returns
              </h2>
            </div>
            <p className="mb-3">
              Uncompromising craftsmanship is our roastery standard:
            </p>
            <ul className="space-y-2.5 pl-2">
              <li className="flex items-start gap-2.5">
                <CheckCircle2 size={16} className="text-[#007042] shrink-0 mt-1" />
                <span><strong>Fresh Beverages &amp; Food:</strong> Handcrafted fresh to order. Beverage adjustments or remakes are honored if an error in brew recipe occurs and is reported directly to our Head Barista on-site.</span>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2 size={16} className="text-[#007042] shrink-0 mt-1" />
                <span><strong>Packaged Whole Beans:</strong> In the rare instance of a package valve defect or incorrect roast lot delivery, exchange claims are accepted within 3 calendar days of receipt with proof of purchase and original unboxing verification.</span>
              </li>
            </ul>
          </div>

          {/* Section 5 */}
          <div className="pt-8 border-t border-[#EDEEEE]">
            <div className="flex items-center gap-3 mb-3">
              <span className="w-8 h-8 rounded-xl bg-[#E7F1BF] text-[#007042] flex items-center justify-center font-800 text-xs">
                05
              </span>
              <h2 className="text-xl sm:text-2xl font-800 text-[#1E3932]">
                Intellectual Property
              </h2>
            </div>
            <p>
              All brand assets across our digital and physical spaces — including the Coffeehouse Lab trademark, photographic artwork, typography, user interface designs, sensory flavor logs, rate-of-rise roast curves, and editorial text — remain the proprietary intellectual property of Coffeehouse Lab and are protected under international copyright and trademark laws.
            </p>
          </div>

          {/* Section 6 */}
          <div className="pt-8 border-t border-[#EDEEEE]">
            <div className="flex items-center gap-3 mb-3">
              <span className="w-8 h-8 rounded-xl bg-[#E7F1BF] text-[#007042] flex items-center justify-center font-800 text-xs">
                06
              </span>
              <h2 className="text-xl sm:text-2xl font-800 text-[#1E3932]">
                Concierge Contact &amp; Inquiries
              </h2>
            </div>
            <p className="mb-4">
              If you have any questions, clarifications, or feedback regarding these Terms of Service, our hospitality concierge team is at your service:
            </p>
            <div className="p-6 rounded-2xl bg-[#FBFBFA] border border-[#EDEEEE] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <div className="font-800 text-[#1E3932] text-base">Coffeehouse Lab Sanctuary</div>
                <div className="text-xs text-[#666666]">Jl. Cikini Raya No. 45, Menteng, Central Jakarta 10330, Indonesia</div>
                <div className="text-xs text-[#666666] mt-0.5">Official Website: https://coffeehouselab.vercel.app</div>
              </div>
              <a
                href="https://wa.me/6281234567890?text=Hello%20Coffeehouse%20Lab%2C%20I%20have%20an%20inquiry%20regarding%20your%20terms%20and%20services"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-pill-primary inline-flex items-center justify-center gap-2 px-6 py-3 text-xs uppercase tracking-wider whitespace-nowrap self-start sm:self-auto"
              >
                <Coffee size={14} />
                WhatsApp Concierge
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
