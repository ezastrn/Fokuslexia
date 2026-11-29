# Product Requirements Document (PRD)
## Fokuslexia — Semifinal Interactive Web Prototype (v0.1-prototype)

**Kompetisi:** STACK 2026 — GDGoC ITB  
**Tim:** NICHE PEOPLE (Universitas Brawijaya, Malang)  
**Kasus Terpilih:** Case 2: Stronger Communities and Everyday Services  
**Repositori Target:** `https://github.com/ezastrn/Fokuslexia`  
**Tahap:** Semifinal Interactive UI Prototype (Simulasi Konseptual untuk Live Preview & Video Demo 1080p)

---

## 1. Tujuan & Batasan Kepatuhan STACK 2026

Membangun **Interactive Web UI Prototype** untuk **Fokuslexia** yang siap di-deploy dan berjalan 100% di sisi klien (dapat di-deploy di GitHub Pages) untuk mendemonstrasikan secara akurat alur pengguna inti (*core user journey*), kontrol tipografi WCAG 2.2 SC 1.4.12, *reflow* lintas format (Artikel Web HTML & PDF Berbasis Teks), *Focus Mode* interaktif tingkat baris/paragraf, serta *graceful fallback* Module 5 untuk PDF hasil pindaian (*scanned*) sesuai dengan yang dijelaskan pada Proposal Semifinal STACK 2026 kami.

### Aturan Kompetisi yang Tidak Bisa Ditawar (WAJIB DITERAPKAN)
1. **Bahasa Inggris sebagai Bahasa Resmi:** 100% label UI, tombol, *tooltip*, banner, item navigasi, dan dokumentasi di dalam aplikasi WAJIB menggunakan Bahasa Inggris yang jelas. Hanya teks contoh dokumen layanan publik Indonesia sintetis di dalam bingkai pratinjau dokumen yang menggunakan Bahasa Indonesia (dengan opsi tombol ganti contoh Bahasa Inggris) untuk mendemonstrasikan konteks layanan sehari-hari Indonesia.
2. **Kejujuran Ketat & Transparansi Progres:** Build ini adalah **Semifinal Interactive UI Prototype (Simulasi Browser)**, BUKAN ekstensi Chrome Manifest V3 yang sudah selesai. Tampilkan pil status yang jelas namun tidak mengganggu di UI (`Semifinal Interactive Prototype • Chrome MV3 Build Planned Dec 1–16`) agar fitur yang masih direncanakan tidak pernah disalahartikan sebagai fungsionalitas MV3 yang sudah jadi.
3. **Nol Data Fabrikasi:** JANGAN menampilkan jumlah pengguna palsu, hasil survei palsu, klaim peningkatan kecepatan baca palsu, atau telemetri analitik palsu. Seluruh contoh dokumen WAJIB ditandai secara jelas sebagai contoh layanan sehari-hari sintetis (*synthetic examples*).
4. **Jaminan Privasi Zero-Server:** Eksekusi 100% di sisi klien (*client-side*). Nol panggilan API eksternal, nol telemetri, nol login/akun, nol *paywall* (elemen `"Upgrade to Pro"` dilarang keras; Fokuslexia gratis permanen / Rp 0).
5. **Keamanan & Rahasia:** Jangan pernah melakukan *commit* API key, token, kredensial, atau file `.env` ke dalam repositori.
6. **Atribusi AI:** Sertakan *Material AI Assistance Disclosure* di dalam `README.md` yang selaras dengan Proposal Semifinal kami.

---

## 2. Batasan Ruang Lingkup (*Scope Boundaries*)

### Dalam Ruang Lingkup Prototipe Ini (Bangun Sekarang)
- **Kerangka Ruang Kerja Interaktif Bergaya Bento (*Bento-Style Interactive Workspace Shell*)** (mengacu pada `DESIGN.md`): Sidebar kiri gelap tetap (*fixed*) + kanvas ruang kerja terang membulat (*rounded*) + kartu-kartu interaktif *real-time*.
- **Manajer `ReadingProfile` Persisten:** Menggunakan skema TypeScript yang persis sama dengan Proposal Bagian 4.3 yang disimpan secara lokal melalui `localStorage` (dengan catatan jelas bahwa ekstensi MV3 memetakan ini secara 1:1 ke `chrome.storage.local`).
- **3 Preset Satu Klik Berbasis Bukti (*Evidence-Based One-Click Presets*):**
  1. `Dyslexia Spacing` (`Lexend`, `18px`, letter `0.14em`, word `0.20em`, line `1.6`, paragraph `2.0em`, `65ch`, `Warm Cream`, Focus `Off`)
  2. `ADHD Focus` (`Lexend`, `18px`, letter `0.12em`, word `0.16em`, line `1.5`, paragraph `2.0em`, `62ch`, `Warm Cream`, `Paragraph` Focus On, `dimOpacity` `0.25`)
  3. `Warm Low-Glare` (`Verdana`, `19px`, letter `0.12em`, word `0.18em`, line `1.65`, paragraph `2.0em`, `68ch`, `Soft Peach`, Focus `Off`)
