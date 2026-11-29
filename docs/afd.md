# APP FLOW DOCUMENTATION (AFD)
# Web Portofolio Karir - Rizky Septian
================================================================================
STATUS DOKUMEN : AKTIF & TERVERIFIKASI
FOKUS          : Alur Pengunjung / Rekruter & State Transitions
================================================================================

## 1. ALUR PENGGUNA END-TO-END

1. **Eksplorasi Hero & Akses Cepat:**
   - Pengunjung melihat identitas, tagline, metrik (`2 Proyek Utama`, `3 Sertifikasi & Magang`, `S1 RSK`), menyalin email atau menekan ikon WhatsApp/LinkedIn/GitHub/Email.
2. **Inspeksi Riwayat (Journey):**
   - Switcher tab ARIA (`Pendidikan` vs `Pengalaman Magang`) mendukung klik serta tombol panah keyboard.
3. **Verifikasi Sertifikat (Certificates):**
   - Klik `Lihat Sertifikat` -> Modal Lightbox terbuka dengan focus trap -> lihat gambar `.png` asli -> tekan `Escape` atau tombol `Tutup` -> fokus kembali ke tombol pemicu.
4. **Pendalaman Studi Kasus (Projects & Modal):**
   - Klik `Lihat Detail Arsitektur & Studi Kasus` -> Switcher 3 tab (`Problem & Fitur`, `Arsitektur Sistem`, `Tantangan & Hasil`) -> klik `Diskusikan Proyek Ini` -> otomatis menutup modal, menggulir ke `#contact`, dan mengisi pesan form via event `prefill-contact`.
5. **Pengiriman Pesan Auto-Compose (`InquirySection`):**
   - Rekruter mengisi `Nama` & `Pesan` -> klik `Kirim via WhatsApp` atau `Kirim via Gmail` -> validasi input (fokus otomatis ke input error bila kurang) -> salin pesan ke clipboard -> buka WhatsApp Web atau Gmail Compose dengan isi pesan terisi penuh.
