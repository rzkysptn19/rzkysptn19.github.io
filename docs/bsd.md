# BACKEND SCHEMA & CLIENT DISPATCH DOCUMENTATION (BSD)
# Web Portofolio Karir - Rizky Septian
================================================================================
STATUS DOKUMEN : AKTIF & TERVERIFIKASI (Stateless Architecture)
================================================================================

## 1. MODEL DATA STATIS (`data/portfolio-data.ts`)
Aplikasi berjalan 100% *stateless* tanpa server database atau portal `/admin`:
- `personal`: Nama, role, lokasi, email, GitHub, LinkedIn, nomor WhatsApp (`62895401589762`).
- `about`: Narasi ringkas dan `quickInfo`.
- `projects`: 2 objek `ProjectItem` (`smart-composter`, `omnibrass-erp-pos`) dengan field `developmentApproach`, `honestyNote`, dan `caseStudy` lengkap (`implementationNotes` per proyek).
- `experience` & `education`: Riwayat magang 104 hari PT. Ibinet dan pendidikan INSTIKI / SMKN 1 Denpasar.
- `certificates`: 3 sertifikat beserta `imageUrl`, `imageWidth`, dan `imageHeight` terukur.
- `skills.groups`: 3 kelompok `SkillGroup` (`Fondasi Web & Pemrograman`, `Jaringan Komputer, Hardware & IoT`, dan `Sedang Dipelajari`).
- `engineeringValues`: 4 pilar nilai kerja untuk bagian `#value`.

## 2. PENGIRIMAN FORMULIR KONTAK (`InquirySection.tsx`)
Formulir tidak lagi menyimpan ke basis data lokal; input divalidasi di sisi klien dan langsung diteruskan ke URL `https://wa.me/62895401589762?text=...` atau `https://mail.google.com/mail/?view=cm&fs=1&to=...` disertai fallback salin clipboard dan tautan `mailto:`.