- **Mesin Tipografi & Tema Langsung (CSS Custom Properties `--fx-*`):** Pembaruan slider dan tema instan tanpa latensi lintas pilihan jenis huruf (`Lexend`, `Arial`, `Verdana`, `OpenDyslexic`), ukuran huruf (`14–24 px`), spasi huruf (`0.00–0.25 em`), spasi kata (`0.00–0.40 em`), tinggi baris (`1.2–2.2`), jarak paragraf (`1.0–2.5 em`), lebar baris maksimum (`55–75 ch`), serta 4 tema latar belakang (`warm-cream`, `soft-peach`, `high-contrast-light`, `soft-dark`).
- **Meter Kepatuhan WCAG 2.2 SC 1.4.12 Langsung:** Indikator deterministik *real-time* yang menampilkan apakah nilai slider saat ini memenuhi ambang minimum WCAG 1.4.12 (`lineHeight >= 1.5`, `paragraphSpacingEm >= 2.0`, `letterSpacingEm >= 0.12`, `wordSpacingEm >= 0.16`) dan lebar baris BDA (`60–70 ch`).
- **Studio Pembaca Interaktif Sebelum vs. Sesudah (3 Dokumen Layanan Sehari-hari Sintetis Bawaan):**
  1. **Artikel Web (Simulasi HTML Pipeline A):** Halaman portal layanan publik Indonesia sintetis yang padat dan berantakan (prosedur verifikasi klaim BPJS Kesehatan dengan aturan 3x24 jam, sidebar, banner, dan teks rapat) -> beralih secara bersih ke Fokuslexia Reader View.
  2. **PDF Berbasis Teks (Simulasi PDF Pipeline B):** PDF panduan pelaporan pajak DJP sintetis bertata letak tetap (*fixed-layout*) yang padat di dalam simulasi Chrome PDF viewer -> terbuka di tampilan *linear reflow* simulasi `pdf-reader.html` menggunakan `ReadingProfile` yang sama persis.
  3. **PDF Hasil Pindaian / Gambar Saja (Simulasi Fallback Module 5):** Memicu banner *fallback* non-pemblokir (*non-blocking*): `"This PDF appears scanned or heavily formatted and cannot be safely reflowed."` beserta tombol satu klik yang berfungsi: `"Return to Native Viewer"`.
- **Focus Mode Interaktif (`Off` / `Line` / `Paragraph`):**
  - **Paragraph Mode:** Meredupkan blok semantik yang tidak aktif (`<p>`, `<h2>`, `<li>`) menggunakan `--fx-dim-opacity` (`0.15–0.55`) sembari menjaga blok aktif tetap tajam.
  - **Line Mode:** Menghitung kotak batas (*bounding box*) baris visual secara dinamis melalui `Range.getClientRects()` (dihitung ulang melalui `ResizeObserver` dan setiap perubahan profil) untuk menyorot tepat satu baris visual aktif pada ukuran huruf atau lebar kolom apa pun.
  - **Navigasi Keyboard & Pointer Penuh:** `ArrowUp` / `ArrowDown`, `J` / `K` untuk berpindah baris/paragraf dengan *auto-scroll* halus, klik/hover mouse untuk memfokuskan, dan `Esc` untuk keluar dari Focus Mode atau Reader View.
- **Sandbox Teks/Tempel Lokal Tanpa Unggah (Tab Opsional):** Memungkinkan juri/peninjau menempelkan (*paste*) paragraf contoh mereka sendiri secara lokal di RAM browser untuk menguji *adaptive re-rendering* secara langsung tanpa mengunggah apa pun.

### Secara Eksplisit Di Luar Ruang Lingkup (Ditunda ke Build MV3 1–19 Des — JANGAN Dipalsukan)
- Injeksi Chrome Extension `manifest.json` sungguhan ke tab browser pihak ketiga eksternal.
- OCR untuk PDF hasil pindaian yang hanya berupa gambar (*image-only*).
- Ringkasan teks berbasis AI (*AI passage summarization*) atau panggilan API LLM eksternal apa pun.
- Akun pengguna cloud, layar login, atau database jarak jauh (*remote database*).

---

## 3. Skema Data (Harus Cocok Persis dengan Proposal Bagian 4.3)

