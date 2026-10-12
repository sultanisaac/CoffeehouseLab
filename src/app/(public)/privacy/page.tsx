import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Kebijakan Privasi | FreeNow Bakery & Ice Cream",
  description: "Kebijakan privasi FreeNow Bakery & Ice Cream mengenai pengumpulan, penggunaan, dan perlindungan data pribadi pelanggan.",
  alternates: { canonical: "https://www.freenow-bakery.com/privacy" },
  robots: { index: false, follow: false },
};

export default function PrivacyPolicyPage() {
  return (
    <div className="pt-32 pb-20 min-h-screen bg-[#FDFBF7]">
      <div className="max-w-3xl mx-auto px-6">
        <h1 className="text-4xl font-900 text-[#362321] mb-8">Kebijakan Privasi (Privacy Policy)</h1>
        
        <div className="space-y-6 text-gray-700 leading-relaxed">
          <p>
            FreeNow Bakery & Ice Cream ("kami", "milik kami") menghargai privasi Anda. Kebijakan Privasi ini menjelaskan bagaimana kami mengumpulkan, menggunakan, dan melindungi informasi pribadi Anda.
          </p>

          <h2 className="text-2xl font-800 text-[#362321] mt-8 mb-4">1. Informasi yang Kami Kumpulkan</h2>
          <p>
            Kami dapat mengumpulkan informasi pribadi Anda seperti nama, nomor telepon (WhatsApp), alamat email, dan alamat pengiriman saat Anda melakukan pemesanan, mendaftar akun, atau menghubungi kami.
          </p>

          <h2 className="text-2xl font-800 text-[#362321] mt-8 mb-4">2. Penggunaan Informasi</h2>
          <p>
            Informasi yang kami kumpulkan digunakan untuk:
          </p>
          <ul className="list-disc pl-6 space-y-2">
            <li>Memproses dan mengelola pesanan Anda.</li>
            <li>Berkomunikasi dengan Anda terkait pesanan, promo, atau informasi penting lainnya.</li>
            <li>Meningkatkan layanan dan pengalaman pelanggan kami.</li>
          </ul>

          <h2 className="text-2xl font-800 text-[#362321] mt-8 mb-4">3. Keamanan Data</h2>
          <p>
            Kami mengambil langkah-langkah keamanan yang wajar untuk melindungi informasi pribadi Anda dari akses, penggunaan, atau pengungkapan yang tidak sah. Data pembayaran Anda diproses secara aman oleh gateway pembayaran pihak ketiga kami (Xendit).
          </p>

          <h2 className="text-2xl font-800 text-[#362321] mt-8 mb-4">4. Berbagi Informasi</h2>
          <p>
            Kami tidak menjual, menyewakan, atau menukar informasi pribadi Anda kepada pihak ketiga. Kami hanya dapat membagikan data Anda dengan mitra layanan (seperti kurir pengiriman) yang diperlukan untuk memenuhi pesanan Anda.
          </p>

          <p className="mt-8 text-sm text-gray-500">
            Terakhir diperbarui: {new Date().toLocaleDateString("id-ID", { year: "numeric", month: "long", day: "numeric" })}
          </p>
        </div>
      </div>
    </div>
  );
}
