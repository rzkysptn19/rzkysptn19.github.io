# PRODUCT REQUIREMENTS DOCUMENT (PRD)
# Web Portofolio Karir - Rizky Septian
================================================================================
STATUS DOKUMEN : AKTIF & TERVERIFIKASI
TARGET STACK   : Next.js 14 (App Router, TypeScript) + Tailwind CSS + Static SSOT
TARGET THEME   : Engineering Ledger Dark Mode (DESIGN.md: ENERGY 2 / RHYTHM 3 / MOTION 1)
TUJUAN UTAMA   : Rekrutmen Fresh Graduate S1 RSK (Web Dasar, IoT & Jaringan)
HAK CIPTA      : 100% Hak Milik Rizky Septian Anggara Putra Nawarsyah
================================================================================

## ZONA ATAS: BLUEPRINT PRODUK

### 1. Problem Statement & Visi Produk
- **Problem Statement:** Portofolio pelamar kerja fresh graduate harus jujur, dapat dipertanggungjawabkan saat wawancara teknis, menampilkan bukti dokumen asli, dan memudahkan rekruter menghubungi kandidat tanpa form rumit.
- **Visi Produk:** Menyajikan profil karir otentik Rizky Septian yang memadukan kompetensi jaringan komputer (TKJ SMKN 1 Denpasar, Certiport Networking, Magang OMC 104 hari), integrasi IoT ESP32 & dasar pemrograman web (Tugas Akhir Smart Komposter), serta keterbukaan terhadap peran analisis bisnis pada proyek OmniBrass.

### 2. Ruang Lingkup Sistem (Scope of Work)
- **Single Source of Truth (SSOT):** Data terpusat di `data/portfolio-data.ts`.
- **Navigasi & Aksesibilitas:** Skip link (`#main-content`), Active Scroll Spy Navbar, drawer mobile dengan tombol Escape, ARIA Tabs pada Journey & CaseStudyModal, serta focus trap modal.
- **Hero Section:** Identitas, ketersediaan kerja, quick-copy email, CTA proyek/pesan (tombol Unduh CV ditunda hingga berkas PDF tersedia), metrik faktual (`2 Proyek Utama`, `3 Sertifikasi & Magang`, `S1 RSK`), serta 4 tombol ikon (WhatsApp `62895401589762`, LinkedIn, GitHub, Email).
- **Sertifikasi:** Menampilkan Certiport ITS Networking (`RAcs-4wUY`, 6 Des 2025), Certiport IC3 GS6 Level 1 (`JP3T-4wNo`, 29 Okt 2025), dan Magang Kerja 104 Hari PT. Ibinet (`IGN/SKT-001/XII/2024`, 28 Des 2024) dengan modal pratinjau gambar `.png` di `public/certificates/`.
- **Keahlian & Peta Belajar:** Fondasi Web & Pemrograman (Dasar), Jaringan/Hardware/IoT, dan Sedang Dipelajari (Learning Roadmap).
- **2 Proyek Utama:** Smart Komposter Web (ESP32) dan OmniBrass (Home Brass Bali).
- **Kontak Langsung (`InquirySection.tsx`):** Auto-compose dan auto-copy pesan ke WhatsApp (`wa.me/62895401589762`) dan Gmail (`rzky13579@gmail.com`).