```ts
export interface ReadingProfile {
  fontFamily: 'Arial' | 'Verdana' | 'Lexend' | 'OpenDyslexic'; // default: 'Lexend'
  fontSizePx: number;         // 14..24 px (default: 18; Rello et al., 2016)
  letterSpacingEm: number;    // 0.00..0.25 em (WCAG 1.4.12 floor: 0.12)
  wordSpacingEm: number;      // 0.00..0.40 em (WCAG 1.4.12 floor: 0.16)
  lineHeight: number;         // 1.2..2.2 (WCAG 1.4.12 floor: 1.5)
  paragraphSpacingEm: number; // 1.0..2.5 em (WCAG 1.4.12 floor: 2.0)
  maxWidthCh: number;         // 55..75 ch (BDA, 2023)
  themePreset: 'warm-cream' | 'soft-peach' | 'high-contrast-light' | 'soft-dark';
  focusMode: 'off' | 'line' | 'paragraph';
  dimOpacity: number;         // 0.15..0.55 (default: 0.25)
}
```

---

## 4. Arsitektur Informasi & Tampilan

Adaptasikan tata letak *left-sidebar + bento-canvas* yang ditentukan di `DESIGN.md` ke dalam 4 tampilan navigasi yang bersih (seluruh nama menu & label UI tetap dalam Bahasa Inggris):

1. **`Reader Studio` (Tampilan Aktif Default — Lencana: `3` sampel):**
   - **Bilah Utilitas Atas (*Top Utility Bar*):** Indikator preset aktif, tombol pil pengalih dokumen sintetis (`Web: BPJS Guide`, `PDF: DJP Circular`, `Scanned PDF`), tombol ubah mode tampilan (`Before / Split / After`), dan sakelar utama `Fokuslexia ON/OFF`.
   - **Panggung Bento Utama (*Main Bento Stage*):**
     - Kartu lebar utama: *Interactive Document Viewport* (tampilan *Before* Chrome bawaan yang padat vs. tampilan *After* Fokuslexia Reader View dengan Focus Mode aktif & bilah petunjuk keyboard `↑/↓ or J/K to move • Esc to exit`).
     - Kartu bento ringkas di samping/bawah: Kontrol Tipografi & Spasi Langsung (slider + preset + pilihan tema + pemilih Focus Mode) serta satu kartu gelap berkontras tinggi yang menampilkan **Live WCAG 1.4.12 Parameter Check & Active Pipeline (`Pipeline A: Shadow DOM` vs `Pipeline B: pdf-reader.html`)**.
2. **`Focus & Typography Lab`:**
   - Panel kontrol penuh khusus + kotak tempel teks lokal langsung (*live local paste box*) tempat pengguna dapat menempelkan teks apa pun secara lokal di RAM dan menguji semua slider WCAG, font, nuansa latar hangat, serta Focus Mode tingkat Baris/Paragraf.
3. **`PDF Fallback Demo`:**
   - Tampilan interaktif khusus untuk alur keputusan heuristik Module 5 (simulasi kepadatan teks `< 20 chars/page` & varians kolom `> 35%`) yang mendemonstrasikan baik PDF teks yang berhasil di-reflow dengan rapi maupun banner *fallback* PDF *scanned* non-pemblokir yang kembali dengan aman ke *native viewer*.
4. **`Architecture & Build Status`:**
   - Dasbor transparan yang ramah juri dan mencerminkan Proposal Tabel 4 & Bagian 5.3: memisahkan secara tegas antara **Completed Semifinal Artifacts** vs. **Planned Chrome MV3 Build (Dec 1–16)** vs. **3 Planned Final Day Tasks (Dec 19)**, ditambah ringkasan verifikasi Privasi 100% On-Device.

---

## 5. Tech Stack & Kebutuhan Deployment

- **Stack:** Vite + TypeScript + React (atau TypeScript/HTML/CSS ringan) dengan nol ketergantungan backend.
- **Font:** Muat `Lexend` dan `OpenDyslexic` secara lokal dari `/public/fonts/` (lisensi SIL OFL 1.1) dengan cadangan sistem (`Arial`, `Verdana`) sehingga aplikasi menghasilkan **nol panggilan CDN eksternal** saat demo maupun audit Chrome DevTools.
- **Styling:** CSS modular yang bersih dengan CSS Custom Properties `--fx-*` yang dilingkup ketat (*strictly scoped*) pada *Reading Surface*.
- **Siap GitHub Pages:** Konfigurasikan `vite.config.ts` dengan `base: '/Fokuslexia/'` (dan opsional alur kerja GitHub Actions `.github/workflows/deploy.yml`) agar `https://ezastrn.github.io/Fokuslexia/` dapat di-build dan berjalan bersih.

---

