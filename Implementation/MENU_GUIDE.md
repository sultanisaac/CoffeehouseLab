# Panduan Penggunaan Halaman Kelola Menu (/admin/menu)
## FreeNow Bakery & Ice Cream — Admin Operation Manual

Dokumen ini merupakan panduan operasional resmi untuk mengelola menu, produk, kategori, topping, dan harga packaging pada sistem **FreeNow Bakery & Ice Cream** melalui halaman panel admin di rute `/admin/menu`.

---

## Daftar Isi
1. [Ringkasan Antarmuka (Interface Overview)](#1-ringkasan-antarmuka-interface-overview)
2. [Pengaturan Harga Packaging (Custom Bulk Box)](#2-pengaturan-harga-packaging-custom-bulk-box)
3. [Manajemen Kategori Produk (Kelola Kategori)](#3-manajemen-kategori-produk-kelola-kategori)
   - [A. Menambah Kategori Baru](#a-menambah-kategori-baru)
   - [B. Mengubah Urutan Kategori (Drag & Drop Reorder)](#b-mengubah-urutan-kategori-drag--drop-reorder)
   - [C. Mengedit Kategori](#c-mengedit-kategori)
   - [D. Menghapus Kategori](#d-menghapus-kategori)
4. [Manajemen Topping (Kelola Topping)](#4-manajemen-topping-kelola-topping)
   - [A. Menambah Topping Baru](#a-menambah-topping-baru)
   - [B. Mengedit Topping](#b-mengedit-topping)
   - [C. Menghapus Topping](#c-menghapus-topping)
5. [Manajemen Produk (CRUD Produk & Kontrol Stok)](#5-manajemen-produk-crud-produk--kontrol-stok)
   - [A. Menambahkan Produk Baru](#a-menambahkan-produk-baru)
   - [B. Menghubungkan Topping & Menyetel Stok Topping per Menu](#b-menghubungkan-topping--menyetel-stok-topping-per-menu)
   - [C. Mencari, Memfilter, dan Mengurutkan Produk](#c-mencari-memfilter-dan-mengurutkan-produk)
   - [D. Mengubah Status Stok Cepat (Tersedia / Habis)](#d-mengubah-status-stok-cepat-tersedia--habis)
   - [E. Mengedit Informasi Produk](#e-mengedit-informasi-produk)
   - [F. Menghapus Produk](#f-menghapus-produk)
6. [Panduan Ekspor Dokumen ke Format PDF](#6-panduan-ekspor-dokumen-ke-format-pdf)

---

## 1. Ringkasan Antarmuka (Interface Overview)

Halaman `/admin/menu` dirancang secara responsif dan intuitif dengan komponen utama sebagai berikut:

| Bagian | Fungsi Utama |
| :--- | :--- |
| **Top Action Bar** | Tombol aksi cepat: `📖 Panduan Menu`, `Kelola Kategori`, `Kelola Topping`, dan `+ Tambah Produk`. |
| **Bulk Box Banner** | Pengaturan harga kotak kemasan khusus (*Custom Bulk Box*). |
| **Filter & Pencarian** | Kolom input pencarian nama menu, dropdown filter ketersediaan, dropdown pengurutan, serta tombol navigasi kategori. |
| **Katalog Produk (Grid)** | Kartu menu visual yang menampilkan foto produk, nama, badge unggulan, status stok, harga, topping yang tertaut, dan tombol aksi cepat. |

---

## 2. Pengaturan Harga Packaging (Custom Bulk Box)

Fitur ini mengatur biaya tambahan kemasan saat pelanggan memilih opsi pembelian kotak bulk/koleksi (maksimal 4 produk per kotak).

```
+-----------------------------------------------------------------------------------+
|  Harga Packaging Custom Bulk Box                         [ Rp ] [ 5000 ] [Simpan] |
|  Tambahan biaya untuk setiap box (maks 4 produk per box).                         |
+-----------------------------------------------------------------------------------+
```

### Langkah Mengubah Harga Packaging:
1. Temukan kartu **"Harga Packaging Custom Bulk Box"** di bagian atas halaman (di bawah judul *Daftar Menu*).
2. Klik pada kolom input harga (di sebelah label **Rp**).
3. Masukkan nominal angka baru tanpa titik atau koma (contoh: masukkan `5000` untuk Rp 5.000).
4. Klik tombol **Simpan**.
5. Tunggu notifikasi berwarna hijau: *"Harga Custom Bulk Box diperbarui!"*.

> [!NOTE]
> Nilai ini tersimpan langsung di database Redis global dan akan otomatis diterapkan saat kalkulasi pesanan bulk di checkout publik maupun kasir POS.

---

## 3. Manajemen Kategori Produk (Kelola Kategori)

Kategori digunakan untuk mengelompokkan menu di halaman admin dan etalase pembeli (misal: *Bread*, *Pastry*, *Ice Cream*, *Cake*).

Untuk membuka panel kategori, klik tombol **"Kelola Kategori"** di kanan atas halaman.

```
+-----------------------------------------------------------------------+
| Kelola Kategori                                                   [X] |
+-----------------------------------------------------------------------+
| [Form Tambah / Edit Kategori]                                         |
| Nama Kategori: [                 ]  Emoji: [ 🥐 ]                     |
|                                         [+ Tambah Kategori] [Batal]   |
+-----------------------------------------------------------------------+
| [::] 🥐 Bakery                                          [Edit] [Hapus] |
| [::] 🍦 Ice Cream                                       [Edit] [Hapus] |
| [::] 🍰 Cakes                                           [Edit] [Hapus] |
+-----------------------------------------------------------------------+
```

### A. Menambah Kategori Baru
1. Buka modal **Kelola Kategori**.
2. Pada bagian formulir atas:
   - **Nama Kategori**: Masukkan nama (contoh: `Minuman Dingin`). Sistem akan membuat ID unik secara otomatis di latar belakang.
   - **Emoji**: Masukkan 1 karakter emoji pendukung (contoh: `🧋` atau `🥤`).
3. Klik tombol **Tambah Kategori**.
4. Notifikasi sukses akan muncul, dan kategori langsung ditambahkan ke daftar.

### B. Mengubah Urutan Kategori (Drag & Drop Reorder)
Urutan kategori di panel ini menentukan urutan tab kategori di website publik.
1. Arahkan kursor pada ikon pegangan drag (`⋮⋮` / Grip) di sebelah kiri emoji kategori.
2. Klik dan tahan tombol mouse (atau sentuh dan tahan pada layar sentuh).
3. Tarik ke atas atau ke bawah ke posisi urutan yang diinginkan, lalu lepas.
4. Sistem akan otomatis mengirimkan pembaruan urutan ke server dan menyimpannya secara instan.

### C. Mengedit Kategori
1. Temukan kategori yang ingin diubah pada daftar.
2. Klik tombol ikon **Pensil (Edit)** di baris kategori tersebut.
3. Formulir di bagian atas modal akan terisi data kategori tersebut.
4. Perbarui Nama atau Emoji sesuai kebutuhan.
5. Klik **Simpan Perubahan** (atau klik *Batal* jika ingin membatalkan).

### D. Menghapus Kategori
1. Klik tombol ikon **Tempat Sampah (Hapus)** pada kategori yang ingin dihapus.
2. Kotak dialog konfirmasi akan muncul:
   > *"Hapus kategori ini? (Pastikan tidak ada produk yang masih menggunakan kategori ini)"*
3. Klik **OK** untuk mengonfirmasi.

> [!WARNING]
> Jangan menghapus kategori yang masih memiliki produk aktif. Pindahkan kategori produk-produk tersebut ke kategori lain terlebih dahulu sebelum menghapus kategori lama.

---

## 4. Manajemen Topping (Kelola Topping)

Topping adalah opsi tambahan berbayar atau gratis yang bisa dipilih pembeli saat memesan produk tertentu (misal: *Almond Slice*, *Extra Cheese*, *Boba*, *Choco Chips*).

Untuk membuka panel topping, klik tombol **"Kelola Topping"** di bagian atas.

```
+-----------------------------------------------------------------------+
| Kelola Topping                                                    [X] |
+-----------------------------------------------------------------------+
| [Form Tambah / Edit Topping]                                          |
| Nama Topping: [                 ]  Emoji: [ 🍫 ]  Harga: [ 3000 ]     |
|                                          [+ Tambah Topping] [Batal]   |
+-----------------------------------------------------------------------+
| 🍫 Choco Chips - Rp 3.000                               [Edit] [Hapus] |
| 🧀 Keju Parut  - Rp 4.000                               [Edit] [Hapus] |
+-----------------------------------------------------------------------+
```

### A. Menambah Topping Baru
1. Buka modal **Kelola Topping**.
2. Isi kolom formulir:
   - **Nama Topping**: Masukkan nama topping (contoh: `Extra Keju`).
   - **Emoji**: Masukkan emoji pendukung (contoh: `🧀`).
   - **Harga Topping (Rp)**: Masukkan harga nominal (contoh: `3000`). Jika gratis, masukkan `0`.
3. Klik tombol **Tambah Topping**.
4. Topping baru siap dipilih di form pembuatan produk.

### B. Mengedit Topping
1. Cari topping yang ingin diubah, lalu klik ikon **Pensil (Edit)**.
2. Edit Nama, Emoji, atau Nominal Harga pada formulir.
3. Klik **Simpan Perubahan**.

### C. Menghapus Topping
1. Klik tombol ikon **Tempat Sampah (Hapus)** pada baris topping.
2. Konfirmasi penghapusan saat dialog browser muncul.
3. Topping akan dihapus dari sistem.

---

## 5. Manajemen Produk (CRUD Produk & Kontrol Stok)

### A. Menambahkan Produk Baru
Untuk menambahkan item menu baru ke etalase toko:
1. Klik tombol emas **"+ Tambah Produk"** di pojok kanan atas.
2. Modal **Tambah Produk Baru** akan terbuka:

```
+-----------------------------------------------------------------------+
| Tambah Produk Baru                                                [X] |
+-----------------------------------------------------------------------+
| Nama Produk:                 [ Contoh: Croissant Butter             ] |
| Harga Jual (Rp):             [ 25000 ]                                |
| Harga Asli (Opsional):       [ 30000 ]  <- Ditampilkan coret jika ada |
| Kategori:                    [ 🥐 Bakery                           v] |
| Gambar Produk (ImgBB):       [ Choose File ] (Otomatis upload cloud)  |
| Deskripsi Singkat:           [ Tekstur renyah dengan butter premium ] |
|                                                                       |
| Topping Tersedia:                                                     |
| [🍫 Choco Chips +3k]  [🧀 Keju +4k]  (Klik untuk pasang ke menu ini)  |
|                                                                       |
| Status Produk:               [ (•) Tersedia / ( ) Habis ]             |
| Jadikan Produk Unggulan 🌟:  [v] Tampilkan di halaman utama           |
+-----------------------------------------------------------------------+
| [Batal]                                               [Simpan Produk] |
+-----------------------------------------------------------------------+
```

3. **Lengkapi formulir produk**:
   - **Nama Produk (Wajib)**: Masukkan nama menu lengkap.
   - **Harga Jual (Wajib)**: Harga final yang dibayar pembeli (dalam Rupiah angka bulat, misal `25000`).
   - **Harga Asli / Sebelum Diskon (Opsional)**: Jika produk sedang promo, isi harga normal di sini. Pada tampilan pembeli, harga ini akan dicoret (*strikethrough*).
   - **Kategori (Wajib)**: Pilih kategori yang sesuai dari daftar dropdown.
   - **Gambar Produk (Wajib)**:
     - Klik **Choose File** dan pilih foto dari perangkat Anda (format JPG, PNG, atau WebP).
     - Saat formulir disimpan, gambar akan otomatis diunggah ke cloud storage **ImgBB**.
   - **Deskripsi Singkat (Wajib)**: Tulis deskripsi menu yang menggugah selera (1–3 kalimat).
   - **Status Produk**: Pilih apakah produk langsung berstatus **Tersedia** (hijau) atau **Habis** (merah).
   - **Jadikan Produk Unggulan 🌟**: Centang opsi ini jika Anda ingin produk ini muncul di seksi *Featured Menu* di homepage website.
4. Klik tombol **Simpan Produk**. Tunggu proses unggah dan penyimpanan hingga muncul notifikasi *"Produk ditambahkan!"*.

---

### B. Menghubungkan Topping & Menyetel Stok Topping per Menu
Sistem FreeNow Bakery memiliki fitur **Smart Topping Binding**:

1. Pada bagian **"Topping Tersedia"** di dalam formulir produk, Anda akan melihat semua daftar topping yang terdaftar di toko.
2. **Memilih Topping untuk Produk**:
   - Klik pada pill topping untuk mengaitkannya ke produk ini (pill akan berubah warna menjadi cokelat tua `#362321`).
   - Klik kembali untuk melepas topping jika menu tersebut tidak menyediakan topping bersangkutan.
3. **Mengatur Ketersediaan Topping per Produk**:
   - Ketika suatu topping aktif pada produk, tombol status kecil akan muncul di bawahnya: `✓ Tersedia` atau `❌ Habis`.
   - Jika stok topping untuk produk tersebut sedang habis sementara di cabang/dapur, klik tombol tersebut untuk mengubah statusnya menjadi `❌ Habis`.
   - Topping yang berstatus habis akan ditampilkan dengan efek coret merah di katalog sehingga pelanggan tidak bisa memesan topping yang kosong.

---

### C. Mencari, Memfilter, dan Mengurutkan Produk

Pada halaman utama `/admin/menu`, terdapat panel kontrol pencarian dan filter cepat:

```
[ Cari nama produk...                   ] [ Semua Status v ] [ Terbaru v ]
[ Semua Kategori ] [ 🥐 Bakery ] [ 🍦 Ice Cream ] [ 🍰 Cakes ] ...
```

1. **Pencarian Real-Time**: Ketik sebagian nama produk pada kotak pencarian; daftar produk akan menyaring secara otomatis tanpa perlu me-refresh halaman.
2. **Filter Ketersediaan**:
   - `Semua Status`: Menampilkan semua produk.
   - `Tersedia`: Hanya menampilkan menu yang aktif dan siap dijual.
   - `Habis`: Hanya menampilkan menu yang sedang ditandai kosong/habis.
3. **Urutan (Sorting)**:
   - `Terbaru`: Produk yang baru ditambahkan berada paling atas.
   - `Terlama`: Produk paling awal berada di atas.
   - `Harga Terendah`: Mengurutkan dari harga termurah ke termahal.
   - `Harga Tertinggi`: Mengurutkan dari harga termahal ke termurah.
4. **Tab Kategori**: Klik salah satu tab kategori ber-emoji untuk memfokuskan daftar menu hanya pada kategori yang dipilih.

---

### D. Mengubah Status Stok Cepat (Tersedia / Habis)

Anda tidak perlu membuka form edit hanya untuk mengganti status stok harian:

1. Pada kartu menu di katalog, lihat tombol di pojok kiri bawah kartu produk.
2. Tombol ini memiliki 2 status:
   - **Merah ("Habis")**: Menandakan produk saat ini tersedia, klik untuk menandainya sebagai habis.
   - **Hijau ("Tersedia")**: Menandakan produk saat ini habis, klik untuk mengaktifkannya kembali.
3. Begitu diklik:
   - Kartu produk yang habis akan otomatis berubah warna menjadi abu-abu (*grayscale*) dan memiliki badge **"HABIS"** besar berwarna merah.
   - Pelanggan di website publik maupun staf di kasir POS akan melihat status menu langsung berubah menjadi tidak dapat dipesan.

---

### E. Mengedit Informasi Produk
1. Cari produk yang ingin diubah.
2. Klik tombol **Edit** pada kartu produk.
3. Form modal akan terbuka berisi data produk yang sedang diedit.
4. Anda dapat memperbarui:
   - Nama, harga jual, harga diskon, kategori, maupun deskripsi.
   - Menambah atau mengganti file gambar (jika tidak memilih file baru, gambar lama tetap digunakan).
   - Mengubah susunan topping atau status unggulan.
5. Klik **Simpan Produk**.

---

### F. Menghapus Produk
1. Klik tombol merah **Hapus** pada kartu produk.
2. Browser akan memunculkan dialog konfirmasi:
   > *"Hapus produk ini secara permanen?"*
3. Klik **OK**.
4. Produk akan langsung dihapus dari sistem Redis secara permanen.

---

## 6. Panduan Ekspor Dokumen ke Format PDF

Dokumen markdown ini (`MENU_GUIDE.md`) dapat dikonversi menjadi file PDF yang rapi untuk dicetak atau dibagikan ke staf operasional:

### Metode 1: Menggunakan Ekstensi VS Code / Antigravity (Paling Direkomendasikan)
1. Pasang ekstensi **Markdown PDF** (`yzane.markdown-pdf`) di editor Anda.
2. Buka file `Implementation/MENU_GUIDE.md`.
3. Klik kanan di area editor file, lalu pilih **Markdown PDF: Export (pdf)**.
4. File `MENU_GUIDE.pdf` akan langsung dihasilkan di folder yang sama.

### Metode 2: Menggunakan Browser (Google Chrome / Microsoft Edge)
1. Buka preview Markdown di VS Code/editor Anda (tekan `Ctrl + Shift + V`).
2. Buka halaman di browser atau gunakan converter online (seperti Dillinger / StackEdit).
3. Tekan `Ctrl + P` (Print), pilih printer **Save as PDF** / **Simpan sebagai PDF**.
4. Pastikan opsi **Background graphics** dicentang agar tabel dan badge warna tercetak sempurna.

---

> Dokumen diperbarui untuk versi aplikasi **FreeNow Bakery & Ice Cream**.  
> Untuk bantuan teknis lebih lanjut, hubungi tim pengembang sistem.
