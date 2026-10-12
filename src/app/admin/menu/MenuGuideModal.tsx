"use client";

import { useState, useEffect } from "react";
import {
  X,
  BookOpen,
  Printer,
  Package,
  Layers,
  Sparkles,
  ShoppingBag,
  CheckCircle2,
  AlertTriangle,
  Search,
  ArrowUpDown,
  Tag,
  Flame,
} from "lucide-react";

interface MenuGuideModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function MenuGuideModal({ isOpen, onClose }: MenuGuideModalProps) {
  const [activeTab, setActiveTab] = useState<
    "overview" | "packaging" | "categories" | "toppings" | "products" | "tips"
  >("overview");

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && isOpen) {
        onClose();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handlePrintFullGuide = () => {
    const printWindow = window.open("", "_blank");
    if (!printWindow) {
      alert("Izinkan popup untuk mencetak dokumen panduan.");
      return;
    }

    printWindow.document.write(`
      <!DOCTYPE html>
      <html lang="id">
      <head>
        <meta charset="UTF-8">
        <title>Panduan Penggunaan Menu - FreeNow Bakery & Ice Cream</title>
        <style>
          @import url('https://fonts.googleapis.com/css2?family=Outfit:wght@400;600;700;800&display=swap');
          @page { size: A4; margin: 16mm; }
          body {
            font-family: 'Outfit', sans-serif;
            color: #362321;
            line-height: 1.5;
            background: #fff;
            margin: 0;
            padding: 20px;
          }
          h1, h2, h3 { color: #362321; margin-top: 24px; margin-bottom: 8px; }
          h1 { font-size: 24px; border-bottom: 2px solid #C8A36E; padding-bottom: 8px; }
          h2 { font-size: 18px; color: #8A6434; border-left: 4px solid #C8A36E; padding-left: 8px; }
          h3 { font-size: 15px; }
          p, li { font-size: 13px; color: #4a3230; }
          .header-box {
            background: #F8F3E8;
            padding: 16px;
            border-radius: 8px;
            border: 1px solid #ebd9bf;
            margin-bottom: 20px;
          }
          .badge {
            display: inline-block;
            background: #C8A36E;
            color: #fff;
            padding: 3px 8px;
            border-radius: 4px;
            font-size: 11px;
            font-weight: 700;
          }
          table {
            width: 100%;
            border-collapse: collapse;
            margin: 12px 0;
            font-size: 12px;
          }
          th, td {
            border: 1px solid #e0d5c8;
            padding: 8px 10px;
            text-align: left;
          }
          th { background: #F8F3E8; font-weight: 700; color: #362321; }
          .step-box {
            background: #faf8f5;
            border: 1px solid #efe8dd;
            border-radius: 6px;
            padding: 10px 14px;
            margin: 8px 0;
            page-break-inside: avoid;
          }
          .warning-box {
            background: #fff5f5;
            border-left: 4px solid #e53e3e;
            padding: 10px 14px;
            margin: 10px 0;
            font-size: 12px;
            color: #9b2c2c;
          }
          @media print {
            body { padding: 0; }
            .no-print { display: none; }
          }
        </style>
      </head>
      <body>
        <div class="header-box">
          <span class="badge">SOP OPERASIONAL ADMIN</span>
          <h1 style="margin-top: 8px; margin-bottom: 4px;">Panduan Kelola Menu (/admin/menu)</h1>
          <p style="margin: 0; font-weight: 600;">FreeNow Bakery & Ice Cream — Versi Sistem Aktif</p>
        </div>

        <h2>1. Pengaturan Harga Packaging (Custom Bulk Box)</h2>
        <div class="step-box">
          <p><strong>Fungsi:</strong> Menentukan biaya ekstra per kotak saat pembeli memilih Custom Bulk Box (maksimal 4 produk/box).</p>
          <ol>
            <li>Buka kartu <strong>"Harga Packaging Custom Bulk Box"</strong> di bagian atas halaman.</li>
            <li>Ketik nominal harga di kolom input <strong>Rp</strong> (contoh: <code>5000</code>).</li>
            <li>Klik tombol <strong>Simpan</strong>.</li>
          </ol>
        </div>

        <h2>2. Kelola Kategori Produk (CRUD & Urutan)</h2>
        <div class="step-box">
          <ul>
            <li><strong>Tambah Kategori:</strong> Buka modal "Kelola Kategori", isi nama dan emoji, lalu klik "+ Tambah Kategori".</li>
            <li><strong>Ubah Urutan (Drag & Drop):</strong> Tarik ikon grip di sebelah kiri kategori ke atas/bawah. Urutan otomatis tersimpan dan sinkron ke website pembeli.</li>
            <li><strong>Edit:</strong> Klik ikon pensil untuk mengubah nama dan emoji.</li>
            <li><strong>Hapus:</strong> Klik ikon tempat sampah. <em>Pastikan tidak ada menu yang sedang memakai kategori ini sebelum menghapus!</em></li>
          </ul>
        </div>

        <h2>3. Kelola Topping (CRUD Topping)</h2>
        <div class="step-box">
          <ul>
            <li><strong>Tambah Topping:</strong> Buka modal "Kelola Topping", masukkan nama, emoji, dan harga tambahan (Rp), klik "+ Tambah Topping".</li>
            <li><strong>Edit:</strong> Klik ikon pensil untuk memperbarui nama, emoji, atau harga.</li>
            <li><strong>Hapus:</strong> Klik ikon tempat sampah untuk menghapus topping permanen.</li>
          </ul>
        </div>

        <h2>4. Manajemen Produk Menu (CRUD & Stok)</h2>
        <div class="step-box">
          <ol>
            <li><strong>Tambah Menu:</strong> Klik tombol "+ Tambah Produk". Isi Nama, Harga Jual, Harga Asli (opsional untuk efek diskon/coret), Kategori, dan Deskripsi.</li>
            <li><strong>Upload Foto:</strong> Pilih file gambar dari komputer/HP (otomatis diunggah ke ImgBB).</li>
            <li><strong>Hubungkan Topping & Stok Topping:</strong> Klik topping yang bisa dipilih untuk menu ini. Atur status per-topping: <em>✓ Tersedia</em> atau <em>❌ Habis</em>.</li>
            <li><strong>Menu Unggulan:</strong> Centang "Jadikan Produk Unggulan 🌟" agar tampil di beranda depan.</li>
            <li><strong>Toggle Stok Cepat (1-Klik):</strong> Di kartu produk, klik tombol "Tersedia" atau "Habis" di pojok kiri bawah tanpa perlu membuka menu edit.</li>
          </ol>
        </div>

        <div class="warning-box">
          <strong>Perhatian:</strong> Menghapus produk bersifat permanen. Jika produk hanya kosong sementara, gunakan tombol status <strong>"Habis"</strong> daripada menghapusnya.
        </div>

        <script>
          window.onload = function() {
            window.print();
          };
        </script>
      </body>
      </html>
    `);
    printWindow.document.close();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/60 backdrop-blur-sm animate-in fade-in duration-200"
      onClick={onClose}
    >
      <div
        className="bg-white rounded-3xl w-full max-w-4xl max-h-[92vh] flex flex-col shadow-2xl border border-amber-100 overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Header */}
        <div className="p-4 sm:p-6 border-b border-gray-100 bg-gradient-to-r from-[#F8F3E8] to-white flex items-center justify-between gap-4 shrink-0">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-[#362321] text-amber-300 flex items-center justify-center shadow-md">
              <BookOpen size={20} />
            </div>
            <div>
              <h2 className="text-lg sm:text-xl font-800 text-[#362321] flex items-center gap-2">
                Panduan Operasional Menu
                <span className="text-[10px] font-700 uppercase bg-[#C8A36E]/20 text-[#845d28] px-2 py-0.5 rounded-full">
                  Admin Guide
                </span>
              </h2>
              <p className="text-xs text-gray-500 mt-0.5">
                Petunjuk lengkap penggunaan halaman Menu
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handlePrintFullGuide}
              className="bg-white hover:bg-amber-50 text-[#362321] border border-amber-200/80 px-3 py-2 rounded-xl text-xs sm:text-sm font-700 shadow-sm transition-all flex items-center gap-1.5"
              title="Cetak panduan atau simpan ke format PDF"
            >
              <Printer size={16} className="text-[#C8A36E]" />
              <span className="hidden sm:inline">Cetak / Simpan PDF</span>
            </button>
            <button
              onClick={onClose}
              className="p-2 text-gray-400 hover:text-gray-700 hover:bg-gray-100 rounded-full transition-colors"
            >
              <X size={20} />
            </button>
          </div>
        </div>

        {/* Tab Navigation */}
        <div className="bg-[#FAF7F2] border-b border-amber-100/60 px-4 sm:px-6 flex gap-2 overflow-x-auto no-scrollbar shrink-0 py-2.5">
          <button
            onClick={() => setActiveTab("overview")}
            className={`px-3.5 py-2 rounded-xl text-xs font-700 transition-all shrink-0 flex items-center gap-1.5 ${
              activeTab === "overview"
                ? "bg-[#362321] text-white shadow-sm"
                : "bg-white text-gray-600 hover:bg-amber-50/60 border border-gray-200/70"
            }`}
          >
            <Sparkles size={14} className={activeTab === "overview" ? "text-amber-300" : "text-amber-600"} />
            Ringkasan
          </button>
          <button
            onClick={() => setActiveTab("packaging")}
            className={`px-3.5 py-2 rounded-xl text-xs font-700 transition-all shrink-0 flex items-center gap-1.5 ${
              activeTab === "packaging"
                ? "bg-[#362321] text-white shadow-sm"
                : "bg-white text-gray-600 hover:bg-amber-50/60 border border-gray-200/70"
            }`}
          >
            <Package size={14} className={activeTab === "packaging" ? "text-amber-300" : "text-amber-600"} />
            Harga Box
          </button>
          <button
            onClick={() => setActiveTab("categories")}
            className={`px-3.5 py-2 rounded-xl text-xs font-700 transition-all shrink-0 flex items-center gap-1.5 ${
              activeTab === "categories"
                ? "bg-[#362321] text-white shadow-sm"
                : "bg-white text-gray-600 hover:bg-amber-50/60 border border-gray-200/70"
            }`}
          >
            <Layers size={14} className={activeTab === "categories" ? "text-amber-300" : "text-amber-600"} />
            Kategori
          </button>
          <button
            onClick={() => setActiveTab("toppings")}
            className={`px-3.5 py-2 rounded-xl text-xs font-700 transition-all shrink-0 flex items-center gap-1.5 ${
              activeTab === "toppings"
                ? "bg-[#362321] text-white shadow-sm"
                : "bg-white text-gray-600 hover:bg-amber-50/60 border border-gray-200/70"
            }`}
          >
            <Tag size={14} className={activeTab === "toppings" ? "text-amber-300" : "text-amber-600"} />
            Topping
          </button>
          <button
            onClick={() => setActiveTab("products")}
            className={`px-3.5 py-2 rounded-xl text-xs font-700 transition-all shrink-0 flex items-center gap-1.5 ${
              activeTab === "products"
                ? "bg-[#362321] text-white shadow-sm"
                : "bg-white text-gray-600 hover:bg-amber-50/60 border border-gray-200/70"
            }`}
          >
            <ShoppingBag size={14} className={activeTab === "products" ? "text-amber-300" : "text-amber-600"} />
            Produk Menu
          </button>
          <button
            onClick={() => setActiveTab("tips")}
            className={`px-3.5 py-2 rounded-xl text-xs font-700 transition-all shrink-0 flex items-center gap-1.5 ${
              activeTab === "tips"
                ? "bg-[#362321] text-white shadow-sm"
                : "bg-white text-gray-600 hover:bg-amber-50/60 border border-gray-200/70"
            }`}
          >
            <Flame size={14} className={activeTab === "tips" ? "text-amber-300" : "text-amber-600"} />
            SOP & Tips Kasir
          </button>
        </div>

        {/* Modal Scrollable Body */}
        <div className="p-4 sm:p-6 overflow-y-auto flex-1 space-y-6 text-[#362321]">
          {/* TAB 1: OVERVIEW */}
          {activeTab === "overview" && (
            <div className="space-y-5 animate-in fade-in duration-150">
              <div className="bg-amber-50/50 border border-amber-200/60 p-4 rounded-2xl">
                <h3 className="font-800 text-sm sm:text-base text-[#362321] flex items-center gap-2">
                  🍰 Selamat Datang di Panel Manajemen Menu
                </h3>
                <p className="text-xs sm:text-sm text-gray-600 mt-1.5 leading-relaxed">
                  Halaman ini adalah pusat kontrol utama untuk seluruh katalog toko Anda di FreeNow Bakery & Ice Cream.
                  Setiap perubahan (harga, stok habis, menu baru) akan <strong>langsung terlihat secara real-time</strong> di website pemesanan pelanggan dan sistem kasir (POS).
                </p>
              </div>

              <div>
                <h4 className="font-700 text-sm text-[#362321] mb-3">Tata Letak & Komponen Utama:</h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div className="p-3.5 bg-gray-50 rounded-xl border border-gray-100">
                    <span className="font-700 text-xs text-[#C8A36E] uppercase">1. Baris Aksi Atas</span>
                    <p className="text-xs text-gray-600 mt-1">
                      Akses cepat untuk membuka modal <strong>Kelola Kategori</strong>, <strong>Kelola Topping</strong>, dan tombol <strong>+ Tambah Produk</strong>.
                    </p>
                  </div>
                  <div className="p-3.5 bg-gray-50 rounded-xl border border-gray-100">
                    <span className="font-700 text-xs text-[#C8A36E] uppercase">2. Kotak Harga Packaging</span>
                    <p className="text-xs text-gray-600 mt-1">
                      Mengatur tarif biaya packaging untuk paket Custom Bulk Box pelanggan.
                    </p>
                  </div>
                  <div className="p-3.5 bg-gray-50 rounded-xl border border-gray-100">
                    <span className="font-700 text-xs text-[#C8A36E] uppercase">3. Filter & Pencarian</span>
                    <p className="text-xs text-gray-600 mt-1">
                      Cari produk berdasarkan nama, filter status (Tersedia/Habis), urutkan harga/terbaru, dan tab kategori.
                    </p>
                  </div>
                  <div className="p-3.5 bg-gray-50 rounded-xl border border-gray-100">
                    <span className="font-700 text-xs text-[#C8A36E] uppercase">4. Kartu Produk Interaktif</span>
                    <p className="text-xs text-gray-600 mt-1">
                      Lihat foto produk, badge unggulan, harga diskon, topping terhubung, dan tombol 1-klik untuk toggle status ketersediaan.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* TAB 2: PACKAGING */}
          {activeTab === "packaging" && (
            <div className="space-y-4 animate-in fade-in duration-150">
              <div className="flex items-start gap-3 bg-amber-50/60 p-4 rounded-2xl border border-amber-200/80">
                <Package className="text-[#C8A36E] shrink-0 mt-0.5" size={24} />
                <div>
                  <h3 className="font-800 text-sm sm:text-base text-[#362321]">
                    Harga Packaging Custom Bulk Box
                  </h3>
                  <p className="text-xs sm:text-sm text-gray-600 mt-1">
                    Biaya tambahan untuk setiap 1 box kemasan khusus. Pelanggan dapat mengisi hingga maksimal <strong>4 produk per box</strong>.
                  </p>
                </div>
              </div>

              <div className="space-y-2">
                <h4 className="font-700 text-xs uppercase tracking-wider text-gray-500">Langkah Pengaturan:</h4>
                <div className="bg-gray-50 border border-gray-200/70 p-4 rounded-2xl space-y-3 text-xs sm:text-sm">
                  <div className="flex items-start gap-3">
                    <span className="w-6 h-6 rounded-full bg-[#362321] text-white flex items-center justify-center font-700 text-xs shrink-0">1</span>
                    <p>Temukan kartu <strong>"Harga Packaging Custom Bulk Box"</strong> di bawah judul Daftar Menu.</p>
                  </div>
                  <div className="flex items-start gap-3">
                    <span className="w-6 h-6 rounded-full bg-[#362321] text-white flex items-center justify-center font-700 text-xs shrink-0">2</span>
                    <p>Ketikkan nominal angka di sebelah simbol <strong>Rp</strong> (misal: ketik <code>5000</code> untuk lima ribu rupiah).</p>
                  </div>
                  <div className="flex items-start gap-3">
                    <span className="w-6 h-6 rounded-full bg-[#362321] text-white flex items-center justify-center font-700 text-xs shrink-0">3</span>
                    <p>Klik tombol hitam <strong>Simpan</strong> di sampingnya. Nilai otomatis tersimpan di database.</p>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* TAB 3: CATEGORIES */}
          {activeTab === "categories" && (
            <div className="space-y-4 animate-in fade-in duration-150">
              <div className="bg-[#FAF7F2] p-4 rounded-2xl border border-amber-200/70">
                <h3 className="font-800 text-sm sm:text-base text-[#362321] flex items-center gap-2">
                  <Layers className="text-[#C8A36E]" size={18} />
                  Manajemen Kategori Produk
                </h3>
                <p className="text-xs sm:text-sm text-gray-600 mt-1">
                  Kategori mengelompokkan produk di etalase pembeli dan kasir (misal: 🥐 Bakery, 🍦 Ice Cream, 🍰 Cakes).
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs sm:text-sm">
                <div className="bg-white p-4 rounded-2xl border border-gray-200 shadow-sm space-y-2">
                  <h4 className="font-700 text-[#362321] flex items-center gap-1.5">
                    <span className="text-base">➕</span> Tambah Kategori Baru
                  </h4>
                  <p className="text-gray-600 text-xs leading-relaxed">
                    Klik <strong>Kelola Kategori</strong>. Pada formulir atas, isi <strong>Nama Kategori</strong> (misal: <em>Minuman Dingin</em>) dan <strong>Emoji</strong> (misal: <em>🥤</em>). Klik <strong>Tambah Kategori</strong>.
                  </p>
                </div>

                <div className="bg-white p-4 rounded-2xl border border-gray-200 shadow-sm space-y-2">
                  <h4 className="font-700 text-[#362321] flex items-center gap-1.5">
                    <ArrowUpDown size={16} className="text-[#C8A36E]" /> Urutan (Drag & Drop)
                  </h4>
                  <p className="text-gray-600 text-xs leading-relaxed">
                    Tahan ikon titik pegangan (<code className="font-mono text-gray-400">⋮⋮</code>) di kiri nama kategori, lalu geser ke atas atau ke bawah. Urutan tab di halaman pembeli akan langsung tersinkron otomatis!
                  </p>
                </div>

                <div className="bg-white p-4 rounded-2xl border border-gray-200 shadow-sm space-y-2">
                  <h4 className="font-700 text-[#362321] flex items-center gap-1.5">
                    <span className="text-base">✏️</span> Edit Kategori
                  </h4>
                  <p className="text-gray-600 text-xs leading-relaxed">
                    Klik tombol pensil biru pada kategori yang ingin diedit, perbarui data pada formulir, lalu klik <strong>Simpan Perubahan</strong>.
                  </p>
                </div>

                <div className="bg-white p-4 rounded-2xl border border-red-100 shadow-sm space-y-2">
                  <h4 className="font-700 text-red-700 flex items-center gap-1.5">
                    <AlertTriangle size={16} className="text-red-500" /> Hapus Kategori
                  </h4>
                  <p className="text-gray-600 text-xs leading-relaxed">
                    Klik ikon tempat sampah merah. <strong>Peringatan:</strong> Pastikan tidak ada produk yang masih menggunakan kategori tersebut sebelum dihapus.
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* TAB 4: TOPPINGS */}
          {activeTab === "toppings" && (
            <div className="space-y-4 animate-in fade-in duration-150">
              <div className="bg-[#FAF7F2] p-4 rounded-2xl border border-amber-200/70">
                <h3 className="font-800 text-sm sm:text-base text-[#362321] flex items-center gap-2">
                  <Tag className="text-[#C8A36E]" size={18} />
                  Manajemen Topping (Opsi Tambahan)
                </h3>
                <p className="text-xs sm:text-sm text-gray-600 mt-1">
                  Topping adalah tambahan berbayar atau gratis yang bisa dipilih pembeli saat memesan produk tertentu (misal: 🍫 Choco Chips +3k, 🧀 Extra Cheese +4k).
                </p>
              </div>

              <div className="space-y-3">
                <div className="p-4 bg-gray-50 rounded-2xl border border-gray-200 space-y-2 text-xs sm:text-sm">
                  <h4 className="font-700 text-[#362321]">Cara Menambah & Mengelola Topping:</h4>
                  <ol className="list-decimal list-inside space-y-1.5 text-gray-600">
                    <li>Klik tombol <strong>Kelola Topping</strong> di atas.</li>
                    <li>Ketik <strong>Nama Topping</strong> (contoh: <em>Almond Flakes</em>).</li>
                    <li>Ketik <strong>Emoji</strong> pendukung (contoh: <em>🥜</em>).</li>
                    <li>Ketik <strong>Harga Topping</strong> dalam rupiah bulat (contoh: <code>3000</code>). Jika gratis isi <code>0</code>.</li>
                    <li>Klik <strong>Tambah Topping</strong>. Topping sekarang siap ditautkan ke menu produk mana saja.</li>
                  </ol>
                </div>
              </div>
            </div>
          )}

          {/* TAB 5: PRODUCTS */}
          {activeTab === "products" && (
            <div className="space-y-5 animate-in fade-in duration-150">
              <div className="bg-amber-50/60 p-4 rounded-2xl border border-amber-200/80">
                <h3 className="font-800 text-sm sm:text-base text-[#362321] flex items-center gap-2">
                  <ShoppingBag className="text-[#C8A36E]" size={18} />
                  Manajemen Produk (CRUD & Kontrol Stok)
                </h3>
                <p className="text-xs sm:text-sm text-gray-600 mt-1">
                  Langkah menambah, mengedit foto, mengatur diskon, dan kontrol ketersediaan menu.
                </p>
              </div>

              <div className="space-y-4 text-xs sm:text-sm">
                <div className="p-4 bg-white rounded-2xl border border-gray-200 shadow-sm space-y-2">
                  <h4 className="font-700 text-[#362321] text-sm">1. Menambah Produk Baru</h4>
                  <ul className="space-y-1.5 text-gray-600 list-disc list-inside">
                    <li>Klik tombol emas <strong>+ Tambah Produk</strong>.</li>
                    <li><strong>Nama & Harga Jual:</strong> Isi nama menu dan harga final yang dibayar pembeli.</li>
                    <li><strong>Harga Asli (Opsional):</strong> Jika sedang promo/diskon, isi harga awal di sini. Sistem akan mencoret harga ini di etalase pembeli.</li>
                    <li><strong>Gambar Produk:</strong> Pilih file gambar dari galeri/laptop. Gambar otomatis diunggah ke cloud ImgBB.</li>
                    <li><strong>Jadikan Produk Unggulan 🌟:</strong> Centang opsi ini agar menu tampil di baris teratas beranda depan.</li>
                  </ul>
                </div>

                <div className="p-4 bg-amber-50/40 rounded-2xl border border-amber-200/70 space-y-2">
                  <h4 className="font-700 text-[#362321] text-sm flex items-center gap-2">
                    <CheckCircle2 size={16} className="text-green-600" />
                    2. Smart Toppings & Stok Topping per Menu
                  </h4>
                  <p className="text-gray-600 leading-relaxed">
                    Di dalam form produk, klik pill topping untuk menautkannya ke produk ini. Setelah aktif, akan muncul tombol status:
                  </p>
                  <div className="flex gap-2 items-center pt-1">
                    <span className="bg-green-100 text-green-700 px-2.5 py-1 rounded-full text-xs font-700">✓ Tersedia</span>
                    <span className="text-gray-400">atau</span>
                    <span className="bg-red-100 text-red-700 px-2.5 py-1 rounded-full text-xs font-700">❌ Habis</span>
                  </div>
                  <p className="text-gray-500 text-[11px] mt-1">
                    Jika persediaan topping di dapur sedang kosong sementara untuk menu ini, ubah ke <strong>❌ Habis</strong> agar pelanggan tidak dapat memilihnya.
                  </p>
                </div>

                <div className="p-4 bg-white rounded-2xl border border-gray-200 shadow-sm space-y-2">
                  <h4 className="font-700 text-[#362321] text-sm">3. Toggle Cepat Stok Habis/Tersedia (1-Klik)</h4>
                  <p className="text-gray-600 leading-relaxed">
                    Tidak perlu membuka form edit. Pada kartu produk di katalog, langsung klik tombol di pojok kiri bawah:
                  </p>
                  <p className="font-600 text-gray-700">
                    Tombol <span className="text-red-600 bg-red-50 px-2 py-0.5 rounded">Habis</span> menandai produk kosong (kartu akan berwarna abu-abu & bertuliskan HABIS). Klik <span className="text-green-600 bg-green-50 px-2 py-0.5 rounded">Tersedia</span> untuk mengaktifkannya kembali.
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* TAB 6: TIPS */}
          {activeTab === "tips" && (
            <div className="space-y-4 animate-in fade-in duration-150 text-xs sm:text-sm">
              <div className="bg-[#FAF7F2] p-4 rounded-2xl border border-amber-200/70">
                <h3 className="font-800 text-sm sm:text-base text-[#362321] flex items-center gap-2">
                  <Flame className="text-[#C8A36E]" size={18} />
                  SOP Harian Staf Kasir & Admin Toko
                </h3>
                <p className="text-xs text-gray-600 mt-1">
                  Praktik terbaik saat membuka dan menutup operasional harian toko.
                </p>
              </div>

              <div className="space-y-3">
                <div className="p-3.5 bg-white rounded-xl border border-gray-200">
                  <h4 className="font-700 text-[#362321]">☀️ Pagi Hari (Opening Toko):</h4>
                  <p className="text-gray-600 mt-1">
                    Cek persediaan dapur. Gunakan filter <strong>Status: Habis</strong> untuk melihat menu yang kemarin dinonaktifkan. Aktifkan kembali menu yang sudah matang/siap dijual hari ini.
                  </p>
                </div>

                <div className="p-3.5 bg-white rounded-xl border border-gray-200">
                  <h4 className="font-700 text-[#362321]">🕒 Siang / Jam Sibuk:</h4>
                  <p className="text-gray-600 mt-1">
                    Jika ada menu kue atau es krim yang stok fisiknya habis di rak, segera klik tombol <strong>"Habis"</strong> pada kartu produk agar pembeli online tidak memesan menu kosong.
                  </p>
                </div>

                <div className="p-3.5 bg-white rounded-xl border border-gray-200">
                  <h4 className="font-700 text-[#362321]">📸 Tips Foto Menu:</h4>
                  <p className="text-gray-600 mt-1">
                    Gunakan foto dengan rasio persegi (1:1) atau 4:3 dengan pencahayaan terang dan latar belakang bersih agar tampilan katalog terlihat menggugah selera.
                  </p>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Modal Footer */}
        <div className="p-4 border-t border-gray-100 bg-gray-50 flex flex-col sm:flex-row justify-between items-center gap-3 shrink-0">
          <p className="text-[11px] text-gray-500 text-center sm:text-left">
            💡 <em>Tekan tombol <strong>Cetak / Simpan PDF</strong> di atas untuk mengunduh versi cetak resmi.</em>
          </p>
          <button
            onClick={onClose}
            className="w-full sm:w-auto px-6 py-2 rounded-xl bg-[#362321] text-white font-700 text-xs hover:bg-[#4a3230] transition-colors"
          >
            Tutup Panduan
          </button>
        </div>
      </div>
    </div>
  );
}
