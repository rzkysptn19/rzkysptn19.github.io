# DESIGN.md

Panduan arah desain resmi untuk web portofolio Rizky Septian Anggara Putra Nawarsyah.

## 1. Identity & Audience
- **Produk:** Portofolio karir personal untuk pelamar kerja lulusan baru S1 Rekayasa Sistem Komputer (INSTIKI) & Alumni TKJ SMK Negeri 1 Denpasar.
- **Audiens:** Technical Recruiter, IT Operations Lead, dan Engineering Manager.
- **Karakter Visual:** Tenang, langsung ke bukti teknis, jujur, dan terstruktur layaknya dokumentasi rekayasa sistem komputer.
- **Design Read:** Technical Career Portfolio for Technical Recruiters and IT Leads, in an engineering-ledger dark style, dial `ENERGY 2 / RHYTHM 3 / MOTION 1`.

## 2. Three Dials
- **ENERGY: 2 (Balanced):** Hero berwibawa dengan tipografi tegas dan ringkasan metrik faktual tanpa hiasan glow atau partikel berlebihan.
- **RHYTHM: 3 (Varied):** Komposisi antar-seksi sengaja dibedakan agar tidak mengulang pola kartu seragam:
  - Hero: Editorial headline + metric summary strip + icon-only contact dock.
  - Tentang (01): Split 5/7 profile specification ledger + narasi + 3 pilar teks terbuka (tanpa kotak glow).
  - Perjalanan (02): Tabbed timeline ledger bertulang kiri vertikal.
  - Sertifikasi (03): Grid 3 kolom dokumen dengan pratinjau Lightbox gambar asli.
  - Keahlian (04): Matriks 3 jalur transparan (Fondasi Dasar, Jaringan & IoT, Peta Belajar Aktif).
  - Proyek (05): 2 kartu studi kasus unggulan dengan efek spotlight eksklusif sebagai titik fokus visual utama halaman.
  - Nilai Kerja (06): Daftar poin editorial 2x2 bersekat tipis (`divide-y` / flat border) untuk memutus pengulangan kartu.
  - Kontak (07): Panel tunggal formulir terpusat dengan kirim otomatis ke WhatsApp dan Gmail.
- **MOTION: 1 (Calm):** Transisi hover dan fokus ring halus (`0.2s`), tanpa `animate-pulse` berulang, dan seluruh transisi dimatikan otomatis saat `prefers-reduced-motion: reduce`.

## 3. Palette & Hierarchy (R-29, R-25, R-31)
- **Alasan Dark Mode (R-21):** Target audiens berasal dari dunia engineering/NOC/embedded systems di mana keterbacaan angka teknis dan log malam hari lebih nyaman pada kanvas gelap berlatar rendah silau.
- **2 Core Neutrals + 1 Deliberate Accent (R-29):**
  - Core Background: `#080b11` (kanvas utama).
  - Core Elevated Surface: `#0f1420` (permukaan kartu, modal, dan form), dengan sub-permukaan `#141b2a` hanya di dalam panel sekunder.
  - Teks Utama & Sekunder: `#f8fafc` (`slate-50`), `#cbd5e1` (`slate-300`), dan `#94a3b8` (`slate-400`, rasio > 7:1 terhadap `#080b11` dan `#0f1420`). Menghindari `#64748b` untuk teks baca karena gagal ambang normal WCAG AA 4.5:1.
  - Primary Accent: Cyan `#22d3ee` / `#06b6d4` (khusus aksi utama, tab aktif, dan tautan fokus).
  - Semantik Fungsional Terbatas: Emerald (`#10b981` + teks gelap `#020617` agar lolos kontras 7.95:1) khusus untuk tombol kanal WhatsApp; Amber (`#fcd34d`) khusus untuk penanda status `Sedang Dipelajari` pada peta belajar.

## 4. Typography, Radii, Elevation & Icons (R-04, R-06, R-10, R-11, R-12, R-13)
- **Tipografi (R-06):** `Inter` untuk kenyamanan membaca paragraf berbahasa Indonesia; `JetBrains Mono` khusus untuk identifier teknis nyata (nomor kredensial sertifikat `RAcs-4wUY`, `JP3T-4wNo`, `IGN/SKT-001/XII/2024`, serta tag teknologi). Heading seksi menggunakan kalimat normal/title-case yang jelas tanpa wide-tracking all-caps AI eyebrow.
- **Elevation & Blur (R-10, R-12, R-13):** Efek `backdrop-blur` dibatasi maksimal 1 jenis permukaan (overlay modal saja); tidak ada `ambient-dot-grid` maupun radial orb blur di belakang hero; efek hover spotlight (`SpotlightCard`) dibatasi secara eksklusif pada 2 kartu Proyek Utama.
- **Border Radius (R-11):** Konsisten memakai `rounded-md` (tag kecil), `rounded-lg` (tombol, input, badge), dan `rounded-xl` (kartu dan modal), tanpa menjadikan seluruh elemen kapsul penuh (`rounded-full`).
- **Icons (R-04, R-08):** Menggunakan Lucide React SVG dengan ketebalan seragam untuk menjaga kekompakan ikon fungsional (`16px-20px`), seluruhnya disertai `aria-hidden="true"` bila berpasangan dengan teks/label, dan hanya memakai `ArrowRight` pada CTA utama Hero (`Lihat Proyek Utama`) serta `ExternalLink` untuk tautan keluar situs.
