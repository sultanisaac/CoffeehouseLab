import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ShieldCheck, CheckCircle2 } from "lucide-react";

export const metadata: Metadata = {
  title: "Privacy Policy | Coffeehouse Lab",
  description:
    "Privacy policy for Coffeehouse Lab regarding the collection, processing, and protection of customer information.",
  alternates: { canonical: "https://coffeehouselab.vercel.app/privacy" },
  openGraph: {
    title: "Privacy Policy | Coffeehouse Lab",
    description:
      "Our commitment to protecting your personal information at Coffeehouse Lab Specialty Coffee Roasters & Artisanal Cafe Sanctuary.",
    url: "https://coffeehouselab.vercel.app/privacy",
    type: "website",
    images: [{ url: "https://coffeehouselab.vercel.app/og-image.png", width: 1200, height: 630, alt: "Privacy Policy | Coffeehouse Lab", type: "image/png" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Privacy Policy | Coffeehouse Lab",
    description: "Our commitment to protecting your personal information at Coffeehouse Lab.",
    images: ["https://coffeehouselab.vercel.app/og-image.png"],
  },
  robots: { index: true, follow: true },
};

export default function PrivacyPolicyPage() {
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
            style={{ background: "#007042" }}
          />
          <div className="relative z-10">
            <h1 className="text-3xl sm:text-5xl font-900 tracking-tight text-white mb-4">
              Privacy Policy
            </h1>
            <p className="text-sm sm:text-base text-white/80 max-w-2xl font-light leading-relaxed">
              Our commitment to protecting your personal data and privacy at Coffeehouse Lab (<a href="https://coffeehouselab.vercel.app" className="text-[#D2A049] underline">coffeehouselab.vercel.app</a>).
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
                Our Privacy Commitment
              </h2>
            </div>
            <p className="mb-3">
              <strong>Coffeehouse Lab</strong> (&ldquo;we&rdquo;, &ldquo;our&rdquo;, or &ldquo;us&rdquo;) deeply respects the privacy and confidentiality of every visitor to our website, guest in our cafe sanctuary, and patron purchasing whole-bean coffee.
            </p>
            <p>
              This Privacy Policy is established in accordance with applicable data privacy legislation — including <strong>Law No. 27 of 2022 on Personal Data Protection (UU PDP)</strong> — to outline how your information is collected, processed, and safeguarded when using <a href="https://coffeehouselab.vercel.app" className="text-[#007042] underline">coffeehouselab.vercel.app</a> and interacting with our services.
            </p>
          </div>

          {/* Section 2 */}
          <div className="pt-8 border-t border-[#EDEEEE]">
            <div className="flex items-center gap-3 mb-3">
              <span className="w-8 h-8 rounded-xl bg-[#E7F1BF] text-[#007042] flex items-center justify-center font-800 text-xs">
                02
              </span>
              <h2 className="text-xl sm:text-2xl font-800 text-[#1E3932]">
                Information We Collect
              </h2>
            </div>
            <p className="mb-3">
              We collect information that you voluntarily provide when placing an order, reserving tasting seats, or contacting our concierge:
            </p>
            <ul className="space-y-2.5 pl-2">
              <li className="flex items-start gap-2.5">
                <CheckCircle2 size={16} className="text-[#007042] shrink-0 mt-1" />
                <span><strong>Contact Details:</strong> Full name, WhatsApp phone number, and email address used for order coordination, tasting flight reservations, or lab bulletin updates.</span>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2 size={16} className="text-[#007042] shrink-0 mt-1" />
                <span><strong>Delivery Address:</strong> Complete delivery destination and recipient notes for packaged coffee bean shipping and merchandise fulfillment.</span>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2 size={16} className="text-[#007042] shrink-0 mt-1" />
                <span><strong>Transaction Logs:</strong> Order numbers, item details, and verified payment confirmation statuses. <em>(Note: We never store your credit card numbers, CVVs, or banking PINs; all digital payments are encrypted directly through certified payment gateways such as Xendit / QRIS).</em></span>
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
                Purpose of Data Processing
              </h2>
            </div>
            <p className="mb-3">
              The information you entrust to us is used exclusively for lawful roastery and hospitality operations:
            </p>
            <ul className="space-y-2 pl-2">
              <li className="flex items-start gap-2.5">
                <CheckCircle2 size={16} className="text-[#007042] shrink-0 mt-1" />
                <span>To prepare, fulfill, and ship your cafe beverage and specialty coffee bean orders.</span>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2 size={16} className="text-[#007042] shrink-0 mt-1" />
                <span>To send tasting room confirmations, workshop passes, and order receipts via WhatsApp or email.</span>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2 size={16} className="text-[#007042] shrink-0 mt-1" />
                <span>To optimize website performance and elevate the personalized hospitality of our sanctuary.</span>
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
                Data Confidentiality &amp; Third Parties
              </h2>
            </div>
            <p className="mb-3">
              <strong>Coffeehouse Lab maintains a strict confidentiality policy: we never sell, rent, monetize, or trade your personal information to third parties</strong> for external advertising or marketing campaigns.
            </p>
            <p>
              Your data is shared strictly on a need-to-know basis with trusted operational partners required to deliver our services, such as licensed payment gateways (Xendit) and certified shipping couriers for coffee bean dispatch.
            </p>
          </div>

          {/* Section 5 */}
          <div className="pt-8 border-t border-[#EDEEEE]">
            <div className="flex items-center gap-3 mb-3">
              <span className="w-8 h-8 rounded-xl bg-[#E7F1BF] text-[#007042] flex items-center justify-center font-800 text-xs">
                05
              </span>
              <h2 className="text-xl sm:text-2xl font-800 text-[#1E3932]">
                Security &amp; Encryption Protocols
              </h2>
            </div>
            <p>
              All data transmissions on <a href="https://coffeehouselab.vercel.app" className="text-[#007042] underline">coffeehouselab.vercel.app</a> are secured using modern <strong>Transport Layer Security (TLS/HTTPS)</strong> encryption. Database access is strictly protected through multi-level authentication and tokenized protocols to prevent unauthorized access, tampering, or disclosure.
            </p>
          </div>

          {/* Section 6 */}
          <div className="pt-8 border-t border-[#EDEEEE]">
            <div className="flex items-center gap-3 mb-3">
              <span className="w-8 h-8 rounded-xl bg-[#E7F1BF] text-[#007042] flex items-center justify-center font-800 text-xs">
                06
              </span>
              <h2 className="text-xl sm:text-2xl font-800 text-[#1E3932]">
                Your Rights &amp; Privacy Concierge
              </h2>
            </div>
            <p className="mb-4">
              Under personal data protection regulations, you retain full rights to request verification of data on record, request corrections to inaccurate details, or request the deletion of your personal records from our active systems by contacting our Data Privacy Concierge:
            </p>
            <div className="p-6 rounded-2xl bg-[#FBFBFA] border border-[#EDEEEE] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <div className="font-800 text-[#1E3932] text-base">Coffeehouse Lab Privacy Concierge</div>
                <div className="text-xs text-[#666666]">Email: privacy@coffeehouselab.com / support@coffeehouselab.com</div>
                <div className="text-xs text-[#666666] mt-0.5">Official Website: https://coffeehouselab.vercel.app</div>
              </div>
              <a
                href="https://wa.me/6281234567890?text=Hello%20Coffeehouse%20Lab%20Privacy%20Concierge%2C%20I%20have%20an%20inquiry%20regarding%20my%20data%20and%20privacy"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-pill-primary inline-flex items-center justify-center gap-2 px-6 py-3 text-xs uppercase tracking-wider whitespace-nowrap self-start sm:self-auto"
              >
                <ShieldCheck size={14} />
                Contact Privacy Officer
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
