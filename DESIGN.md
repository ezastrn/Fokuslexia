# DESIGN.md — Arahan Visual & Sistem Aksesibilitas untuk Fokuslexia

File ini menyediakan arahan visual eksplisit yang dibutuhkan oleh `antislop` (`/antislop-ui` dan `/antislop-human`). Ikuti token warna, proporsi tata letak, dan batasan aksesibilitas berikut secara ketat. Seluruh teks antarmuka (*UI copy*) di dalam sistem wajib tetap menggunakan Bahasa Inggris sesuai aturan STACK 2026.

---

## 1. Konsep Visual: Sistem Bento Tenang Dua Lapisan (*Dual-Layer Calm Bento System*)

Antarmuka ini mengambil inspirasi struktural dari dasbor bento modern berkontras tinggi (bingkai navigasi abu-abu arang gelap yang memeluk ruang kerja terang bersudut membulat dengan kartu modular putih tajam, aksen mikro kuning-limau dan lavender lembut, serta satu kartu telemetri gelap berkontras tinggi)—**yang diadaptasi secara ketat untuk ergonomi neurodivergen (disleksia & ADHD)**:

1. **Lapisan 1 — Control Shell (Kerangka Ruang Kerja):** Tata letak bento minimalis yang rapi dan tegas dengan hierarki spasial yang jelas agar pengguna dengan ADHD tidak pernah menghadapi menu yang berantakan atau dropdown bertingkat.
2. **Lapisan 2 — Active Reading Surface (Panggung Baca):** Kanvas baca yang benar-benar tenang, bebas silau, dan berbasis bukti yang diatur oleh pedoman WCAG 2.2 SC 1.4.12 serta BDA (2023). Aksen kerangka yang cerah (`lime`, `lavender`) TIDAK BOLEH PERNAH muncul di dalam area teks bacaan.

---

## 2. Token Warna

### Token Kerangka & Navigasi (*Shell & Navigation Tokens* — Diadaptasi dari Tata Letak Referensi)
| Token | Hex | Penggunaan |
| :--- | :--- | :--- |
| `--shell-frame` | `#18191C` | Kontainer luar aplikasi & latar belakang sidebar kiri tetap |
| `--shell-surface-dark` | `#222428` | Kartu sorotan gelap (Kartu Kepatuhan WCAG / Status Pipeline) |
| `--shell-canvas` | `#F2F3F5` | Latar belakang ruang kerja utama membulat (`border-radius: 28px`) |
| `--shell-card` | `#FFFFFF` | Kartu bento utama (Kontrol, Viewport Dokumen, Preset) |
| `--shell-border` | `#E4E6EB` | Garis tepi struktural tipis 1px pada kartu terang |
| `--shell-text-primary` | `#141518` | Judul, label, dan teks pil aktif pada permukaan terang |
| `--shell-text-muted` | `#5F636E` | Keterangan sekunder dan metadata pada permukaan terang (kontras `>= 4.5:1`) |
| `--shell-nav-text` | `#C7CBD4` | Label navigasi sidebar tidak aktif di atas `#18191C` (kontras `>= 10:1`) |
| `--accent-lime` | `#D7F561` | Lencana mikro aktif, pil status WCAG PASS, latar kartu Privasi Lokal di kiri bawah (dipasangkan HANYA dengan teks gelap `#141518` — jangan pernah teks putih!) |
| `--accent-lavender` | `#C5B8FF` | Tag aktif sekunder, sorotan indikator Focus Mode (dipasangkan HANYA dengan teks gelap `#141518`) |

### Token Tema Permukaan Baca (*Reading Surface Theme Tokens* — Berbasis Bukti: Rello & Bigham, 2017; BDA, 2023)
| Preset Tema | Latar Belakang (`--fx-bg`) | Teks Utama (`--fx-fg`) | Garis Fokus Aktif | Rasio Kontras |
| :--- | :--- | :--- | :--- | :--- |
| `warm-cream` (Default) | `#FBF7EE` | `#1E1D1A` | `#18191C` (aksen kiri `3px`) | `> 14:1` (AAA) |
| `soft-peach` | `#FDEEE2` | `#1F1B18` | `#18191C` (aksen kiri `3px`) | `> 13:1` (AAA) |
| `high-contrast-light` | `#FFFFFF` | `#111111` | `#111111` (aksen kiri `3px`) | `> 18:1` (AAA) |
| `soft-dark` | `#1E1F24` | `#EAECEF` | `#D7F561` (aksen kiri `3px`) | `> 13:1` (AAA) |

