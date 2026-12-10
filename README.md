# Portofolio Pribadi Bertema Vintage - Rania Kyla
### *Siap Deploy Langsung di Vercel (Vercel Ready)*

Aplikasi web portofolio dan profil diri bernuansa klasik **Coklat (Brown)**, **Nude (Beige)**, dan **Putih (Cream White)** yang dirancang dengan tata bahasa formal, elegan, dan kaya interaktivitas, dioptimalkan sepenuhnya untuk penerapan (*deployment*) di **[Vercel](https://vercel.com)**.

---

## 🌟 12 Persyaratan & Fitur yang Diterapkan

1. **Halaman Utama (Home / Hero Section)**: Sambutan formal, ornamen cap pos vintage, dan kartu potret Polaroid.
2. **Halaman Profil (About Me)**: Tersedia baik di halaman utama maupun halaman tersendiri (`profil.html` / `/profil`).
3. **Halaman Kontak**: Tersedia di halaman utama maupun halaman tersendiri (`kontak.html` / `/kontak`) dengan formulir korespondensi dan saluran komunikasi resmi.
4. **Nuansa Warna Coklat, Nude, dan Putih**: Palet espresso (`#4A3022`), coklat karamel (`#784E33`), nude lembut (`#E8D8C8`), dan putih gading (`#FAF6F0`).
5. **Gaya Bahasa Formal**: Diksi baku, sopan, lugas, dan profesional dalam Bahasa Indonesia.
6. **Foto Bertema Vintage**: Bingkai Polaroid klasik, selotip washi tape, filter film sepia hangat, serta fitur interaktif unggah foto sendiri secara langsung.
7. **Fitur Tulisan Utama**: Banner menonjol bertuliskan `“HEY THERE! WELCOME TO MY LITTLE WORLD”`.
8. **Tombol Interaktif**: Tombol `“kenalan yuk!”` yang mengarahkan pengunjung langsung ke bagian About Me dengan animasi lembut (*smooth scroll*).
9. **Muatan Bagian About Me**:
   - **Siapa Saya**: Biografi formal, prinsip hidup, dan pilar nilai integritas.
   - **Hal-hal yang Disukai**: Literatur klasik, aroma kopi pagi, arsitektur masa lalu, dan musik orkestra/akustik.
   - **Hobi**: Menulis esai/jurnal, fotografi analog 35mm, eksplorasi buku & arsip, dan apresiasi seni/museum.
10. **Bagian Penutup & Tombol "Back to Tap"**: Tombol `Back to Tap` di *footer* dan tombol mengambang (*floating button*) di sudut kanan bawah.
11. **Pesan Penutup**: Kartu ucapan berstempel hati dengan kutipan:
    > `“THANKS FOR VISITING MY LITTLE CORNER OF YHE INTERNET!”`
12. **Penyesuaian untuk Vercel (Vercel Ready)**:
    - `vercel.json`: Konfigurasi *clean URLs*, *security headers*, dan optimasi *caching* aset statis.
    - `package.json`: Skrip build, preview, dan deploy.
    - `.gitignore`: Menjaga agar berkas cache `.vercel` dan berkas sementara tidak terunggah.
    - Meta Tag Open Graph & Twitter Cards untuk pratinjau tautan yang menawan saat dibagikan.

---

## 🚀 Panduan Deploy ke Vercel (Pilih Salah Satu Metode)

### Metode 1: Menggunakan Vercel CLI (Paling Cepat & Praktis)

1. Buka terminal (PowerShell atau Command Prompt) di folder proyek ini:
   ```powershell
   cd "C:\Users\RANIA KYLA\.gemini\antigravity\scratch\personal-portfolio"
   ```
2. Jalankan perintah deploy Vercel:
   ```bash
   npx vercel
   ```
3. Ikuti petunjuk singkat di layar:
   - *Set up and deploy?* Tekan **Y**
   - *Which scope?* Pilih akun Vercel Anda
   - *Link to existing project?* Tekan **N**
   - *Project name?* Tekan **Enter** (atau beri nama misalnya `rania-kyla-portfolio`)
   - *In which directory is your code located?* Tekan **Enter** (`./`)
4. Untuk deploy ke domain produksi:
   ```bash
   npx vercel --prod
   ```
   Web Anda akan langsung aktif dengan alamat seperti `https://rania-kyla-portfolio.vercel.app`! 🎉

---

### Metode 2: Menggunakan GitHub + Dashboard Vercel

1. Buat repositori baru di akun [GitHub](https://github.com) Anda (misalnya `personal-portfolio`).
2. Masukkan folder ini ke repositori Git Anda:
   ```powershell
   cd "C:\Users\RANIA KYLA\.gemini\antigravity\scratch\personal-portfolio"
   git init
   git add .
   git commit -m "Initial commit: Personal Portfolio Vintage Theme"
   git branch -M main
   git remote add origin https://github.com/USERNAME_ANDA/personal-portfolio.git
   git push -u origin main
   ```
3. Buka [vercel.com](https://vercel.com) dan masuk menggunakan akun GitHub Anda.
4. Klik tombol **"Add New..."** &rarr; **"Project"**.
5. Pilih repositori `personal-portfolio`, lalu klik **"Deploy"**.
6. Vercel akan secara otomatis mendeteksi proyek statis dan menerbitkannya dalam hitungan detik. Setiap kali Anda melakukan `git push`, web akan diperbarui secara otomatis!

---

### Metode 3: Drag & Drop via Dashboard Vercel

1. Buka [vercel.com/new](https://vercel.com/new).
2. Tarik (*drag & drop*) folder `personal-portfolio` langsung ke area upload di peramban web.
3. Klik **Deploy**.

---

## 📁 Struktur Berkas Proyek

```
personal-portfolio/
│
├── vercel.json      # Konfigurasi Vercel (clean URLs, headers keamanan, caching)
├── package.json     # Metadata proyek & skrip perintah deploy
├── .gitignore       # Berkas yang dikecualikan dari Git / Vercel
│
├── index.html       # Halaman Utama (Hero, Banner Slogan, Kenalan Yuk, Preview Profil & Kontak)
├── profil.html      # Halaman Profil Terdedikasi (/profil di Vercel)
├── kontak.html      # Halaman Kontak Terdedikasi (/kontak di Vercel)
│
├── styles.css       # Nuansa warna coklat, nude, putih, tipografi klasik & responsif
├── script.js        # Logika tab profil, smooth scroll, form validation, dan musik vintage
└── README.md        # Panduan dan dokumentasi proyek
```
