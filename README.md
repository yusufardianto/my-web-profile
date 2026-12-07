# Yusuf Ardianto (`Yusuf.dev`) — Software Engineer Portfolio

Website profil dan portofolio profesional **Yusuf Ardianto**, seorang **Software Engineer** asal Surabaya, Indonesia yang berfokus pada pengembangan platform web full-stack, aplikasi mobile Android di Google Play Store, serta arsitektur sistem enterprise dan komunitas.

Dibangun menggunakan **React 19**, **Vite 8**, dan **Native CSS Design System** bertema **Obsidian Engineering Studio** (latar gelap kontras tinggi, tipografi *Plus Jakarta Sans* & *JetBrains Mono*, serta aksen *Electric Cyan* dan *Terminal Emerald*) tanpa mengubah struktur modular aslinya.

---

## 📌 Gambaran Umum & Karya Portofolio

Website ini mempertahankan struktur 7 section data-driven yang sepenuhnya terpusat di [src/data/portfolioData.js](file:///d:/ME/web-profile-new-react/my-new-web-profile/src/data/portfolioData.js):

1. **Navbar**: Header *sticky* dengan efek *backdrop blur*, monogram kode `</>` ([LogoMark](file:///d:/ME/web-profile-new-react/my-new-web-profile/src/components/ui/Icons.jsx)), navigasi cepat (`Home`, `About`, `Experience`, `Works`, `Insights`), tombol CTA *"Let's Talk"*, serta drawer menu untuk perangkat mobile.
2. **Hero Section**: Ringkasan metrik rekayasa (`6+ Shipped Production Apps`, `99.9% System Reliability`), judul bergaya terminal `Hello_`, pengenalan profil Software Engineer, tombol *Scroll Down*, serta foto potret studio.
3. **About Me**: Narasi keahlian full-stack web, aplikasi mobile Android, dan arsitektur API; kartu metrik efisiensi (`120%`), daftar keunggulan teknis, serta 3 kartu *signature preview* (*Sinar Mandiri*, *Brighter*, *Excelsa*).
4. **My Experience**: Accordion linimasa pengalaman rekayasa perangkat lunak (*KoffieSoft*, *Community Platform Ecosystem*, *PT. Sinar Mandiri Sentosa Fajar*, *Brighter Digital Initiative*) lengkap dengan galeri thumbnail visual dan tautan permintaan CV.
5. **Promo Banner**: Banner kolaborasi berlatar gelap untuk konsultasi dan pengembangan produk web maupun mobile end-to-end.
6. **Latest Works & Apps**: Grid portofolio 6 karya produksi lengkap dengan kontrol navigasi & indikator aktif:
   - **PT. Sinar Mandiri Sentosa Fajar** — Corporate Engineering & Manufacturing Web Platform ([sinarmandirisentosafajar.com](https://sinarmandirisentosafajar.com/))
   - **Brighter** — Full-Stack Web App & System Dashboard
   - **MasjidMU** — Mosque Digital & FinTech Mobile App ([Google Play](https://play.google.com/store/apps/details?id=masjidmu.com.masjidmu))
   - **AI Digital (Ittihadiyah)** — Community IT & Financial Ecosystem App ([Google Play](https://play.google.com/store/apps/details?id=ittihadiyah.com.ittihadiyah))
   - **Excelsa (KoffieSoft)** — Enterprise Attendance & HR Productivity App ([Google Play](https://play.google.com/store/apps/details?id=com.koffiesoft.excelsa))
   - **KlikGENI** — Community Economy & Payment Mobile App ([Google Play](https://play.google.com/store/apps/details?id=geni.com.geni))
7. **Technical Insights & Architecture (Blog)**: Kartu artikel catatan teknis seputar arsitektur *multi-tenant*, sinkronisasi absensi mobile, dan performa web B2B.
8. **Call to Action (CTA) & Footer**: Ajakan kolaborasi proyek serta footer berisi navigasi, tautan Google Play / Sinar Mandiri / profil sosial, dan kontak email utama (`muhammadyusufardianto@gmail.com`).

---

## 🛠️ Teknologi yang Digunakan

- **React 19** (`^19.2.8`) — UI Library berbasis Functional Components & Hooks.
- **Vite 8** (`^8.3.0`) — Frontend build tool berkecepatan tinggi dengan Hot Module Replacement (HMR).
- **Vanilla CSS3** — Design system berbasis CSS Variables (`:root`), Flexbox, CSS Grid, dan Responsive Media Queries.
- **Google Fonts** — *Plus Jakarta Sans* (UI & Display) dan *JetBrains Mono* (Monospace badge, metrik, dan kode).
- **Oxlint** (`^1.81.0`) — High-performance JavaScript/JSX linter.

---

## 💻 Persyaratan Environment

- **Node.js**: Versi `18.0.0` atau lebih baru (direkomendasikan Node.js LTS v20+).
- **npm**: Versi `9.0.0` atau lebih baru.
- **Sistem Operasi**: Windows, macOS, atau Linux.

---

## 🚀 Panduan Memulai Cepat

```bash
cd my-new-web-profile
npm install
npm run dev
```

Buka browser dan akses `http://localhost:5173/`.

### Perintah Lainnya

| Perintah | Deskripsi |
| :--- | :--- |
| `npm run dev` | Menjalankan development server Vite dengan HMR. |
| `npm run build` | Mengompilasi dan mem-bundle aplikasi ke direktori `dist/`. |
| `npm run preview` | Menjalankan preview lokal dari hasil build produksi. |
| `npm run lint` | Menjalankan Oxlint untuk memeriksa kualitas kode dan sintaks. |

---

## 📁 Struktur Folder & Fungsi

```
my-new-web-profile/
├── docs/                      # Dokumentasi teknis arsitektur & pengembangan
│   ├── ARCHITECTURE.md        # Diagram alur data, struktur komponen & tema
│   └── DEVELOPMENT.md         # Standar penulisan kode, aset & QA
├── public/                    # Asset statis publik (favicon.svg)
├── src/
│   ├── assets/
│   │   └── images/            # Asset foto potret, showcase proyek & cover artikel
│   ├── components/
│   │   ├── layout/            # Komponen tata letak bersama (Navbar, Footer)
│   │   ├── sections/          # Komponen bagian halaman (Hero, About, Experience, dll.)
│   │   └── ui/                # Komponen atomik reusable (Button, Icons, SectionTag)
│   ├── data/
│   │   └── portfolioData.js   # Single source of truth konten portofolio Software Engineer
│   ├── App.jsx                # Komponen utama penyusun seluruh section
│   ├── App.css                # Override opsional tingkat aplikasi
│   ├── index.css              # Design system Obsidian Engineering, tokens & breakpoint
│   └── main.jsx               # Entry point aplikasi React
├── index.html                 # Entry point HTML, metadata SEO & Google Fonts
├── package.json               # Konfigurasi dependensi dan scripts npm
└── vite.config.js             # Konfigurasi bundler Vite
```

---

## ⚙️ Panduan Kustomisasi

### 1. Mengubah Konten Profil & Daftar Karya
Buka [src/data/portfolioData.js](file:///d:/ME/web-profile-new-react/my-new-web-profile/src/data/portfolioData.js). Seluruh teks profil, daftar pengalaman, tautan Google Play / website, serta artikel teknis dapat diubah tanpa menyentuh struktur komponen JSX.

### 2. Mengganti atau Menambahkan Asset Gambar
1. Simpan gambar baru di [src/assets/images/](file:///d:/ME/web-profile-new-react/my-new-web-profile/src/assets/images/) (misal `work_project_baru.jpg`).
2. Impor menggunakan ES module di [src/data/portfolioData.js](file:///d:/ME/web-profile-new-react/my-new-web-profile/src/data/portfolioData.js) agar ikut ter-bundle oleh Vite saat `npm run build`.

### 3. Menyesuaikan Tema & Design Tokens
Seluruh token tema *Obsidian Software Engineer* berada pada blok `:root` di [src/index.css](file:///d:/ME/web-profile-new-react/my-new-web-profile/src/index.css):
```css
:root {
  --font-sans: 'Plus Jakarta Sans', system-ui, sans-serif;
  --font-mono: 'JetBrains Mono', ui-monospace, monospace;
  --bg-page: #070b14;         /* Latar obsidian utama */
  --bg-surface: #0f172a;      /* Latar kartu & panel */
  --bg-dark: #04070d;         /* Latar footer */
  --text-main: #f8fafc;       /* Warna teks utama */
  --text-secondary: #94a3b8;  /* Warna teks deskripsi */
  --accent-cyan: #38bdf8;     /* Aksen primer developer */
  --accent-emerald: #10b981;  /* Aksen status & highlight */
}
```
