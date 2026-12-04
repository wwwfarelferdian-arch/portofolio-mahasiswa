# Portofolio Mahasiswa – Muhammad Farrel Ferdian Putra

Website portofolio pribadi mahasiswa jurusan **Sistem Informasi**.
Dibuat dengan **HTML5, CSS3, JavaScript, dan Bootstrap 5** dengan desain sederhana,
responsif, dan berwarna putih, hitam, dan biru.

## Fitur

- **Home**: perkenalan singkat, foto profil, efek mengetik sederhana
- **About Me**: deskripsi diri, info singkat, dan statistik
- **Skills**: 6 skill dengan progress bar yang terisi saat di-scroll
- **Portfolio**: 6 project, filter kategori (Web / Data / Desain), modal detail, serta tombol **Live Demo** dan **Source Code GitHub**
- **Contact**: info kontak dan form dengan validasi
- **Footer**: menu cepat, media sosial, dan copyright (tahun otomatis)
- Navbar fixed dengan menu aktif mengikuti scroll, menu hamburger di HP
- Animasi muncul saat scroll dan tombol kembali ke atas

## Struktur Folder

```
portfolio-mahasiswa/
├── index.html            # Halaman utama
├── css/
│   └── style.css         # Styling buatan sendiri
├── js/
│   └── script.js         # Interaksi & animasi
├── assets/
│   ├── profile.jpg       # Foto profil
│   └── projects/         # Gambar project (project1.jpg – project6.jpg)
└── README.md
```

## Cara Menjalankan di VS Code

1. **Install VS Code** dari https://code.visualstudio.com (jika belum ada).
2. **Ekstrak ZIP** `portfolio-mahasiswa.zip` ke folder mana saja, misalnya `Documents`.
3. Buka VS Code, lalu pilih **File → Open Folder…** dan pilih folder `portfolio-mahasiswa`.
4. Install ekstensi **Live Server**:
   - Klik ikon **Extensions** di sidebar kiri (atau tekan `Ctrl+Shift+X`).
   - Cari **Live Server** (oleh Ritwick Dey), lalu klik **Install**.
5. Buka file `index.html`, klik kanan di editor, lalu pilih **Open with Live Server**
   (atau klik tombol **Go Live** di pojok kanan bawah VS Code).
6. Website akan terbuka di browser pada alamat seperti `http://127.0.0.1:5500/index.html`.
   Setiap kali file disimpan (`Ctrl+S`), halaman otomatis ter-refresh.

> Tanpa Live Server pun bisa: cukup klik dua kali `index.html` untuk membukanya di browser.

**Catatan:** Bootstrap dan font Poppins dimuat dari CDN, jadi komputer perlu
**terhubung ke internet** agar tampilan sempurna.

## Cara Mengubah Konten

| Yang ingin diubah | Lokasi |
|---|---|
| Foto profil | Ganti `assets/profile.jpg` (gunakan nama file yang sama, rasio persegi) |
| Gambar project | Ganti file di `assets/projects/` |
| Teks About, Skills, Project | Edit langsung di `index.html` |
| Persentase skill | Ubah atribut `data-width="90"` dan teks `90%` di `index.html` |
| Email, LinkedIn, sosial media | Bagian **CONTACT** dan **FOOTER** di `index.html` |
| Warna utama | Variabel `--blue` di bagian atas `css/style.css` |
| Teks efek mengetik | Array `words` di `js/script.js` |

> Data kontak (email & LinkedIn) masih **contoh**, silakan ganti dengan data asli.

## Menghubungkan Project ke GitHub (Demo & Source Code)

Setiap kartu project memiliki tombol **Demo** dan **Source Code**. Link-nya dibuat otomatis
dari pengaturan di bagian atas `js/script.js`:

```js
const GITHUB_USERNAME = "farrelferdian";      // ganti dengan username GitHub Anda
const PORTFOLIO_REPO  = "portfolio-mahasiswa"; // nama repo website portofolio ini
```

| Tombol | Link yang dihasilkan |
|---|---|
| Source Code | `https://github.com/USERNAME/NAMA-REPO` |
| Demo | `https://USERNAME.github.io/NAMA-REPO/` (GitHub Pages) |

Nama repo setiap project diatur lewat atribut `data-repo` di `index.html`:

| Project | data-repo |
|---|---|
| Sistem Informasi Perpustakaan | `sistem-informasi-perpustakaan` |
| Aplikasi Kasir UMKM (POS) | `aplikasi-kasir-umkm` |
| Dashboard Analisis Penjualan | `dashboard-analisis-penjualan` |
| Website Company Profile | `website-company-profile` |
| Sistem Absensi QR Code | `sistem-absensi-qrcode` |
| UI/UX Aplikasi Bank Sampah | `uiux-bank-sampah` (demo memakai link Figma lewat `data-demo`) |

Langkah-langkahnya:

1. Buat repository di GitHub dengan nama yang **sama persis** dengan `data-repo`, lalu upload kode project-nya.
2. Aktifkan **Settings → Pages** di repo tersebut agar link Demo dapat dibuka.
3. **Penting:** GitHub Pages hanya bisa menjalankan website statis (HTML/CSS/JS).
   Project PHP/Laravel (Perpustakaan, Kasir, Absensi) perlu hosting yang mendukung PHP,
   misalnya InfinityFree atau 000webhost. Tuliskan link demonya di atribut `data-demo`, contoh:
   ```html
   data-repo="aplikasi-kasir-umkm"
   data-demo="https://kasir-farrel.infinityfreeapp.com"
   ```
4. Untuk project desain, isi `data-demo` dengan link prototype Figma.

> Link GitHub di website ini masih **contoh**. Link akan berfungsi setelah username diganti
> dan repository-nya benar-benar dibuat di GitHub.

## Catatan Form Kontak

Form kontak sudah memiliki validasi, tetapi **belum mengirim email** karena website ini statis.
Agar pesan benar-benar terkirim, form bisa dihubungkan ke layanan seperti Formspree atau EmailJS.

## Publikasi Online (Opsional)

Website ini bisa di-hosting gratis menggunakan **GitHub Pages**:

1. Buat repository baru di GitHub, lalu upload semua isi folder `portfolio-mahasiswa`.
2. Buka **Settings → Pages**, pilih branch `main` dan folder `/ (root)`, lalu **Save**.
3. Tunggu beberapa saat, website dapat diakses di `https://username.github.io/nama-repo/`.

## Teknologi

- HTML5
- CSS3 (Flexbox, Grid Bootstrap, CSS Variables)
- JavaScript (Vanilla, IntersectionObserver)
- Bootstrap 5.3.3
- Google Fonts (Poppins)

---

© Muhammad Farrel Ferdian Putra – Mahasiswa Sistem Informasi
