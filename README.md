# Portofolio Karir - Rizky Septian Anggara Putra Nawarsyah

Website portofolio karir pribadi untuk pelamar kerja Fresh Graduate S1 Rekayasa Sistem Komputer (INSTIKI) dan Alumni TKJ SMK Negeri 1 Denpasar. Dibangun menggunakan Next.js 14 (App Router), TypeScript, Tailwind CSS, dan data statis terpusat (SSOT) tanpa ketergantungan basis data eksternal.

## Fitur Utama

- **Identitas Browser Khusus:** Favicon vektor `RS` (`app/icon.svg` dan `app/favicon.ico`) serta metadata SEO yang jujur sesuai kompetensi nyata.
- **Hero & Akses Kontak Cepat:** Status ketersediaan kerja, salin email satu klik, metrik nyata (`2 Proyek Utama`, `3 Sertifikasi & Magang`, `S1 RSK`), serta bar ikon menuju WhatsApp (`62895401589762`), LinkedIn, GitHub, dan Email.
- **Riwayat Pendidikan & Magang:** Tab interaktif dengan dukungan penuh ARIA Tabs dan navigasi keyboard (`ArrowLeft`, `ArrowRight`, `Home`, `End`).
- **Sertifikasi & Pratinjau Gambar:** Menampilkan sertifikat Certiport IT Specialist Networking (`RAcs-4wUY`), IC3 GS6 Level 1 (`JP3T-4wNo`), dan Magang Kerja 104 Hari PT. Ibinet Global Nusatindo (`IGN/SKT-001/XII/2024`) lengkap dengan modal Lightbox gambar asli dan focus trap keyboard (`Escape`).
- **Keahlian & Peta Belajar Transparan:** Memisahkan fondasi pemrograman dasar (PHP, MySQL, JavaScript, Python, Laravel), kompetensi jaringan/hardware/IoT (TCP/IP, ESP32, Helpdesk OMC), serta stack modern yang sedang dipelajari dari proyek OmniBrass (Next.js, TypeScript, React, Tailwind CSS, Prisma ORM).
- **2 Studi Kasus Proyek Utama:**
  1. Smart Komposter Web: Monitoring, Kontrol & Edukasi IoT Berbasis ESP32 (Tugas Akhir S1).
  2. OmniBrass: Sistem Operasional Terpadu Retail POS, Inventory & Smart HRM untuk Home Brass Bali (System Design & Field QA dengan implementasi berbantuan AI).
- **Formulir Auto-Compose WhatsApp & Gmail:** Ketik pesan satu kali di form kontak, lalu kirim langsung ke WhatsApp atau Gmail Web Compose dengan isi pesan otomatis tersalin ke clipboard sebagai cadangan.

## Tumpukan Teknologi

- **Framework:** Next.js 14 (App Router), React 18, TypeScript
- **Styling:** Tailwind CSS v3.4, CSS Custom Properties, Inter & JetBrains Mono
- **Ikon:** Lucide React (`aria-hidden="true"` untuk ikon dekoratif)
- **Desain & Aksesibilitas:** Dark mode modern dengan tema *Engineering*, navigasi ramah keyboard (aksesibel), serta transisi halus yang nyaman dibaca.

## Menjalankan di Komputer Lokal

1. Pastikan Node.js 18+ dan npm 9+ sudah terpasang.
2. Instal dependensi:
   ```bash
   npm install
   ```
3. Jalankan server pengembangan:
   ```bash
   npm run dev
   ```
4. Buka `http://localhost:3000` di browser.

## Build Produksi & Deploy

Proyek bersifat *stateless* (tanpa database atau server runtime khusus) sehingga dapat di-build dan di-deploy langsung ke Vercel, Netlify, atau Node.js VPS:

```bash
npm run build
npm run start
```

Untuk deployment ke **Vercel**, hubungkan repositori GitHub Anda ke proyek Vercel dan jalankan deployment tanpa konfigurasi variabel environment database apa pun.

## Lisensi

Hak cipta (c) 2026 Rizky Septian Anggara Putra Nawarsyah. All rights reserved.