## 6. Alur Kerja Git & GitHub WAJIB (Push Setelah Setiap Aksi)

**INSTRUKSI KRITIS UNTUK AGEN CODING:**
Anda WAJIB menghubungkan proyek ini ke **`https://github.com/ezastrn/Fokuslexia`** serta melakukan **commit + push ke GitHub setelah SETIAP aksi/tonggak yang selesai**—JANGAN menumpuk seluruh pekerjaan menjadi satu commit akhir saja.

### Urutan Git Wajib
1. **Pengaturan Awal (Action 0):**
   - Verifikasi atau inisialisasi repositori git: `git init` (jika diperlukan) dan pastikan branch default adalah `main`.
   - Atur remote: `git remote get-url origin || git remote add origin https://github.com/ezastrn/Fokuslexia.git` (atau `git remote set-url origin https://github.com/ezastrn/Fokuslexia.git`).
   - Lakukan *pull*/*sync* secara aman jika remote sudah memiliki commit (`git fetch origin`).
2. **Push Setelah Setiap Aksi Atomik:** Setelah menyelesaikan setiap langkah logis di bawah ini, jalankan `npm run build` (verifikasi nol error TypeScript/build), lalu eksekusi:
   ```bash
   git add -A
   git commit -m "<type>(<scope>): <clear concise description>"
   git push -u origin main
   ```
   Ikuti irama commit per tonggak berikut (minimum; pesan commit tetap dalam Bahasa Inggris):
   - **Action 1:** `chore(init): scaffold Vite TypeScript app, PRD.md, DESIGN.md, and GitHub Pages config` -> **PUSH**
   - **Action 2:** `feat(design-system): implement monochrome/bento shell tokens, bundled OFL fonts, and WCAG CSS variables` -> **PUSH**
   - **Action 3:** `feat(profile): implement ReadingProfile schema, localStorage persistence, presets, and WCAG 1.4.12 validator` -> **PUSH**
   - **Action 4:** `feat(samples): add synthetic Indonesian BPJS web article, DJP text PDF, and scanned PDF fallback fixtures` -> **PUSH**
   - **Action 5:** `feat(reader): build Before/Split/After Reader Studio and Module 5 graceful fallback banner` -> **PUSH**
   - **Action 6:** `feat(focus-mode): implement Paragraph Mode and Range.getClientRects() + ResizeObserver Line Mode with keyboard nav` -> **PUSH**
   - **Action 7:** `feat(views): complete Typography Lab, PDF Fallback Demo, and transparent Architecture & Status views` -> **PUSH**
   - **Action 8:** `docs(readme): add full README.md with setup instructions, honest prototype status, third-party licenses, and AI disclosure` -> **PUSH**
   - **Action 9:** `chore(qa): run antislop Delivery Gate audit, fix accessibility/contrast issues, and verify production build` -> **PUSH**
3. **Penanganan Kegagalan:** Jika `git push` gagal karena autentikasi atau konflik *non-fast-forward*, berhenti segera, laporkan pesan error persisnya dengan jelas kepada pengguna, dan JANGAN pernah melakukan *force-push* (`git push --force` dilarang).

---

## 7. Kriteria Penerimaan & Daftar Periksa Demo Video 1080p

Prototipe dinyatakan selesai HANYA JIKA seluruh poin berikut lulus:
- [ ] `npm run build` berhasil dengan 0 error TypeScript dan 0 error konsol.
- [ ] Tab Network Chrome DevTools menunjukkan **0 permintaan API/font pihak ketiga eksternal** setelah pemuatan halaman awal.
- [ ] Seluruh 4 tampilan pas secara rapi pada resolusi `1920x1080` (resolusi perekaman 1080p) tanpa *horizontal overflow* atau teks yang tumpang tindih.
- [ ] Berpindah preset (`Dyslexia Spacing`, `ADHD Focus`, `Warm Low-Glare`) memperbarui *Reading Surface* secara instan.
- [ ] *Line Mode* dan *Paragraph Mode* merespons mulus terhadap tombol `↑/↓`, `J/K`, klik mouse, dan `Esc`, serta *Line Mode* menghitung ulang secara akurat ketika mengubah ukuran font (`14px` -> `24px`) atau lebar baris (`55ch` -> `75ch`).
- [ ] Memilih sampel *Scanned PDF* secara konsisten menampilkan banner *fallback* non-pemblokir Module 5 dan kembali dengan bersih ke *native viewer* saat diklik.
- [ ] Setiap teks UI menggunakan Bahasa Inggris, lencana transparansi prototipe terlihat jelas, nol metrik palsu, dan seluruh commit telah di-push ke `https://github.com/ezastrn/Fokuslexia`.
