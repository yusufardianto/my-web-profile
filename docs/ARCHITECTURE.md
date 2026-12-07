# Architecture & System Design

Dokumen ini menjelaskan arsitektur perangkat lunak, hierarki komponen, design system bertema *Software Engineer*, dan pola alur data pada website portofolio **Yusuf Ardianto (`Yusuf.dev`)**.

---

## 1. Prinsip Utama Arsitektur

Project ini mempertahankan struktur kode modular dengan prinsip **Simplicity, Predictability, and Separation of Concerns**:

1. **Pemisahan Konten dari Presentasi (Data-Driven UI)**:
   - Seluruh teks profil, metrik rekayasa, riwayat pengalaman, 6 proyek portofolio produksi (*Sinar Mandiri*, *Brighter*, *MasjidMU*, *AI Digital*, *Excelsa*, *KlikGENI*), catatan teknis, dan tautan eksternal dipusatkan di [src/data/portfolioData.js](file:///d:/ME/web-profile-new-react/my-new-web-profile/src/data/portfolioData.js).
   - Komponen UI hanya merender props dari `portfolioData` tanpa menyimpan logika bisnis atau hardcoding konten proyek.

2. **Hierarki Komponen Berbasis Tanggung Jawab**:
   - `components/layout/`: Komponen struktural tingkat tinggi (`Navbar.jsx`, `Footer.jsx`).
   - `components/ui/`: Komponen atomik reusable (`Button.jsx`, `SectionTag.jsx`, `Icons.jsx`).
   - `components/sections/`: Bagian halaman logis (`Hero.jsx`, `About.jsx`, `Experience.jsx`, `PromoBanner.jsx`, `LatestWorks.jsx`, `BlogInsights.jsx`, `CtaSection.jsx`).

3. **Zero Runtime CSS Overhead (Native CSS Variables)**:
   - Tidak menggunakan library CSS-in-JS atau framework utility runtime.
   - Menggunakan CSS Custom Properties (`:root`) di [src/index.css](file:///d:/ME/web-profile-new-react/my-new-web-profile/src/index.css) untuk konsistensi tema *Obsidian & Cyan/Emerald*.

---

## 2. Diagram Alur Data & Struktur Komponen

```
                     [ portfolioData.js ]
                              │
                              ▼
                          [ App.jsx ]
     ┌────────────────────────┴────────────────────────┐
     │                                                 │
 [ Navbar ]                                        [ Footer ]
     │                                                 │
     └───► [ Main Content ] ───────────────────────────┘
                 │
                 ├──► [ Hero ] (Engineering Stats, Title, Portrait)
                 ├──► [ About ] (Bio, Efficiency Metric, 3 Signature Works)
                 ├──► [ Experience ] (Interactive Engineering Timeline/Accordion)
                 ├──► [ PromoBanner ] (Engineering Collaboration CTA)
                 ├──► [ LatestWorks ] (6 Shipped Web & Google Play Apps Grid + Controls)
                 ├──► [ BlogInsights ] (Technical Architecture Notes)
                 └──► [ CtaSection ] (Direct Email Inquiry CTA)
```

---

## 3. Detail Setiap Lapisan

### A. Data Layer (`src/data/`)
- Menyimpan objek konfigurasi `portfolioData` beserta import ES module seluruh asset showcase proyek (`work_*.jpg`) dan artikel (`blog_*.jpg`) di `src/assets/images/`.
- Menjadi *single source of truth* untuk identitas (`Yusuf Ardianto`), email (`muhammadyusufardianto@gmail.com`), navigasi, dan tautan produksi Google Play / Web.

### B. UI Primitive Layer (`src/components/ui/`)
- **`Icons.jsx`**: Koleksi SVG inline ringan termasuk [LogoMark](file:///d:/ME/web-profile-new-react/my-new-web-profile/src/components/ui/Icons.jsx#L120-L147) berikon bracket kode `</>` sebagai identitas visual Software Engineer.
- **`Button.jsx`**: Komponen tombol multi-varian (`primary`, `outline`, `circle`) yang fleksibel sebagai `<button>` maupun `<a>`.
- **`SectionTag.jsx`**: Badge indikator kategori section bergaya monospace dengan titik status *emerald*.

### C. Section Layer (`src/components/sections/`)
- Masing-masing file mewakili satu section logis halaman dengan state lokal React yang terisolasi:
  - `Experience.jsx`: Mengelola `expandedId` untuk accordion riwayat pengalaman kerja & galeri thumbnail proyek.
  - `LatestWorks.jsx`: Menampilkan seluruh 6 karya portofolio dalam grid 3 kolom serta mengelola `activeIndex` untuk penyorotan kartu aktif (`.is-active-card`) dan navigasi dot/panah. Tautan eksternal (`https://...`) otomatis dibuka pada tab baru dengan `rel="noreferrer noopener"`.
  - `About.jsx`: Menampilkan ringkasan keahlian rekayasa serta 3 kartu karya unggulan dengan dukungan tautan eksternal maupun anchor internal.

### D. Design System Layer (`src/index.css`)
- Mengimplementasikan tema **Obsidian Engineering Studio**:
  - Latar utama `#070b14` dengan pola dot-grid blueprint halus dan *ambient radial glow* cyan/emerald.
  - Tipografi ganda: `Plus Jakarta Sans` (`--font-sans`) untuk keterbacaan editorial dan `JetBrains Mono` (`--font-mono`) untuk tag, metrik, badge periode, dan label kategori teknis.
  - Breakpoint responsif konsisten: Desktop (`> 1024px`), Tablet (`<= 1024px`), dan Mobile (`<= 768px`).

---

## 4. Pola Aksesibilitas (a11y) & SEO

- Meta tag SEO dan `<title>` pada [index.html](file:///d:/ME/web-profile-new-react/my-new-web-profile/index.html) mendeskripsikan profil Software Engineer Yusuf Ardianto.
- Setiap tombol dan tautan aksi memiliki `aria-label` deskriptif; tautan eksternal menyertakan `rel="noreferrer noopener"`.
- Accordion pada `Experience.jsx` mengimplementasikan `aria-expanded` dan `aria-controls`.
- Kontrol carousel pada `LatestWorks.jsx` mengimplementasikan `role="tablist"` dan `role="tab"`.
- Semantic HTML5 (`<header>`, `<main>`, `<section>`, `<article>`, `<footer>`, `<nav>`) diterapkan di seluruh halaman beserta `loading="lazy"` pada gambar di luar fold pertama.
