"use client";

import { useState, useEffect } from "react";
import {
  X,
  BookOpen,
  Printer,
  Building2,
  Image as ImageIcon,
  KeyRound,
  ShieldAlert,
  Sparkles,
  MapPin,
  Clock,
  CheckCircle2,
  AlertTriangle,
  Globe,
  ExternalLink,
} from "lucide-react";

interface BranchGuideModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function BranchGuideModal({ isOpen, onClose }: BranchGuideModalProps) {
  const [activeTab, setActiveTab] = useState<
    "overview" | "login_access" | "media" | "store_info" | "pos_security"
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
        <title>Panduan Penggunaan Kelola Cabang - FreeNow Bakery & Ice Cream</title>
        <style>
          @import url('https://fonts.googleapis.com/css2?family=Outfit:wght@400;600;700;800&display=swap');
          @page { size: A4; margin: 15mm; }
          body {
            font-family: 'Outfit', sans-serif;
            color: #362321;
            line-height: 1.5;
            background: #fff;
            margin: 0;
            padding: 16px;
          }
          h1, h2, h3 { color: #362321; margin-top: 20px; margin-bottom: 6px; }
          h1 { font-size: 22px; border-bottom: 2px solid #C8A36E; padding-bottom: 6px; }
          h2 { font-size: 16px; color: #8A6434; border-left: 4px solid #C8A36E; padding-left: 8px; margin-top: 16px; }
          h3 { font-size: 14px; }
          p, li { font-size: 12px; color: #4a3230; }
          .header-box {
            background: #F8F3E8;
            padding: 14px 18px;
            border-radius: 8px;
            border: 1px solid #ebd9bf;
            margin-bottom: 16px;
          }
          .badge {
            display: inline-block;
            background: #C8A36E;
            color: #fff;
            padding: 3px 8px;
            border-radius: 4px;
            font-size: 10px;
            font-weight: 700;
          }
          .alert-critical {
            background: #fef2f2;
            border-left: 4px solid #dc2626;
            padding: 10px 14px;
            margin: 12px 0;
            border-radius: 4px;
            font-size: 12px;
          }
          .alert-critical strong { color: #991b1b; }
          table {
            width: 100%;
            border-collapse: collapse;
            margin: 10px 0;
            font-size: 11px;
          }
          th, td {
            border: 1px solid #e0d5c8;
            padding: 7px 9px;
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
          @media print {
            body { padding: 0; }
            .no-print { display: none; }
          }
        </style>
      </head>
      <body>
        <div class="header-box">
          <span class="badge">SOP OPERASIONAL MULTI-CABANG</span>
          <h1 style="margin-top: 8px; margin-bottom: 4px;">Panduan Kelola Cabang & Outlet (/admin/cabang)</h1>
          <p style="margin: 0; font-weight: 600;">FreeNow Bakery & Ice Cream — Petunjuk Lengkap Admin & Kasir</p>
        </div>

        <div class="alert-critical">
          <strong>PENTING: Aturan Akses Staf Non-Admin (Kasir / Supervisor Cabang):</strong><br/>
          Website publik sengaja tidak menyediakan tombol login kasir demi estetika toko. Staf cabang yang ingin mengakses sistem POS cabang masing-masing <strong>wajib mengetikkan langsung rute <code>/login</code> di URL browser</strong> (contoh: <code>https://www.freenow-bakery.com/login</code>), lalu masukkan Login ID dan Password kasir yang terdaftar. Sistem akan langsung mengarahkan kasir ke dashboard gerai terkait.
        </div>

        <h2>1. Alur Tambah Cabang Baru (Create)</h2>
        <div class="step-box">
          <ol>
            <li>Klik tombol <strong>"+ Tambah Cabang Baru"</strong> di sudut kanan atas halaman <code>/admin/cabang</code>.</li>
            <li>Sistem akan membuat ID Cabang unik secara otomatis (contoh: <code>branch_1712...</code>).</li>
            <li>Unggah 1 Foto Utama Gerai (Landscape 16:9) dari perangkat lokal.</li>
            <li>Unggah hingga 4 foto suasana gerai pada slot galeri tambahan.</li>
            <li>Lengkapi Nama Cabang, URL Slug publik (<code>/branches/[slug]</code>), Jam Operasional, Alamat, dan tautan Google Maps.</li>
            <li>Atur fasilitas toko (pilih dari rekomendasi atau tambahkan fasilitas kustom).</li>
            <li>Atur akun kasir: <strong>Login ID Kasir</strong> dan <strong>Password Kasir</strong>.</li>
            <li>Klik <strong>"Simpan Perubahan"</strong>.</li>
          </ol>
        </div>

        <h2>2. Aturan Media & Foto Gerai</h2>
        <div class="step-box">
          <ul>
            <li><strong>1 Foto Utama (Wajib):</strong> Tampil sebagai cover kartu gerai dan header halaman detail pelanggan (Rasio 16:9, rekomendasi resolusi 1200x675 px).</li>
            <li><strong>4 Slot Galeri Tambahan (Maks 4 Foto):</strong> Menampilkan suasana counter, display kue, dan area duduk pelanggan. Setiap slot memiliki tombol hapus mandiri <code>✕</code>.</li>
            <li><strong>Foto Keistimewaan Khusus:</strong> Foto pendukung untuk promo atau fitur signature gerai (misal Gelato Corner).</li>
            <li>Semua foto diunggah langsung ke penyimpanan cloud aman tanpa perlu memasukkan URL manual.</li>
          </ul>
        </div>

        <h2>3. Pengaturan Fasilitas (Amenities)</h2>
        <div class="step-box">
          <ul>
            <li><strong>Fasilitas Rekomendasi:</strong> Klik tombol <code>+</code> pada preset seperti <em>AC Dingin, Free Wi-Fi, Parkir Luas, Musholla, Colokan, Outdoor</em> untuk mengaktifkan instan.</li>
            <li><strong>Fasilitas Kustom:</strong> Ketik nama fasilitas baru di kolom teks lalu tekan Enter atau klik "+ Tambah".</li>
            <li><strong>Hapus Fasilitas:</strong> Klik tanda silang <code>✕</code> pada badge fasilitas yang aktif.</li>
          </ul>
        </div>

        <h2>4. Pengaturan Akun Kasir POS & Akses Toko</h2>
        <div class="step-box">
          <ul>
            <li><strong>Login ID Kasir:</strong> Username unik untuk login staf cabang di <code>/login</code> (misal: <code>cabang1</code> atau <code>cabang_pettarani</code>).</li>
            <li><strong>Password Kasir:</strong> Kata sandi operasional kasir (default: <code>cabang123</code>).</li>
            <li><strong>Data Kontak Internal:</strong> Nama Manager, Nomor Telepon Supervisor, dan Jumlah Karyawan toko.</li>
          </ul>
        </div>

        <h2>5. Quick Edit & Hapus Cabang</h2>
        <div class="step-box">
          <ul>
            <li><strong>Quick Edit:</strong> Klik tombol "Quick Edit" atau "Edit Outlet" untuk mengubah nama, jam buka, foto, atau status cabang (<em>Buka Sekarang</em> vs <em>Segera Hadir</em>).</li>
            <li><strong>Hapus Cabang:</strong> Klik ikon tong sampah merah. Konfirmasi dialog browser. Perhatian: Menghapus cabang akan menghapus akun login dan halaman publik gerai secara permanen.</li>
          </ul>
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
              <Building2 size={20} />
            </div>
            <div>
              <h2 className="text-lg sm:text-xl font-800 text-[#362321] flex items-center gap-2">
                Panduan Operasional Cabang & Outlet
                <span className="text-[10px] font-700 uppercase bg-[#C8A36E]/20 text-[#845d28] px-2 py-0.5 rounded-full">
                  Admin & POS Guide
                </span>
              </h2>
              <p className="text-xs text-gray-500 mt-0.5">
                Petunjuk lengkap pengelolaan gerai, media foto, fasilitas, dan akun kasir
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
            Ringkasan & Antarmuka
          </button>
          <button
            onClick={() => setActiveTab("login_access")}
            className={`px-3.5 py-2 rounded-xl text-xs font-700 transition-all shrink-0 flex items-center gap-1.5 ${
              activeTab === "login_access"
                ? "bg-[#A60A0C] text-white shadow-sm"
                : "bg-white text-[#A60A0C] hover:bg-red-50/60 border border-red-200/70 font-800"
            }`}
          >
            <KeyRound size={14} className={activeTab === "login_access" ? "text-white" : "text-red-600"} />
            Akses Login Non-Admin (URL /login)
          </button>
          <button
            onClick={() => setActiveTab("media")}
            className={`px-3.5 py-2 rounded-xl text-xs font-700 transition-all shrink-0 flex items-center gap-1.5 ${
              activeTab === "media"
                ? "bg-[#362321] text-white shadow-sm"
                : "bg-white text-gray-600 hover:bg-amber-50/60 border border-gray-200/70"
            }`}
          >
            <ImageIcon size={14} className={activeTab === "media" ? "text-amber-300" : "text-amber-600"} />
            Foto & Galeri Gerai
          </button>
          <button
            onClick={() => setActiveTab("store_info")}
            className={`px-3.5 py-2 rounded-xl text-xs font-700 transition-all shrink-0 flex items-center gap-1.5 ${
              activeTab === "store_info"
                ? "bg-[#362321] text-white shadow-sm"
                : "bg-white text-gray-600 hover:bg-amber-50/60 border border-gray-200/70"
            }`}
          >
            <MapPin size={14} className={activeTab === "store_info" ? "text-amber-300" : "text-amber-600"} />
            Info Toko & Fasilitas
          </button>
          <button
            onClick={() => setActiveTab("pos_security")}
            className={`px-3.5 py-2 rounded-xl text-xs font-700 transition-all shrink-0 flex items-center gap-1.5 ${
              activeTab === "pos_security"
                ? "bg-[#362321] text-white shadow-sm"
                : "bg-white text-gray-600 hover:bg-amber-50/60 border border-gray-200/70"
            }`}
          >
            <ShieldAlert size={14} className={activeTab === "pos_security" ? "text-amber-300" : "text-amber-600"} />
            Akun POS & Hapus Gerai
          </button>
        </div>

        {/* Tab Content Body */}
        <div className="p-4 sm:p-6 overflow-y-auto flex-1 space-y-6 text-[#362321]">
          {/* TAB 1: OVERVIEW */}
          {activeTab === "overview" && (
            <div className="space-y-5 animate-in fade-in duration-150">
              <div className="bg-amber-50/50 p-4 rounded-2xl border border-amber-200/60 flex items-start gap-3">
                <Sparkles className="text-amber-700 shrink-0 mt-0.5" size={20} />
                <div className="text-xs text-amber-900 leading-relaxed">
                  <strong>Pusat Pengendalian Multi-Outlet:</strong> Halaman <code>/admin/cabang</code> memungkinkan manajemen terpusat untuk profil gerai fisik, galeri foto suasana, nomor kontak WhatsApp, peta lokasi Google Maps, fasilitas, hingga akun kasir POS per cabang.
                </div>
              </div>

              <div>
                <h3 className="font-800 text-sm mb-3 text-[#362321] uppercase tracking-wider flex items-center gap-2">
                  <Building2 size={16} className="text-[#C8A36E]" />
                  Anatomi Kartu Gerai di Halaman /admin/cabang
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="p-4 bg-stone-50 rounded-2xl border border-stone-200/80 space-y-2">
                    <span className="text-xs font-700 text-[#362321] block">Foto Utama & Status Toko</span>
                    <p className="text-xs text-gray-600 leading-relaxed">
                      Bagian atas kartu menampilkan foto lanskap 16:9, label status (<strong>🟢 Buka Sekarang</strong> atau <strong>⏳ Segera Hadir</strong>), serta titik warna aksen identitas cabang.
                    </p>
                  </div>
                  <div className="p-4 bg-stone-50 rounded-2xl border border-stone-200/80 space-y-2">
                    <span className="text-xs font-700 text-[#362321] block">Keistimewaan Khusus (Something Special)</span>
                    <p className="text-xs text-gray-600 leading-relaxed">
                      Menampilkan badge dan judul keunikan cabang (seperti <em>Gelato Bar 12 Topping</em> atau <em>Area Co-Working</em>) yang membedakan cabang ini dari gerai lain.
                    </p>
                  </div>
                  <div className="p-4 bg-stone-50 rounded-2xl border border-stone-200/80 space-y-2">
                    <span className="text-xs font-700 text-[#362321] block">Aksi Cepat & Navigasi</span>
                    <p className="text-xs text-gray-600 leading-relaxed">
                      Terdapat tombol <strong>Dashboard & Pengaturan</strong> (membuka <code>/admin/cabang/[slug]</code>), tombol <strong>Quick Edit</strong> untuk modal form, dan tombol <strong>Web</strong> untuk pratinjau halaman pelanggan.
                    </p>
                  </div>
                  <div className="p-4 bg-stone-50 rounded-2xl border border-stone-200/80 space-y-2">
                    <span className="text-xs font-700 text-[#362321] block">Status Jumlah Galeri</span>
                    <p className="text-xs text-gray-600 leading-relaxed">
                      Indikator kecil menunjukkan berapa banyak foto tambahan gerai yang telah diunggah dari kuota maksimal 4 slot foto galeri.
                    </p>
                  </div>
                </div>
              </div>

              <div className="p-4 bg-white rounded-2xl border border-gray-200 space-y-3">
                <h4 className="font-700 text-xs text-[#362321] flex items-center gap-2">
                  <CheckCircle2 size={16} className="text-emerald-600" />
                  Alur Standar Menambahkan Cabang Baru:
                </h4>
                <ol className="text-xs text-gray-600 space-y-2 list-decimal list-inside leading-relaxed">
                  <li>Klik tombol merah <strong>"+ Tambah Cabang Baru"</strong> di sudut kanan atas.</li>
                  <li>Upload 1 Foto Utama Toko (Landscape 16:9).</li>
                  <li>Upload 1 sampai 4 foto suasana toko pada slot galeri tambahan.</li>
                  <li>Isi Nama Cabang, URL Slug (misal <code>hertasning</code>), Alamat Lengkap, Jam Buka, dan Link Google Maps.</li>
                  <li>Tentukan fasilitas yang tersedia (pilih dari rekomendasi atau tambah fasilitas kustom).</li>
                  <li>Setel <strong>Login ID Kasir</strong> dan <strong>Password Kasir</strong> untuk akses staf di POS.</li>
                  <li>Klik <strong>"Simpan Perubahan"</strong> dan tunggu notifikasi sukses.</li>
                </ol>
              </div>
            </div>
          )}

          {/* TAB 2: NON-ADMIN LOGIN ACCESS */}
          {activeTab === "login_access" && (
            <div className="space-y-5 animate-in fade-in duration-150">
              <div className="bg-red-50 p-4 rounded-2xl border-2 border-red-200 flex items-start gap-3">
                <KeyRound className="text-[#A60A0C] shrink-0 mt-0.5" size={24} />
                <div className="text-xs text-red-950 leading-relaxed space-y-1.5">
                  <strong className="text-sm font-800 text-[#A60A0C] block">
                    PENTING: Aturan Akses Staf Non-Admin (Kasir & Supervisor Toko)
                  </strong>
                  <p>
                    Website toko FreeNow Bakery & Ice Cream <strong>tidak menyediakan tombol login publik</strong> di header atau footer pelanggan. Hal ini dirancang untuk menjaga estetika etalase pembeli dan keamanan akses internal gerai.
                  </p>
                </div>
              </div>

              <div className="bg-stone-50 p-5 rounded-2xl border border-stone-200/80 space-y-4">
                <h4 className="font-800 text-sm text-[#362321] flex items-center gap-2">
                  <ExternalLink size={16} className="text-[#C8A36E]" />
                  Cara Staf Cabang Membuka Halaman Login:
                </h4>

                <div className="p-3 bg-white rounded-xl border border-gray-200 font-mono text-xs text-[#A60A0C] flex items-center gap-2">
                  <Globe size={16} className="text-gray-400 shrink-0" />
                  <span>Ketik pada bilah URL browser: <strong>https://www.freenow-bakery.com/login</strong></span>
                </div>

                <ol className="text-xs text-gray-700 space-y-3 list-decimal list-inside leading-relaxed">
                  <li>
                    <strong>Buka Browser:</strong> Buka Google Chrome, Safari, atau Microsoft Edge pada komputer kasir / tablet cabang.
                  </li>
                  <li>
                    <strong>Ketik Rute URL:</strong> Pada bilah alamat URL paling atas, ketik langsung <code>/login</code> setelah domain toko (contoh: <code>https://www.freenow-bakery.com/login</code> atau <code>localhost:3000/login</code>) lalu tekan <strong>Enter</strong>.
                  </li>
                  <li>
                    <strong>Masukkan Akun Login Kasir:</strong>
                    <ul className="list-disc list-inside pl-4 mt-1 text-gray-600 space-y-1">
                      <li><strong>Username / ID:</strong> Masukkan <em>Login ID Kasir</em> yang telah dibuat oleh admin (contoh: <code>cabang1</code> atau <code>cabang_pettarani</code>).</li>
                      <li><strong>Password:</strong> Masukkan <em>Password Kasir</em> yang bersangkutan (default awal: <code>cabang123</code>).</li>
                    </ul>
                  </li>
                  <li>
                    <strong>Otomatis Diarahkan ke Dashboard Cabang:</strong> Sistem secara otomatis mendeteksi bahwa akun tersebut adalah akun cabang, lalu langsung mengarahkan kasir ke halaman <strong>Dashboard POS Cabang</strong> (<code>/[branchId]</code>).
                  </li>
                </ol>
              </div>

              <div className="p-4 bg-amber-50/60 rounded-2xl border border-amber-200 text-xs text-amber-900 leading-relaxed">
                <strong>Catatan Keamanan:</strong> Staf kasir tidak dapat mengakses menu pusat <code>/admin</code> (seperti kelola produk global, harga kemasan, atau akun admin lain). Akses mereka dibatasi secara aman hanya pada POS pesanan, shift, dan laporan pendapatan cabang mereka sendiri.
              </div>
            </div>
          )}

          {/* TAB 3: MEDIA & GALLERY */}
          {activeTab === "media" && (
            <div className="space-y-5 animate-in fade-in duration-150">
              <div className="bg-stone-50 p-4 rounded-2xl border border-stone-200 text-xs text-stone-700 leading-relaxed">
                Sistem FreeNow Bakery & Ice Cream dilengkapi upload gambar langsung ke penyimpanan cloud berkecepatan tinggi. Anda tidak perlu memasukkan link URL gambar eksternal secara manual.
              </div>

              {/* Foto Utama 16:9 */}
              <div className="p-4 bg-white rounded-2xl border border-gray-200 space-y-3">
                <div className="flex items-center gap-2">
                  <span className="w-6 h-6 rounded-full bg-[#A60A0C] text-white flex items-center justify-center text-xs font-800">
                    1
                  </span>
                  <h4 className="font-800 text-xs text-[#362321] uppercase tracking-wider">
                    Foto Utama Toko (Landscape 16:9) — Wajib 1 Foto
                  </h4>
                </div>
                <p className="text-xs text-gray-600 leading-relaxed">
                  Foto ini menjadi foto muka tampak depan toko (*storefront*) yang muncul di kartu katalog cabang serta di header halaman publik <code>/branches/[slug]</code>.
                </p>
                <ul className="text-xs text-gray-600 space-y-1.5 list-disc list-inside pl-2">
                  <li>Format file yang didukung: <strong>JPG, PNG, WebP</strong>.</li>
                  <li>Rekomendasi ukuran: <strong>1200 x 675 piksel</strong> (rasio lanskap 16:9).</li>
                  <li>Klik tombol silang merah <code>✕</code> pada sudut kanan atas pratinjau jika ingin menghapus dan mengganti dengan foto baru.</li>
                </ul>
              </div>

              {/* 4 Foto Galeri Tambahan */}
              <div className="p-4 bg-white rounded-2xl border border-gray-200 space-y-3">
                <div className="flex items-center gap-2">
                  <span className="w-6 h-6 rounded-full bg-[#C8A36E] text-white flex items-center justify-center text-xs font-800">
                    4
                  </span>
                  <h4 className="font-800 text-xs text-[#362321] uppercase tracking-wider">
                    Galeri Suasana Toko Tambahan — Maksimal 4 Foto
                  </h4>
                </div>
                <p className="text-xs text-gray-600 leading-relaxed">
                  Menampilkan suasana interior gerai, etalase kue, tempat duduk pelanggan, atau bar gelato di seksi galeri halaman publik cabang.
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs text-gray-600">
                  <div className="p-3 bg-stone-50 rounded-xl border border-stone-200">
                    <strong>Slot Independen:</strong> Disediakan 4 slot kartu upload mandiri (Slot 1 sampai Slot 4).
                  </div>
                  <div className="p-3 bg-stone-50 rounded-xl border border-stone-200">
                    <strong>Tombol Hapus Mandiri:</strong> Tiap slot memiliki tombol <code>✕</code> sendiri, sehingga Anda dapat menghapus salah satu foto saja tanpa mengganggu foto lainnya.
                  </div>
                </div>
              </div>

              {/* Foto Keistimewaan Khusus */}
              <div className="p-4 bg-amber-50/60 rounded-2xl border border-amber-200 space-y-2">
                <h4 className="font-800 text-xs text-amber-900 flex items-center gap-2">
                  <Sparkles size={16} className="text-amber-600" />
                  Foto Keistimewaan Khusus (Something Special)
                </h4>
                <p className="text-xs text-amber-950 leading-relaxed">
                  Foto pendukung yang menyoroti produk khas atau sudut paling estetik di cabang tersebut (misal: mesin gelato Italia autentik atau open kitchen bakery).
                </p>
              </div>
            </div>
          )}

          {/* TAB 4: STORE INFO & AMENITIES */}
          {activeTab === "store_info" && (
            <div className="space-y-5 animate-in fade-in duration-150">
              <div>
                <h3 className="font-800 text-xs mb-3 text-[#362321] uppercase tracking-wider flex items-center gap-2">
                  <MapPin size={16} className="text-[#C8A36E]" />
                  Parameter Informasi Toko
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
                  <div className="p-3 bg-stone-50 rounded-xl border border-stone-200">
                    <strong className="text-[#362321] block">Nama Cabang & Slug Publik</strong>
                    <span className="text-gray-600">
                      Nama resmi gerai (contoh: <em>FreeNow Pettarani</em>) dan slug URL ramah SEO (contoh: <code>pettarani</code> menghasilkan <code>/branches/pettarani</code>).
                    </span>
                  </div>
                  <div className="p-3 bg-stone-50 rounded-xl border border-stone-200">
                    <strong className="text-[#362321] block">Status Outlet</strong>
                    <span className="text-gray-600">
                      Pilihan antara <strong>🟢 Buka Sekarang (ACTIVE)</strong> untuk toko siap melayani atau <strong>⏳ Segera Hadir (COMING_SOON)</strong> untuk persiapan launching.
                    </span>
                  </div>
                  <div className="p-3 bg-stone-50 rounded-xl border border-stone-200">
                    <strong className="text-[#362321] block">Jam Operasional & WhatsApp</strong>
                    <span className="text-gray-600">
                      Format jam (contoh: <em>07:00 - 23:00 WITA</em>) dan nomor WA kasir tanpa simbol (contoh: <code>628553215888</code>) untuk tombol chat langsung pelanggan.
                    </span>
                  </div>
                  <div className="p-3 bg-stone-50 rounded-xl border border-stone-200">
                    <strong className="text-[#362321] block">Google Maps & Warna Aksen</strong>
                    <span className="text-gray-600">
                      Tautan Google Maps untuk tombol petunjuk arah serta pemilih warna brand (<em>color picker</em>) untuk aksen visual toko.
                    </span>
                  </div>
                </div>
              </div>

              <div>
                <h3 className="font-800 text-xs mb-3 text-[#362321] uppercase tracking-wider flex items-center gap-2">
                  <Clock size={16} className="text-[#C8A36E]" />
                  Kelola Fasilitas (Amenities)
                </h3>
                <div className="space-y-3 text-xs text-gray-600">
                  <div className="p-3 bg-white rounded-xl border border-gray-200">
                    <strong className="text-[#362321] block mb-1">1. Rekomendasi Cepat (Preset):</strong>
                    Klik tombol bertanda <code>+</code> pada daftar rekomendasi fasilitas (seperti <em>Dine-In, AC Dingin, Free Wi-Fi, Parkir Luas, Musholla, Colokan, Gelato Bar</em>) untuk mengaktifkannya secara instan.
                  </div>
                  <div className="p-3 bg-white rounded-xl border border-gray-200">
                    <strong className="text-[#362321] block mb-1">2. Fasilitas Kustom Baru:</strong>
                    Ketik nama fasilitas baru di kolom teks (contoh: <em>Rooftop Area</em> atau <em>Playground Anak</em>) lalu tekan <strong>Enter</strong> atau klik tombol <strong>+ Tambah</strong>.
                  </div>
                  <div className="p-3 bg-white rounded-xl border border-gray-200">
                    <strong className="text-[#362321] block mb-1">3. Menghapus Fasilitas:</strong>
                    Pada badge fasilitas aktif (warna cokelat emas), klik tombol silang <code>✕</code> untuk menghapusnya.
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* TAB 5: POS SECURITY & CRUD DELETION */}
          {activeTab === "pos_security" && (
            <div className="space-y-5 animate-in fade-in duration-150">
              <div className="p-4 bg-stone-50 rounded-2xl border border-stone-200 space-y-3">
                <h4 className="font-800 text-xs text-[#362321] uppercase tracking-wider flex items-center gap-2">
                  <KeyRound size={16} className="text-[#A60A0C]" />
                  Pengaturan Akun Kasir POS Cabang
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                  <div className="p-3 bg-white rounded-xl border border-gray-200">
                    <strong className="text-[#362321] block">Login ID Kasir</strong>
                    <span className="text-gray-600">Digunakan kasir untuk masuk di halaman <code>/login</code> (misal: <code>cabang1</code> atau <code>cabang_pettarani</code>).</span>
                  </div>
                  <div className="p-3 bg-white rounded-xl border border-gray-200">
                    <strong className="text-[#362321] block">Password Kasir</strong>
                    <span className="text-gray-600">Kata sandi rahasia akun kasir. Wajib dijaga kerahasiaannya oleh tim cabang.</span>
                  </div>
                  <div className="p-3 bg-white rounded-xl border border-gray-200">
                    <strong className="text-[#362321] block">Nama Supervisor / Manager</strong>
                    <span className="text-gray-600">Nama penanggung jawab operasional harian gerai.</span>
                  </div>
                  <div className="p-3 bg-white rounded-xl border border-gray-200">
                    <strong className="text-[#362321] block">No. Telepon & Kuota Karyawan</strong>
                    <span className="text-gray-600">Kontak darurat supervisor toko dan jumlah staf yang bertugas.</span>
                  </div>
                </div>
              </div>

              <div className="p-4 bg-red-50 rounded-2xl border-2 border-red-200 space-y-3">
                <h4 className="font-800 text-xs text-red-900 uppercase tracking-wider flex items-center gap-2">
                  <AlertTriangle size={16} className="text-red-600" />
                  SOP & Keamanan Penghapusan Cabang (Delete Branch)
                </h4>
                <p className="text-xs text-red-950 leading-relaxed">
                  Menghapus cabang bersifat permanen dan akan menghapus seluruh data toko, akun login kasir, serta tampilan cabang di website secara menyeluruh.
                </p>
                <ol className="text-xs text-red-900 space-y-1.5 list-decimal list-inside pl-2">
                  <li>Pastikan tidak ada pesanan aktif atau shift kasir yang sedang berlangsung di cabang tersebut.</li>
                  <li>Klik tombol ikon <strong>Tong Sampah Merah</strong> pada kartu cabang yang bersangkutan.</li>
                  <li>Konfirmasi dialog persetujuan browser: <em>"Apakah Anda yakin ingin menghapus cabang [Nama]?"</em>.</li>
                  <li>Setelah dikonfirmasi, data cabang akan dihapus dan kartu akan langsung hilang dari layar.</li>
                </ol>
              </div>
            </div>
          )}
        </div>

        {/* Modal Footer */}
        <div className="p-4 bg-gray-50 border-t border-gray-100 flex items-center justify-between text-xs text-gray-500 shrink-0">
          <span className="font-500">FreeNow Bakery & Ice Cream — SOP Operasional Multi-Outlet</span>
          <button
            onClick={onClose}
            className="px-4 py-2 bg-[#362321] hover:bg-black text-white font-600 rounded-xl transition-colors shadow-xs"
          >
            Tutup Panduan
          </button>
        </div>
      </div>
    </div>
  );
}
