# LOG REVISI ARSITEKTUR & OPTIMASI UI/UX PORTOFOLIO
================================================================================
STATUS   : [SELESAI DITERAPKAN & TERVERIFIKASI PRODUCTION BUILD PASS]
TANGGAL  : 2026-11-28
ROLE     : AppArchitect (Lead Systems Architect & Full-Stack Mentor)
CLIENT   : Rizky Septian Anggara Putra Nawarsyah
WORKSPACE: d:\Portofolio
================================================================================

## 1. INTISARI & BUKTI EMPIRIS REKAYASA SISTEM (PENGALAMAN MAGANG MBKM)

1. **Kecepatan Adaptasi Sangat Cepat (Ultra-Fast Ramp-Up Speed ≤ 1 Minggu):**
   - Mampu memahami arsitektur dan menguasai domain sistem baru dalam waktu ≤ 7 hari hingga dapat menangani sistem secara mandiri tanpa supervisi intensif harian.
2. **Kapasitas Multi-Sistem & Otonomi Penuh (High Autonomy & Ownership):**
   - Dipercaya memegang 4 proyek industri yang berbeda selama 4 bulan magang MBKM di PT. Ibinet Global Nusatindo, dengan porsi dan akuntabilitas kerja operasional setara karyawan tetap.
3. **Kepemimpinan Teknis & Mentorship (Peer Mentoring & Knowledge Transfer):**
   - Dipercaya pihak manajemen industri untuk melatih, membimbing, dan mengarahkan sesama rekan magang (*intern peer onboarding*).

---

## 2. DETAIL PERUBAHAN YANG TELAH DILAKUKAN

### A. Tampilan Mobile Kartu Proyek (`components/public/ProjectsGrid.tsx`)
- Mengubah kontainer pratinjau dari `aspect-video` (yang menghasilkan tinggi kerdil ~190px di ponsel) menjadi `min-h-[220px] sm:min-h-[210px] sm:aspect-video`.
- Menyempurnakan tipografi kartu fallback arsitektur: padding proporsional (`p-4 sm:p-5`), ikon seimbang (`h-11 w-11 sm:h-12 sm:w-12`), dan teks deskripsi ber-leading nyaman sehingga bebas dari kesan gepeng atau terpotong.
- Memperbaiki tata letak *tech stack tags*: mengganti `gap-1.5 px-2 py-0.5` menjadi `gap-2 px-2.5 py-1 text-xs border border-slate-700/60 bg-slate-800/50 rounded-md text-slate-300 font-mono font-medium`. Setiap tag kini memiliki batas visual yang tegas (*bounding box*), tidak saling menempel, dan bernapas lega.

### B. Nilai Jual Hero Metric Strip (`components/public/Hero.tsx`)
- Mengganti angka mentah pemula `[2 Proyek Utama] | [3 Sertifikasi & Magang] | [S.Kom.]` dengan Opsi A yang disetujui:
  - Kolom 1: **4 Bulan** | Magang OMC / ISP
  - Kolom 2: **Hardware to Cloud** | ESP32 & Web Platform
  - Kolom 3: **S.Kom. (RSK)** | Rekayasa Sistem Komputer
- Desain tipografi responsif: `text-sm sm:text-lg md:text-xl font-extrabold` pada teks panjang ("Hardware to Cloud") agar tidak terjadi patahan canggung (*awkward line-break*) pada layar ponsel 360px.

### C. Pembaruan Data Pengalaman Industri & Engineering Values (`data/portfolio-data.ts`)
- **PT. Ibinet Global Nusatindo (Experience):** Memasukkan poin pencapaian nyata:
  - Penanganan mandiri 4 proyek industri berbeda dengan ramp-up time ≤ 1 minggu per proyek.
  - Tanggung jawab teknis operasional setara staf tetap dalam pemeliharaan backbone jaringan ISP.
  - Kepercayaan manajemen untuk melatih dan membimbing sesama rekan magang (*peer onboarding & mentoring*).
- **Engineering Values (Adaptif, Terstruktur & Terus Bertumbuh):** Memasukkan bukti empiris adaptabilitas kilat ≤ 1 minggu memegang proyek industri dan membimbing rekan tim.

### D. Human-Crafted Form & Format Pesan Alami (`components/public/InquirySection.tsx`)
- **Format Pesan WhatsApp:** Menghapus format kaku titik dua (`Nama / Instansi: ...`, `Pesan: ...`). Diganti format percakapan alami yang santun dan profesional:
  `Halo Rizky Septian, perkenalkan saya *[Nama]* ([Kontak]). Saya melihat portofolio Anda dan ingin berdiskusi terkait: "[Pesan]". Terima kasih!`
- **Format Pesan Gmail:** Menggunakan format surat korespondensi profesional:
  `Halo Rizky Septian, Perkenalkan saya [Nama]. Melalui portofolio Anda, saya ingin menyampaikan pesan berikut: [Pesan]. Kontak: [Kontak]. Salam hormat, [Nama].`
- **Pembersihan UI Form:**
  - Menyederhanakan deskripsi form menjadi singkat dan percaya diri (tanpa penjelasan teknis mekanisme clipboard).
  - Mengeliminasi tumpukan 3 tombol pasca-kirim yang membingungkan. Menggantinya dengan status indikator hijau yang tenang (*calm state*), 1 tombol "Buka Ulang", dan tombol "Salin Pesan" yang minimalis.

---

## 3. HASIL VERIFIKASI PRODUKSI
- **Build Engine:** Next.js 14.2.35 (App Router).
- **Hasil:** `✓ Compiled successfully`, `✓ Generating static pages (4/4)`.
- **Status:** PASS (0 Error, 0 Warning).
================================================================================