---

## 3. Arsitektur Tata Letak (Target Utama `1920x1080`)

Replikasi proporsi bersih dari tata letak bento referensi:
- **Bingkai Luar (*Outer Frame*):** Kontainer `#18191C` penuh satu *viewport* dengan *padding* luar `12px` (`min-height: 100vh`).
- **Sidebar Kiri (lebar tetap `240px` pada desktop, *drawer* lipat pada layar sempit):**
  - **Logo Atas (*Top Brand Mark*):** Ikon geometris Fokuslexia yang minimalis + *wordmark* (`Fokuslexia`) berwarna putih, ditambah tag mono halus `v0.1 Prototype`.
  - **Tumpukan Navigasi Utama (4 item):**
    - Item aktif dirender sebagai pil `#FFFFFF` lebar penuh (`border-radius: 999px`) dengan teks semibold `#141518` serta lencana angka bulat `#D7F561` opsional (misalnya `3` untuk dokumen sampel).
    - Item tidak aktif menggunakan ikon garis bersih + teks `#C7CBD4` dengan status `:hover` dan `:focus-visible` yang jelas.
  - **Kartu Info Bawah (Menggantikan `"Upgrade to Pro"`):** Kartu membulat `#D7F561` (`border-radius: 20px`) berjudul **`"100% Free & Local"`** dengan teks ringkas (*`"Zero server upload. All reading profiles stay on your device."`*) dan tombol pil gelap `#18191C` bertuliskan **`Inspect Privacy`** yang membuka ringkasan arsitektur *zero-network*. **Dilarang keras memakai visual *paid/pro upgrade* atau ilustrasi roket.**
- **Ruang Kerja Utama Kanan (`flex: 1`, `#F2F3F5`, `border-radius: 28px`, `padding: 24px 28px`):**
  - **Bilah Utilitas Atas (tinggi `56px`):**
    - Kiri: Lencana Profil Aktif + Pil Transparansi Prototipe (`Interactive UI Prototype • MV3 Build Dec 1–16`).
    - Kanan: Pemilih pil putih membulat bersih untuk mengganti contoh dokumen sintetis (`BPJS Web`, `DJP PDF`, `Scanned PDF`) + tombol bulat bantuan pintasan keyboard.
  - **Header Halaman:** Judul tebal tajam `28px` (misalnya `Reader Studio`) dengan subjudul faktual satu baris dan kontrol tersegmentasi rata kanan (`Before` | `Split` | `After`).
  - **Grid Konten Bento (CSS Grid responsif 12-kolom, celah `16px`):**
    - **Kolom Kiri/Utama (8 kolom):** Kartu Bento `#FFFFFF` utama (`border-radius: 22px`) yang memuat **Document Stage** interaktif (tampilan *Before* yang padat vs. *After* Fokuslexia Reader View dengan Focus Mode aktif).
    - **Kolom Kanan (4 kolom, kartu bertumpuk):**
      1. **Kartu A (`#FFFFFF`):** Quick Presets (3 pil tajam yang dapat dipilih) + Slider Tipografi & Spasi (font, ukuran, spasi huruf/kata, tinggi baris, lebar baris) + Pilihan Warna Tema (*Theme Swatches*) + Sakelar Focus Mode (`Off / Line / Paragraph`).
      2. **Kartu B (`#222428` Kartu Kontras Gelap):** **`Live WCAG 1.4.12 & Pipeline Monitor`** — mencerminkan kartu gelap kanan-bawah pada tata letak referensi, menampilkan telemetri deterministik nyata (BUKAN metrik pengguna palsu): pipeline aktif (`Pipeline A: Shadow DOM` atau `Pipeline B: pdf-reader.html`), lencana lulus WCAG 1.4.12 secara langsung (`Line >= 1.5x`, `Letter >= 0.12em`, `Word >= 0.16em`, `Width 55–75ch`), dan jumlah permintaan jaringan keluar (`0 External Requests`).

