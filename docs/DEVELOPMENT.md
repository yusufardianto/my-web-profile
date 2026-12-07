# Development & Contribution Guide

Panduan ini berisi standar penulisan kode, konvensi penamaan, pengelolaan aset portofolio, dan alur pemeriksaan kualitas pada project portofolio Software Engineer ini.

---

## 1. Lingkungan Pengembangan

- **Node.js**: v18.0.0 atau lebih tinggi (disarankan LTS v20+)
- **Package Manager**: `npm`
- **Editor**: VS Code / Antigravity IDE

---

## 2. Perintah Pengembangan (Scripts)

| Perintah | Deskripsi |
| :--- | :--- |
| `npm run dev` | Menjalankan Vite development server dengan Hot Module Replacement (HMR). |
| `npm run build` | Melakukan compile dan bundle kode untuk produksi ke direktori `dist/`. |
| `npm run lint` | Menjalankan Oxlint untuk memeriksa kualitas kode dan kesalahan sintaks. |
| `npm run preview` | Menjalankan server lokal untuk menguji bundle hasil `npm run build`. |

---

## 3. Konvensi Penamaan & Struktur Kode

1. **Pelestarian Struktur**:
   - Pertahankan pembagian direktori `components/layout/`, `components/sections/`, `components/ui/`, dan `data/portfolioData.js`.
   - Perubahan konten, daftar aplikasi, atau tautan cukup dilakukan di [src/data/portfolioData.js](file:///d:/ME/web-profile-new-react/my-new-web-profile/src/data/portfolioData.js).

2. **Komponen React**:
   - PascalCase untuk nama file dan fungsi: `Hero.jsx`, `LatestWorks.jsx`, `SectionTag.jsx`.
   - Gunakan Named Export: `export function Hero({ data }) { ... }`.

3. **CSS Class Names & Tokens**:
   - Gunakan pola kebab-case yang semantik: `.hero-section`, `.work-card`, `.is-active-card`.
   - Gunakan CSS variables `:root` di [src/index.css](file:///d:/ME/web-profile-new-react/my-new-web-profile/src/index.css) (`--bg-page`, `--bg-surface`, `--accent-cyan`, `--accent-emerald`, `--font-mono`, `--font-sans`).

4. **Asset Gambar (`src/assets/images/`)**:
   - Gunakan `snake_case` huruf kecil sesuai peran asset:
     - Potret & banner: `hero_portrait.jpg`, `banner_tech_prototype.jpg`
     - Showcase proyek: `work_sinarmandiri.jpg`, `work_brighter.jpg`, `work_masjidmu.jpg`, `work_aidigital.jpg`, `work_excelsa.jpg`, `work_klikgeni.jpg`
     - Cover artikel teknis: `blog_architecture.jpg`, `blog_mobile_sync.jpg`, `blog_web_platform.jpg`

---

## 4. Panduan Menambah Karya Portofolio Baru

Untuk menambahkan aplikasi atau sistem baru ke section **Latest Works**:

1. Simpan gambar showcase berasio landscape (`1200x900` direkomendasikan agar proporsional di `.work-card-image-wrap`) ke `src/assets/images/`.
2. Impor gambar tersebut di bagian atas [src/data/portfolioData.js](file:///d:/ME/web-profile-new-react/my-new-web-profile/src/data/portfolioData.js).
3. Tambahkan entri baru ke `portfolioData.latestWorks.projects`:
   ```javascript
   {
     id: 'work-7',
     title: 'Nama Proyek / Aplikasi',
     category: 'Kategori Teknis (Web / Android / API)',
     year: '2026',
     image: workProyekBaru,
     link: 'https://url-produksi-atau-playstore',
   }
   ```
   Tautan yang diawali `https://` akan otomatis dibuka di tab baru oleh [LatestWorks.jsx](file:///d:/ME/web-profile-new-react/my-new-web-profile/src/components/sections/LatestWorks.jsx).

---

## 5. Pemeriksaan Kualitas Sebelum Rilis

Sebelum melakukan commit atau deploy:

1. Jalankan linter:
   ```bash
   npm run lint
   ```
2. Jalankan build produksi untuk memastikan seluruh asset gambar dan modul JS/CSS ter-bundle bersih:
   ```bash
   npm run build
   ```
3. Pastikan tidak ada *horizontal overflow* pada viewport mobile (`<= 768px` maupun `<= 400px`) dan seluruh tautan eksternal mengarah ke URL yang valid.
