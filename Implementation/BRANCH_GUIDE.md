# Panduan Penggunaan Halaman Kelola Cabang & Outlet (/admin/cabang)
## FreeNow Bakery & Ice Cream — Admin & Staff Operation Manual

Dokumen ini merupakan panduan operasional resmi untuk mengelola cabang/outlet toko, media foto gerai, informasi operasional, fasilitas gerai, kredensial kasir POS, serta tata cara akses login non-admin pada sistem **FreeNow Bakery & Ice Cream**.

---

## Daftar Isi
1. [Ringkasan Antarmuka (Interface Overview)](#1-ringkasan-antarmuka-interface-overview)
2. [Aturan Akses Login Staf Non-Admin (Kasir / Supervisor)](#2-aturan-akses-login-staf-non-admin-kasir--supervisor)
3. [Alur Tambah Cabang Baru (Create Branch)](#3-alur-tambah-cabang-baru-create-branch)
4. [Manajemen Media & Foto Outlet (1 Utama + 4 Galeri + 1 Highlight)](#4-manajemen-media--foto-outlet-1-utama--4-galeri--1-highlight)
   - [A. Foto Utama Gerai (Landscape 16:9)](#a-foto-utama-gerai-landscape-169)
   - [B. Galeri Foto Suasana Tambahan (Maksimal 4 Foto)](#b-galeri-foto-suasana-tambahan-maksimal-4-foto)
   - [C. Foto Keistimewaan Khusus (Something Special)](#c-foto-keistimewaan-khusus-something-special)
5. [Pengaturan Informasi Dasar & Operasional Toko](#5-pengaturan-informasi-dasar--operasional-toko)
6. [Manajemen Fitur Keistimewaan Khusus (Something Special)](#6-manajemen-fitur-keistimewaan-khusus-something-special)
7. [Manajemen Fasilitas & Keunggulan Outlet](#7-manajemen-fasilitas--keunggulan-outlet)
   - [A. Memilih Rekomendasi Cepat (Preset Amenities)](#a-memilih-rekomendasi-cepat-preset-amenities)
   - [B. Menambahkan Fasilitas Kustom Baru](#b-menambahkan-fasilitas-kustom-baru)
   - [C. Menghapus Fasilitas Aktif](#c-menghapus-fasilitas-aktif)
8. [Pengaturan Akun Kasir POS & Akses Toko](#8-pengaturan-akun-kasir-pos--akses-toko)
9. [Alur Edit Data Cabang (Update / Quick Edit)](#9-alur-edit-data-cabang-update--quick-edit)
10. [Alur Hapus Cabang (Delete Branch & Keamanan Data)](#10-alur-hapus-cabang-delete-branch--keamanan-data)
11. [Navigasi Dashboard Cabang & Halaman Publik](#11-navigasi-dashboard-cabang--halaman-publik)
12. [Panduan Ekspor Dokumen ke Format PDF](#12-panduan-ekspor-dokumen-ke-format-pdf)

---

## 1. Ringkasan Antarmuka (Interface Overview)

Halaman `/admin/cabang` dirancang khusus untuk memusatkan seluruh konfigurasi gerai fisik FreeNow Bakery & Ice Cream.

```
+-----------------------------------------------------------------------------------+
| [🏢 Kelola Cabang & Outlet]                  [📖 Panduan Cabang] [+ Tambah Cabang] |
| Upload foto utama toko, galeri suasana, atur jam buka, fasilitas, & akun kasir.    |
+-----------------------------------------------------------------------------------+
| +-----------------------------------+   +-----------------------------------+     |
| | [Foto Toko 16:9]   [🟢 Buka Sekarang] |   | [Foto Toko 16:9]   [⏳ Segera Hadir] |     |
| |                                   |   |                                   |     |
| | FreeNow Pettarani                 |   | FreeNow Hertasning                |     |
| | Makassar                          |   | Makassar                          |     |
| | ✨ Gelato Bar & Live Baking        |   | 📍 Jl. Hertasning No. 88          |     |
| | 📍 Jl. A. P. Pettarani No. 12     |   | 🕒 08:00 - 22:00 WITA             |     |
| | 🕒 07:00 - 23:00 WITA             |   | 📷 2 / 4 Foto Galeri              |     |
| | 📷 4 / 4 Foto Galeri              |   |                                   |     |
| |-----------------------------------|   |-----------------------------------|     |
| | [Dashboard] [Quick Edit] [Web] [🗑]|   | [Dashboard] [Quick Edit] [Web] [🗑]|     |
| +-----------------------------------+   +-----------------------------------+     |
+-----------------------------------------------------------------------------------+
```

### Komponen Utama Antarmuka:
| Komponen | Fungsi & Keterangan |
| :--- | :--- |
| **Top Action Bar** | Memuat tombol `📖 Panduan Cabang` (membuka SOP panduan interaktif) dan tombol `+ Tambah Cabang Baru`. |
| **Kartu Gerai (Storefront Card)** | Menampilkan foto utama (rasio 16:9), badge status operasional (*🟢 Buka Sekarang* / *⏳ Segera Hadir*), indikator warna brand, alamat, jam operasional, dan jumlah foto galeri. |
| **Badge Keistimewaan Khusus** | Menyorot fitur unggulan cabang (*Something Special*) dengan aksen warna amber/emas. |
| **Tombol [Dashboard & Pengaturan]** | Membuka panel detail internal operasional cabang di rute `/admin/cabang/[slug]`. |
| **Tombol [Quick Edit]** | Membuka modal formulir lengkap untuk memperbarui foto, fasilitas, info toko, dan akun kasir. |
| **Tombol [Web]** | Tautan langsung untuk meninjau tampilan publik gerai di `/branches/[slug]`. |
| **Tombol [Hapus (Ikon Tong Sampah)]** | Menghapus data cabang dengan konfirmasi keamanan browser. |

---

## 2. Aturan Akses Login Staf Non-Admin (Kasir / Supervisor)

> [!IMPORTANT]
> **SOP Akses Staf Non-Admin:**
> Pada website publik/etalase pelanggan, sistem **secara sengaja tidak menampilkan tombol atau link login kasir** guna menjaga tampilan antarmuka pelanggan tetap bersih, elegan, dan aman.
>
> Bagi staf kasir, supervisor, atau tim operasional cabang yang **bukan Administrator Utama**:
> 1. Buka browser (Google Chrome, Safari, atau Edge) di perangkat kasir/tablet toko.
> 2. Pada bilah alamat (URL bar) browser, ketikkan langsung rute:  
>    👉 `https://www.freenow-bakery.com/login` (atau `http://localhost:3000/login` saat pengujian lokal).
> 3. Tekan **Enter** untuk menuju formulir login.
> 4. Masukkan **Login ID Kasir** dan **Password Kasir** sesuai akun cabang yang bersangkutan.
> 5. Klik tombol **Masuk**.
> 6. Sistem secara otomatis mendeteksi akun cabang dan mengarahkan pengguna ke **Dashboard POS Kasir Cabang** (`/[branchId]`), bukan ke halaman panel pusat `/admin`.

---

## 3. Alur Tambah Cabang Baru (Create Branch)

Untuk mendaftarkan cabang/outlet baru ke dalam sistem:

1. Masuk ke panel admin di `/admin/cabang`.
2. Klik tombol merah **"+ Tambah Cabang Baru"** di sudut kanan atas.
3. Modal formulir penambahan cabang akan terbuka dengan nilai default:
   - ID Cabang dibuat otomatis (berformat `branch_[timestamp]`).
   - Jam operasional standar: `07:00 - 23:00 WITA`.
   - Fasilitas awal default: *Dine-In Nyaman*, *AC Dingin*, *Free Wi-Fi*.
   - Akun kasir awal default: Login ID `cabang_[urutan]`, Password `cabang123`.
4. Isi seluruh bagian formulir (Foto Utama, Galeri, Info Toko, Fasilitas, dan Akun Kasir).
5. Klik tombol **"Simpan Perubahan"** di bagian bawah formulir.
6. Tunggu hingga proses upload media selesai dan muncul notifikasi hijau: *"Cabang baru berhasil ditambahkan!"*.

---

## 4. Manajemen Media & Foto Outlet (1 Utama + 4 Galeri + 1 Highlight)

Sistem menggunakan penyimpanan cloud berkinerja tinggi untuk memproses seluruh gambar cabang secara instan tanpa perlu memasukkan URL eksternal secara manual.

### A. Foto Utama Gerai (Landscape 16:9)
- **Fungsi:** Menjadi foto sampul utama (*hero image*) pada kartu cabang di panel admin dan header halaman detail publik `/branches/[slug]`.
- **Ketentuan:** Wajib 1 foto, format JPG/PNG/WebP, rasio ideal 16:9 (rekomendasi resolusi: `1200 x 675 px`).
- **Cara Upload:**
  1. Klik area kotak putus-putus bertuliskan **"Pilih Foto Utama dari Perangkat"**.
  2. Pilih file foto dari laptop/smartphone Anda.
  3. Pratinjau (*preview*) foto akan langsung muncul.
  4. Jika ingin mengganti foto, klik tombol silang merah `✕` di sudut kanan atas pratinjau untuk menghapus, lalu pilih foto baru.

### B. Galeri Foto Suasana Tambahan (Maksimal 4 Foto)
- **Fungsi:** Menampilkan foto-foto sudut toko (area kasir, etalase kue, tempat duduk outdoor/indoor, display gelato) pada grid galeri foto di halaman publik cabang.
- **Ketentuan:** Disediakan **4 slot mandiri** (Slot 1, Slot 2, Slot 3, Slot 4).
- **Cara Upload & Hapus:**
  1. Pada masing-masing slot foto (1 sampai 4), klik kotak bergaris putus-putus `+ Upload`.
  2. Pilih foto dari perangkat.
  3. Setiap slot memiliki tombol silang merah `✕` tersendiri. Anda dapat menghapus salah satu foto saja tanpa memengaruhi 3 slot lainnya.

### C. Foto Keistimewaan Khusus (Something Special)
- **Fungsi:** Foto pendukung untuk promosi spesial atau keunikan cabang (misalnya foto mesin gelato autentik atau area baking langsung).
- **Cara Upload:** Pada seksi *Keistimewaan Khusus*, klik **"Pilih Foto Keistimewaan dari Perangkat"** atau klik tombol silang `✕` jika ingin menghapus foto yang terpasang.

---

## 5. Pengaturan Informasi Dasar & Operasional Toko

Pada bagian informasi toko, lengkapi atribut operasional berikut:

| Field Formulir | Wajib/Opsional | Penjelasan & Format |
| :--- | :---: | :--- |
| **Nama Cabang / Outlet** | **Wajib** | Nama resmi gerai (contoh: `FreeNow Pettarani`, `FreeNow Hertasning`). |
| **URL Slug Publik** | Opsional | Alamat URL ramah SEO untuk halaman web (contoh: isi `pettarani` untuk menghasilkan link `/branches/pettarani`). |
| **Status Outlet** | **Wajib** | Pilih antara `🟢 Buka Sekarang (ACTIVE)` atau `⏳ Segera Hadir (COMING_SOON)`. |
| **Kota / Wilayah** | Opsional | Kota domisili toko (contoh: `Makassar`, `Gowa`). |
| **Jam Operasional** | Opsional | Waktu operasional harian (contoh: `07:00 - 23:00 WITA`). |
| **Alamat Lengkap** | Opsional | Alamat lengkap jalan, nomor toko, dan patokan lokasi. |
| **Link Google Maps** | Opsional | Tautan Google Maps lengkap (`https://maps.google.com/?q=...`) untuk tombol petunjuk arah pembeli. |
| **Nomor WhatsApp Cabang** | Opsional | Nomor kontak CS/kasir cabang (gunakan format tanpa simbol, contoh: `628553215888`). |
| **Warna Aksen Brand** | Opsional | Warna identitas gerai (dapat dipilih via *Color Picker* atau kode hex, default: `#C8A36E`). |
| **Deskripsi Singkat** | Opsional | Ringkasan narasi suasana atau produk andalan gerai (1–3 kalimat). |

---

## 6. Manajemen Fitur Keistimewaan Khusus (Something Special)

Fitur ini memberikan daya tarik pembeda antara satu cabang dengan cabang lainnya:

```
+-----------------------------------------------------------------------------------+
| ✨ Keistimewaan Khusus Cabang Ini (Something Special)                             |
| Judul: [ Gelato Bar & Live Pastry Baking   ]  Badge: [ Signature Outlet          ] |
| Deskripsi: Nikmati sajian gelato 12 rasa dan tonton proses pemanggangan roti live! |
| Foto: [ [Preview Foto] (X) Hapus ]                                                |
+-----------------------------------------------------------------------------------+
```

- **Judul Keistimewaan:** Contoh: `Gelato Corner & 12 Topping Pilihan` atau `Lantai 2 Co-Working Space`.
- **Badge / Label:** Teks badge kecil menarik, misal: `Favorit Mahasiswa`, `Signature`, atau `Promo Spesial`.
- **Deskripsi:** Ulasan singkat mengenai fasilitas atau promo tersebut.
- **Foto:** Foto visual pendukung keistimewaan gerai.

---

## 7. Manajemen Fasilitas & Keunggulan Outlet

Bagian fasilitas membantu pelanggan mengetahui sarana fisik apa saja yang tersedia di gerai:

### A. Memilih Rekomendasi Cepat (Preset Amenities)
Sistem menyediakan rekomendasi fasilitas siap pakai:
- *Dine-In Nyaman*, *AC Dingin*, *Free Wi-Fi*, *Parkir Luas*, *Area Outdoor*, *Musholla*, *Power Plug / Colokan*, *Drive-Thru / Takeaway*, *Live Bakery Display*, *Gelato Bar*, *Area Belajar / Co-Working*, *Area Semi-Outdoor*.
- **Cara Memilih:** Klik tombol abu-abu berikon `+` pada daftar rekomendasi; fasilitas akan langsung berpindah menjadi aktif (berwarna cokelat emas `#C8A36E`).

### B. Menambahkan Fasilitas Kustom Baru
Jika cabang Anda memiliki fasilitas yang belum ada di daftar rekomendasi:
1. Ketik nama fasilitas pada kolom *"Ketik fasilitas baru..."* (contoh: `Playground Anak` atau `Rooftop Sunset`).
2. Tekan tombol **Enter** pada keyboard atau klik tombol **+ Tambah**.
3. Fasilitas kustom langsung ditambahkan ke daftar fasilitas aktif gerai.

### C. Menghapus Fasilitas Aktif
Pada daftar fasilitas aktif (badge cokelat emas):
- Klik ikon silang `✕` di samping nama fasilitas untuk menghapusnya dari daftar.

---

## 8. Pengaturan Akun Kasir POS & Akses Toko

Pada bagian bawah formulir (panel berlatar abu-abu), atur akun login kasir cabang:

```
+-----------------------------------------------------------------------------------+
| 🛡️ Pengaturan Kasir POS & Akun Cabang                                             |
| Login ID Kasir: [ cabang_pettarani  ]  Password Kasir: [ kasir123                ] |
| Nama Manager:   [ Ahmad Fadlan      ]  No. Telp Mgr:   [ 08123456789             ] |
| Jumlah Karyawan:[ 6                 ]                                             |
+-----------------------------------------------------------------------------------+
```

- **Login ID Kasir:** Username yang digunakan staf untuk login di `/login` (contoh: `cabang1` atau `cabang_pettarani`).
- **Password Kasir:** Kata sandi rahasia akun kasir cabang.
- **Nama Manager & Kontak:** Identitas penanggung jawab operasional harian cabang.
- **Jumlah Karyawan:** Total kuota staf yang bekerja di cabang bersangkutan.

> [!WARNING]
> Berikan Login ID dan Password Kasir ini hanya kepada penanggung jawab gerai atau kasir resmi cabang. Hindari membagikan akun login Admin Utama kepada staf kasir.

---

## 9. Alur Edit Data Cabang (Update / Quick Edit)

1. Temukan kartu cabang yang ingin diperbarui di halaman `/admin/cabang`.
2. Klik tombol **"Edit Outlet"** di kanan atas kartu atau **"Quick Edit"** di bagian footer kartu.
3. Modal formulir akan terbuka dengan data cabang yang sudah terisi.
4. Lakukan perubahan data yang diinginkan:
   - Jika tidak mengunggah foto baru, foto lama tetap dipertahankan.
   - Anda dapat mengubah jam buka, status ketersediaan, maupun menambah fasilitas.
5. Klik **"Simpan Perubahan"**. Sistem akan menyimpan perubahan dan memperbarui tampilan kartu secara instan.

---

## 10. Alur Hapus Cabang (Delete Branch & Keamanan Data)

> [!CAUTION]
> **Peringatan Penting:**
> Menghapus cabang bersifat permanen dan akan menghapus seluruh data toko, akun login kasir, serta tampilan cabang di website secara menyeluruh. Pastikan tidak ada transaksi aktif yang sedang berjalan pada cabang yang akan dihapus.

### Langkah Menghapus Cabang:
1. Klik tombol merah **Ikon Tong Sampah (Trash)** di pojok kanan bawah kartu cabang.
2. Dialog konfirmasi browser akan muncul:
   > *"Apakah Anda yakin ingin menghapus cabang [Nama Cabang]?"*
3. Klik **OK / Ya**.
4. Sistem akan menghapus data cabang via endpoint API `/api/settings/branches/[id]`.
5. Notifikasi sukses akan muncul: *"Cabang [Nama Cabang] berhasil dihapus."*.

---

## 11. Navigasi Dashboard Cabang & Halaman Publik

Pada bagian bawah masing-masing kartu cabang di `/admin/cabang`, tersedia tombol aksi cepat:

1. **Dashboard & Pengaturan (`/admin/cabang/[slug]`):**
   - Mengarahkan admin ke ringkasan mendalam khusus cabang tersebut (laporan kasir POS, shift kasir, dan performa gerai).
2. **Web Publik (`/branches/[slug]`):**
   - Membuka halaman etalase toko yang dilihat oleh pelanggan secara langsung di tab baru. Gunakan tautan ini untuk memverifikasi kesesuaian foto, tata letak fasilitas, dan nomor WhatsApp toko.

---

## 12. Panduan Ekspor Dokumen ke Format PDF

Dokumen panduan ini (`BRANCH_GUIDE.md`) dapat dikonversi menjadi dokumen cetak atau file PDF resmi:

### Metode 1: Menggunakan Tombol Cetak di Aplikasi (Paling Praktis)
1. Buka halaman `/admin/cabang`.
2. Klik tombol **`📖 Panduan Cabang`** di bagian atas.
3. Pada modal panduan yang terbuka, klik tombol **"Cetak / Simpan PDF"** di pojok kanan atas.
4. Kotak dialog printer browser akan otomatis terbuka dalam format A4 yang rapi dan terformat.
5. Pilih tujuan cetak **"Save as PDF"** / **"Simpan sebagai PDF"**, lalu klik **Save**.

### Metode 2: Menggunakan Ekstensi Markdown PDF di Editor
1. Pasang ekstensi **Markdown PDF** (`yzane.markdown-pdf`) pada editor Anda.
2. Buka file [BRANCH_GUIDE.md](file:///e:/GitHub%20%28sultan.isaac26@gmail.com%29/FreeNow-Bakery-Ice-Cream/Implementation/BRANCH_GUIDE.md).
3. Klik kanan pada lembar kerja editor, pilih **Markdown PDF: Export (pdf)**.
4. File `BRANCH_GUIDE.pdf` akan langsung dihasilkan di folder `Implementation/`.

---

> Dokumen resmi operasional sistem **FreeNow Bakery & Ice Cream**.  
> Diperbarui untuk modul kelola cabang & kasir POS multi-outlet.