---

## 4. Sistem Tipografi

- **Font UI Kerangka (*Shell UI Font*):** `Inter` / sans-serif bersih sistem (`-apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif`). *Tracking* rapat (`-0.02em`) pada judul tampilan `24–28px`, label UI `14px`, angka tabular (`font-variant-numeric: tabular-nums`) pada seluruh pembacaan nilai slider dan nilai WCAG.
- **Font Permukaan Baca (*Reader Surface Fonts* — Dibundel lokal di `/public/fonts/`, SIL OFL 1.1):**
  - `Lexend` (Default)
  - `OpenDyslexic`
  - `Arial` (sistem)
  - `Verdana` (sistem)
- **Ergonomi Baca Ketat:** Hanya rata kiri (`text-align: left`)—jangan pernah menggunakan rata kanan-kiri (*justified text*) di dalam *Reading Surface*. Terapkan `max-width: var(--fx-max-width-ch)` yang diposisikan rapi di tengah kartu pembaca.

---

## 5. Aturan Interaksi, Focus Mode & Aksesibilitas (`/antislop-human`)

- **Visibilitas Fokus Berbasis Keyboard (*Keyboard-First Focus Visibility*):** Setiap kontrol interaktif (navigasi sidebar, preset, slider, tombol) WAJIB memiliki garis tepi `:focus-visible` `2px solid` berkontras tinggi dengan *offset* `2px`.
- **Visual Focus Mode:**
  - Blok yang tidak aktif bertransisi halus menuju opasitas `var(--fx-dim-opacity)` (`0.15–0.55`).
  - *Active Paragraph* mendapat bilah indikator kiri tajam (`3px`) dan elevasi halus tanpa menggeser geometri tata letak (nol loncatan tata letak / *zero layout jump*!).
  - *Active Line Mode* menggambar pita sorotan (*spotlight band*) yang tidak mengganggu dan sejajar dengan koordinat `Range.getClientRects()` serta langsung diperbarui saat ukuran jendela berubah (`ResizeObserver`) atau slider digeser.
  - Bilah footer ringkas yang tetap terlihat di bagian bawah area pembaca menampilkan kontrol keyboard: `↑/↓ or J/K: Move • Esc: Exit Focus`.
- **Graceful Fallback Banner (Module 5):** Pemberitahuan berbingkai dengan kejelasan tinggi di dalam bingkai dokumen (tanpa modal peringatan merah yang mengejutkan) berisi penjelasan lugas dan satu tombol utama sekali klik: `Return to Native PDF Viewer`.
- **Disiplin Gerak (*Motion Discipline*):** Hanya transisi halus dan cepat (`150ms ease-out`); hormati `@media (prefers-reduced-motion: reduce)` dengan langsung menonaktifkan *smooth scroll* dan transisi.

---

## 6. Batasan Anti-Slop (Dilarang Keras)

- DILARANG menggunakan ikon kilau/bintang AI (*sparkle/star icons*), bayangan berpendar neon (*neon glow shadows*), spam buram *glassmorphism*, atau gradien pelangi.
- DILARANG menggunakan grafik palsu, persentase palsu, atau teks *placeholder* `"Lorem ipsum"`—gunakan teks layanan publik Indonesia sintetis yang realistis (BPJS/DJP) serta teks UI Bahasa Inggris yang faktual.
- DILARANG menampilkan `"Upgrade to Pro"`, tingkatan harga (*pricing tiers*), atau avatar/email pengguna palsu seperti `bennet02@gmail.com` dari gambar referensi.
- DILARANG membuat submenu bertingkat yang berantakan; pastikan setiap kontrol utama langsung terlihat dan mudah dipindai dalam sekali pandang.
