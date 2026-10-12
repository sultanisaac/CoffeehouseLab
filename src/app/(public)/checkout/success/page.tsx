import type { Metadata } from "next";
import Link from "next/link";
import { CheckCircle, ArrowLeft, Download } from "lucide-react";

export const metadata: Metadata = {
  title: "Pesanan Berhasil!",
};

export default function SuccessPage({
  searchParams,
}: {
  searchParams: { orderId?: string };
}) {
  const orderId = searchParams.orderId || "FN-XXXXXXXX-XXX";

  return (
    <div className="pt-[72px] min-h-screen flex items-center justify-center px-6" style={{ background: "#F5F7FB" }}>
      <div className="max-w-md w-full text-center">
        {/* Animated Check */}
        <div
          className="w-24 h-24 rounded-full flex items-center justify-center mx-auto mb-6"
          style={{
            background: "linear-gradient(135deg, rgba(166,10,12,0.1) 0%, rgba(200,163,110,0.1) 100%)",
            animation: "scaleIn 0.5s ease",
          }}
        >
          <CheckCircle size={52} style={{ color: "#A60A0C" }} />
        </div>

        <h1 className="text-3xl font-700 mb-2" style={{ color: "#362321" }}>
          Pesanan Kamu Berhasil! 🎉
        </h1>
        <p className="text-sm mb-6" style={{ color: "#5a3b38" }}>
          Order ID: <strong style={{ color: "#A60A0C" }}>{orderId}</strong>
        </p>

        <div
          className="rounded-2xl p-6 mb-6 text-left"
          style={{ background: "#FFFFFA", border: "1px solid rgba(200,163,110,0.2)" }}
        >
          <p className="text-sm leading-relaxed" style={{ color: "#5a3b38" }}>
            📱 Kami akan menghubungi kamu via <strong>WhatsApp</strong> dalam beberapa menit untuk konfirmasi pesanan dan info pengiriman.
          </p>
        </div>

        <div className="flex flex-col gap-3 mb-8">
          <Link
            href={`/checkout/receipt/${orderId}`}
            target="_blank"
            className="flex items-center justify-center py-4 text-base font-semibold rounded-xl text-white transition-all shadow-md active:scale-95"
            style={{ background: "linear-gradient(135deg, #A60A0C 0%, #850809 100%)" }}
          >
            <Download size={18} className="mr-2" />
            Download Receipt
          </Link>

          <Link
            href="/"
            id="back-to-home-btn"
            className="flex items-center justify-center py-4 text-base font-semibold rounded-xl transition-all shadow-sm active:scale-95"
            style={{ background: "#FFFFFF", color: "#A60A0C", border: "1px solid rgba(166,10,12,0.2)" }}
          >
            <ArrowLeft size={18} className="mr-2" />
            Kembali ke Beranda
          </Link>
        </div>
      </div>
    </div>
  );
}
