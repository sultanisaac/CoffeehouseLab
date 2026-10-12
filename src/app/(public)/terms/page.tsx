export const metadata = {
  title: "Terms of Service | FreeNow Bakery",
  description: "Syarat dan ketentuan layanan FreeNow Bakery & Ice Cream.",
};

export default function TermsOfServicePage() {
  return (
    <div className="pt-32 pb-20 min-h-screen bg-[#FDFBF7]">
      <div className="max-w-3xl mx-auto px-6">
        <h1 className="text-4xl font-900 text-[#362321] mb-8">Syarat dan Ketentuan (Terms of Service)</h1>
        
        <div className="space-y-6 text-gray-700 leading-relaxed">
          <p>
            Selamat datang di FreeNow Bakery & Ice Cream. Dengan menggunakan layanan, situs web, atau melakukan pembelian di toko kami, Anda menyetujui syarat dan ketentuan berikut ini.
          </p>

          <h2 className="text-2xl font-800 text-[#362321] mt-8 mb-4">1. Layanan dan Produk</h2>
          <p>
            Kami berusaha menyajikan informasi produk, harga, dan ketersediaan seakurat mungkin. Namun, harga dan ketersediaan produk dapat berubah sewaktu-waktu tanpa pemberitahuan sebelumnya.
          </p>

          <h2 className="text-2xl font-800 text-[#362321] mt-8 mb-4">2. Kebijakan Pemesanan & Pembayaran</h2>
          <p>
            Semua pesanan yang telah dikonfirmasi dan dibayar tidak dapat dibatalkan atau diubah. Kami memproses pembayaran melalui pihak ketiga yang aman (Xendit) maupun tunai di cabang kami.
          </p>

          <h2 className="text-2xl font-800 text-[#362321] mt-8 mb-4">3. Pengembalian dan Penukaran</h2>
          <p>
            Karena produk kami adalah makanan dan minuman segar, kami tidak menerima pengembalian (return) kecuali terdapat kesalahan dari pihak kami (misalnya pesanan tertukar atau rusak parah saat pengiriman oleh kurir internal kami).
          </p>

          <h2 className="text-2xl font-800 text-[#362321] mt-8 mb-4">4. Hak Cipta</h2>
          <p>
            Semua konten di situs web ini, termasuk logo, teks, gambar, dan desain adalah milik FreeNow Bakery & Ice Cream dan dilindungi oleh undang-undang hak cipta.
          </p>

          <p className="mt-8 text-sm text-gray-500">
            Terakhir diperbarui: {new Date().toLocaleDateString("id-ID", { year: "numeric", month: "long", day: "numeric" })}
          </p>
        </div>
      </div>
    </div>
  );
}
