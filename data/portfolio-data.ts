// Data portofolio terpusat berbasis informasi nyata pengembang.

export interface CaseStudyFeature {
  title: string;
  description: string;
}

export interface CaseStudyStep {
  title: string;
  description: string;
}

export interface CaseStudyChallenge {
  title: string;
  description: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  subtitle: string;
  slug: string;
  category: "fullstack" | "iot";
  roleLabel: string;
  badges: string[];
  developmentApproach?: "HAND_CODED" | "AI_ASSISTED";
  honestyNote?: string;
  summary: string;
  description?: string;
  techStack: string[];
  status: "PRODUCTION_READY" | "FULLSTACK_APP" | "OPEN_SOURCE";
  repoUrl?: string;
  demoUrl?: string;
  demoLabel?: string;
  demoVideoUrl?: string;
  demoVideoLabel?: string;
  imageUrl?: string;
  imageAlt?: string;
  imageCaption?: string;
  caseStudy: {
    problem: string;
    features: CaseStudyFeature[];
    systemWorkflow: CaseStudyStep[];
    challenges: CaseStudyChallenge[];
    results: string;
    keyFeatures?: string[];
    architecture?: string;
    challengesSol?: string;
    metricsResult?: string;
    implementationNotes?: string[];
  };
}

export interface ExperienceItem {
  role: string;
  company: string;
  period: string;
  contract: string;
  achievements: string[];
  skills: string[];
  certificateId?: string;
}

export interface EducationItem {
  institution: string;
  degree: string;
  period: string;
  description: string;
  competencies: string[];
}

export interface CertificateItem {
  title: string;
  issuer: string;
  date: string;
  credentialId: string;
  url: string;
  imageUrl: string;
  imageWidth: number;
  imageHeight: number;
  description: string;
  skills: string[];
  score?: string;
}

export interface SkillGroup {
  title: string;
  badgeText: string;
  tone: "cyan" | "emerald" | "amber";
  description: string;
  skills: {
    name: string;
    levelNote: string;
  }[];
}

export const portfolioData = {
  personal: {
    name: "Rizky Septian Anggara Putra Nawarsyah",
    shortName: "Rizky Septian",
    role: "Junior Web Developer",
    avatarUrl: "/profile-portrait.jpg",
    location: "Denpasar, Bali, Indonesia",
    email: "rizky@rzkysptn.my.id",
    resumeUrl: "/cv-rizky-septian.pdf",
    github: "https://github.com/rzkysptn19",
    linkedin:
      "https://www.linkedin.com/in/rizky-septian-anggara-putra-nawarysah-905b34279",
    whatsappNumber: "62895401589762",
    whatsapp:
      "https://wa.me/62895401589762?text=Halo%20Rizky%20Septian,%20saya%20melihat%20portofolio%20Anda%20dan%20tertarik%20untuk%20berdiskusi.",
    statusAvailability: "Tersedia untuk Posisi Full-Time & Kontrak",
    headline: "Rizky Septian",
    subheadline: "Junior Web Developer",
    metadataLine:
      "Denpasar, Bali, Indonesia • PHP • Laravel • MySQL • JavaScript • Jaringan & IoT",
    heroParagraph:
      "Lulusan S1 Rekayasa Sistem Komputer dengan fondasi pengembangan web (PHP, Laravel, MySQL, JavaScript) dan rekam jejak operasional Helpdesk/OMC di perusahaan ISP. Terbiasa memecahkan kendala teknis di bawah ritme kerja tinggi serta menerjemahkan kebutuhan lapangan menjadi aplikasi web yang praktis.",
    summaryBoxes: [
      {
        value: "2 Proyek Nyata",
        label: "Aplikasi Web IoT & Sistem Operasional Bisnis",
      },
      {
        value: "~50 Tiket/Hari",
        label: "Pengalaman Operasional Helpdesk & OMC ISP",
      },
      {
        value: "Web & Database",
        label: "Fondasi PHP, Laravel, MySQL & JavaScript",
      },
    ],
  },

  about: {
    sectionLabel: "Profil Profesional",
    title: "Dari Fondasi Sistem Komputer ke Solusi Web yang Praktis",
    paragraphs: [
      "Saya Rizky Septian, lulusan S1 Rekayasa Sistem Komputer (INSTIKI) yang berfokus membangun karir sebagai Junior Web Developer. Berbekal fondasi PHP, Laravel, MySQL, dan JavaScript, saya terbiasa menerjemahkan masalah nyata di lapangan menjadi aplikasi web yang mudah digunakan—mulai dari pemantauan alat komposter IoT hingga perancangan sistem kasir, stok, dan presensi bagi usaha lokal.",
      "Selama 104 hari kerja magang di divisi Helpdesk/OMC PT. Ibinet Global Nusatindo, saya terbiasa menangani hingga 50 tiket gangguan per hari, memandu teknisi lapangan secara remote, hingga melatih karyawan baru masa percobaan—kinerja yang berbuah penawaran langsung sebagai karyawan tetap. Disiplin kerja operasional dan ketenangan memecahkan masalah tersebut yang saya bawa untuk berkontribusi di tim pengembangan web maupun peran teknis operasional.",
    ],
    quickInfo: [
      { label: "Pendidikan", value: "S1 Rekayasa Sistem Komputer - INSTIKI" },
      { label: "Sekolah Menengah", value: "TKJ - SMK Negeri 1 Denpasar" },
      { label: "Domisili", value: "Denpasar, Bali, Indonesia" },
      { label: "Fondasi Inti", value: "PHP, Laravel, MySQL, JavaScript, Jaringan & IoT" },
      { label: "Status Karir", value: "Tersedia Full-Time & Kontrak" },
    ],
  },

  projectsSection: {
    label: "Proyek & Studi Kasus",
    title: "Hasil Karya & Studi Kasus Lapangan",
    subtitle:
      "Dua proyek yang dibangun dari kebutuhan nyata: aplikasi web pemantauan komposter IoT untuk Tugas Akhir dan sistem operasional toko untuk membantu usaha lokal.",
  },

  projects: [
    {
      id: "smart-composter",
      title: "Smart Komposter Web: Pantau & Kendali Komposter Rumah Tangga",
      subtitle: "Aplikasi Web Pendamping Alat Komposter Tertutup Berbasis ESP32",
      slug: "smart-composter-esp32",
      category: "iot",
      badges: ["Web & IoT", "Tugas Akhir S1", "Redesign UI v2"],
      roleLabel: "Peran: Perancang Sistem & Web Developer",
      developmentApproach: "HAND_CODED",
      summary:
        "Aplikasi web yang dirancang untuk membantu pengguna rumahan memantau kondisi suhu dan kelembaban komposter, mengendalikan kipas serta pengaduk jarak jauh dengan batas keamanan otomatis, dan mengikuti panduan langkah pembuatan kompos hingga matang.",
      description:
        "Proyek Tugas Akhir S1 Rekayasa Sistem Komputer INSTIKI yang menghubungkan mikrokontroler ESP32 dengan aplikasi web PHP 8.2 & MySQL untuk mendigitalisasi pengolahan sampah organik rumah tangga.",
      techStack: [
        "PHP",
        "MySQL",
        "JavaScript",
        "HTML & CSS",
        "ESP32",
        "Notifikasi Telegram",
      ],
      status: "PRODUCTION_READY",
      repoUrl: "https://github.com/rzkysptn19/smart-composter-iot",
      demoVideoUrl:
        "https://drive.google.com/file/d/1_LtvYwcR_qFhXvldswijaQ39X9NtowwY/view?usp=sharing",
      demoVideoLabel: "Demo Video Alat (v1)",
      imageUrl: "/projects/smart-composter.jpg",
      imageAlt: "Dashboard Web dan Prototipe Fisik Smart Komposter ESP32",
      imageCaption:
        "*Tangkapan layar menampilkan antarmuka versi perbaikan (v2) dengan data simulasi. Pengujian langsung bersama alat fisik terdokumentasi pada video demo versi Tugas Akhir (v1).*",
      caseStudy: {
        problem:
          "Banyak pengguna rumahan gagal mengolah sampah organik dengan komposter tertutup karena sulit mengetahui kondisi di dalam wadah—suhu terlalu panas atau dingin, adonan terlalu basah sehingga menimbulkan bau busuk, lupa mengaduk secara rutin, dan bingung memastikan apakah kompos sudah aman dipakai untuk tanaman.",
        features: [
          {
            title: "Pemantauan Kondisi Berkala",
            description:
              "Menampilkan angka suhu, kelembaban, dan grafik riwayat kondisi kompos secara rapi sehingga pengguna tidak perlu membuka wadah berulang kali.",
          },
          {
            title: "Kendali Kipas & Pengaduk dengan Batas Aman",
            description:
              "Pengguna dapat menyalakan kipas aerasi dan motor pengaduk dari web, lengkap dengan batas waktu otomatis agar mesin tidak menyala terlalu lama atau berisiko rusak.",
          },
          {
            title: "Panduan Langkah & Peringatan Telegram",
            description:
              "Menerjemahkan kondisi suhu dan kelembaban menjadi saran tindakan praktis (seperti kapan harus mengaduk atau menambah bahan kering), disertai pesan peringatan ke Telegram.",
          },
          {
            title: "Daftar Cek Kematangan Kompos",
            description:
              "Menyediakan panduan bertahap hingga pengecekan tanda kematangan fisik (warna, bau, suhu, dan tekstur) agar pengguna yakin kompos sudah siap panen.",
          },
        ],
        systemWorkflow: [
          {
            title: "Alat Komposter di Lapangan",
            description:
              "Sensor di dalam komposter membaca suhu dan kelembaban secara berkala, lalu mengirimkannya ke server web melalui koneksi Wi-Fi sekaligus mengecek apakah ada perintah untuk menyalakan kipas atau pengaduk.",
          },
          {
            title: "Server Web & Penyimpanan Data",
            description:
              "Aplikasi web berbasis PHP dan MySQL menyimpan seluruh catatan suhu, kelembaban, serta riwayat penggunaan ke dalam database, lalu mengirim notifikasi ke Telegram apabila kondisi kompos membutuhkan perhatian pengguna.",
          },
          {
            title: "Halaman Dashboard Pengguna",
            description:
              "Dirancang menjadi 4 menu sederhana (Beranda Pemantauan, Panduan Tahapan, Cek Kematangan, dan Riwayat) agar orang awam bisa langsung memahami kondisi komposnya dari layar ponsel maupun komputer.",
          },
        ],
        challenges: [
          {
            title:
              "Tantangan 1 — Data sensor sempat tidak stabil saat mesin menyala",
            description:
              "Saat motor pengaduk berjalan, gangguan listrik sempat membuat angka suhu dan kelembaban melonjak sesaat dan memicu peringatan palsu. Solusinya, sistem dibuat membaca rata-rata beberapa data beruntun sebelum mengubah status atau mengirim pesan Telegram.",
          },
          {
            title:
              "Tantangan 2 — Keamanan alat jika koneksi Wi-Fi terputus",
            description:
              "Jika Wi-Fi mati di tengah proses pengadukan, motor berisiko terus berputar tanpa henti. Sebagai pengaman, batas waktu mati otomatis (maksimal 30 detik) dipasang langsung pada alat agar tetap aman meski tidak terhubung ke server.",
          },
        ],
        results:
          "Versi 1 (Tugas Akhir) berhasil diuji langsung dari alat fisik hingga ke halaman web untuk seluruh fungsi pembacaan sensor, kontrol kipas, dan motor pengaduk (terdokumentasi pada video demo). Karena tampilan awal dibuat mengejar tenggat sidang, Versi 2 kemudian dirapikan ulang dari sisi tata letak dan keterbacaan informasi agar lebih siap digunakan oleh pengguna umum.",
        keyFeatures: [
          "Pemantauan Kondisi Berkala: angka suhu, kelembaban, dan grafik riwayat rapi",
          "Kendali Kipas & Pengaduk dengan batas waktu otomatis",
          "Panduan Langkah & Notifikasi Telegram",
          "Daftar Cek Kematangan Kompos bertahap",
        ],
        architecture:
          "Sensor ESP32 mengirim data via Wi-Fi ke backend PHP dan MySQL, lalu disajikan melalui antarmuka web responsif dan bot Telegram.",
        challengesSol:
          "Penanganan noise motor dengan moving average dan failsafe timer 30 detik pada alat fisik.",
        metricsResult:
          "Berhasil diuji secara fungsional end-to-end antara perangkat keras komposter 2 ruang dan antarmuka web.",
        implementationNotes: [
          "Backend PHP & database MySQL dengan pengamanan query PDO.",
          "Failsafe hardware timer mandiri pada mikrokontroler ESP32.",
          "Pembaruan antarmuka v2 untuk kenyamanan pengguna umum.",
        ],
      },
    },
    {
      id: "omnibrass-erp-pos",
      title: "OmniBrass: Sistem Kasir, Stok Gudang & Presensi Karyawan",
      subtitle: "Aplikasi Web Operasional Terpadu untuk Home Brass Bali",
      slug: "omnibrass-enterprise-pos-hrm",
      category: "fullstack",
      badges: ["Sistem Operasional", "Retail POS & Presensi", "Uji Coba UMKM"],
      roleLabel: "Peran: Perancang Alur Sistem, Fitur & Uji Coba Lapangan",
      developmentApproach: "AI_ASSISTED",
      summary:
        "Aplikasi web yang dirancang untuk menggantikan pencatatan manual di Home Brass Bali—menyatukan transaksi kasir dan cetak struk, pencatatan keluar-masuk stok gudang, pelacakan pesanan, presensi foto berlokasi GPS, hingga rekap gaji dan ekspor Excel.",
      description:
        "Sistem bisnis internal yang dirancang untuk menggantikan pembukuan manual di Home Brass Bali, meliputi kasir toko, gudang, pesanan custom, hingga presensi dan penggajian karyawan.",
      techStack: [
        "Aplikasi Web",
        "Kasir POS",
        "Manajemen Stok",
        "Presensi GPS",
        "Akses Aman HTTPS",
        "Ekspor Excel",
      ],
      status: "FULLSTACK_APP",
      repoUrl: "https://github.com/rzkysptn19/omnibrass-erp-system",
      demoUrl: "https://omnibrass-erp-system-qc77.vercel.app/",
      demoLabel: "Coba Demo Sistem",
      imageUrl: "/projects/omnibrass.png",
      imageAlt: "Antarmuka Kasir POS dan Modul Operasional OmniBrass",
      caseStudy: {
        problem:
          "Operasional Home Brass Bali sebelumnya tersebar di buku catatan dan pesan WhatsApp. Akibatnya, antrean kasir lambat karena hitung manual, stok barang sering selisih karena tidak tercatat siapa yang mengambil, presensi kertas rawan titip absen, serta pemilik usaha kewalahan menyetujui absensi dan menghitung gaji lembur secara manual.",
        features: [
          {
            title: "Kasir Cepat & Cetak Struk",
            description:
              "Mendukung pemindaian barcode, pilihan harga bertingkat (HPP, ritel, grosir), metode bayar (tunai, transfer, QRIS), pencatatan nama kasir, serta cetak struk thermal 58mm/80mm.",
          },
          {
            title: "Kontrol Stok & Pelacakan Pesanan 5 Tahap",
            description:
              "Setiap barang masuk atau keluar wajib mencatat nama petugas dan alasannya agar tidak ada stok hilang, dilengkapi peringatan stok menipis dan pantauan pesanan dari uang muka (DP) hingga resi pengiriman.",
          },
          {
            title: "Presensi Kamera Langsung & Cek Lokasi Cabang",
            description:
              "Karyawan wajib mengambil foto langsung dari kamera ponsel di dalam radius lokasi toko untuk memastikan kehadiran benar-benar dilakukan di tempat kerja.",
          },
          {
            title: "Persetujuan Cepat & Rekap Gaji Otomatis",
            description:
              "Kehadiran yang sesuai jadwal langsung tervalidasi otomatis sehingga pemilik cukup memeriksa catatan yang bermasalah, dilengkapi rekap jam lembur, rincian gaji, dan unduhan laporan Excel (.xlsx).",
          },
        ],
        systemWorkflow: [
          {
            title: "Pembagian 5 Hak Akses Pengguna",
            description:
              "Sistem memisahkan tampilan dan kewenangan sesuai tugas masing-masing staf, yaitu Owner, Kasir POS, Admin Operasional, Admin Penjualan, dan Staff Workshop.",
          },
          {
            title: "Akses Aman untuk Operasional Toko",
            description:
              "Pada uji coba di toko, aplikasi dijalankan di komputer lokal yang dihubungkan lewat jalur terenkripsi (Cloudflare Tunnel) agar karyawan tetap bisa absen dari ponsel masing-masing secara aman tanpa perlu menyewa alamat IP publik statis.",
          },
          {
            title: "Versi Demo Online untuk Pengujian",
            description:
              "Selain lingkungan uji coba toko, tersedia versi demo publik dengan fitur isi otomatis 1 klik di halaman masuk sehingga siapa pun dapat langsung mencoba tampilan dan alur kerja kelima peran tersebut.",
          },
          {
            title: "Ruang Lingkup Peran",
            description:
              "Saya memetakan kendala operasional bersama pemilik usaha, merancang alur kasir, aturan stok, dan skema presensi, mengarahkan pembuatan aplikasi web dengan dukungan AI coding assistant, serta mendampingi pengujian langsung bersama staf toko.",
          },
        ],
        challenges: [
          {
            title:
              "Tantangan 1 — Pemilik usaha kewalahan memeriksa absensi setiap hari",
            description:
              "Jika setiap absensi karyawan harus disetujui satu per satu secara manual, aplikasi justru menambah pekerjaan baru. Solusinya, absensi yang normal (tepat waktu dan sesuai lokasi) langsung disetujui otomatis, sementara pemilik hanya meninjau dan memutuskan catatan yang janggal atau terlambat.",
          },
          {
            title:
              "Tantangan 2 — Akses ponsel karyawan tanpa alamat internet khusus di toko",
            description:
              "Cabang toko menggunakan jaringan internet biasa tanpa alamat IP tetap. Solusinya, komputer server lokal dihubungkan melalui Cloudflare Tunnel agar tetap bisa dibuka lewat tautan HTTPS yang aman dari ponsel karyawan.",
          },
        ],
        results:
          "Sistem telah diuji coba langsung pada operasional harian Home Brass Bali untuk transaksi kasir, pencatatan mutasi stok gudang, dan presensi lokasi karyawan. Seluruh alur dari 5 peran pengguna dapat langsung dicoba melalui tombol Coba Demo Sistem di bawah.",
        keyFeatures: [
          "Kasir Cepat & Cetak Struk thermal 58mm/80mm",
          "Kontrol Stok & Pelacakan Pesanan 5 Tahap",
          "Presensi Kamera Langsung & Geofencing GPS Cabang",
          "Persetujuan Cepat & Rekap Gaji Otomatis via Excel",
        ],
        architecture:
          "Sistem web operasional terintegrasi dengan 5 role RBAC, akses aman Cloudflare Tunnel, dan portal demo interaktif.",
        challengesSol:
          "Alur validasi presensi otomatis berbasis exception dan konektivitas aman via tunnel terenkripsi.",
        metricsResult:
          "Telah diuji coba langsung pada operasional harian Home Brass Bali untuk transaksi kasir, pencatatan mutasi stok gudang, dan presensi lokasi karyawan. Seluruh alur dari 5 peran pengguna dapat langsung dicoba melalui tombol Coba Demo Sistem di bawah.",
        implementationNotes: [
          "Pemetaan proses bisnis dan aturan operasional nyata bersama pemilik UMKM.",
          "Akses aman Cloudflare Tunnel ke server lokal cabang toko.",
        ],
      },
    },
  ] as ProjectItem[],

  skillsSection: {
    label: "Keahlian Teknis",
    title: "Teknologi & Kompetensi Inti",
    subtitle:
      "Berfokus pada fondasi pengembangan web PHP dan MySQL, dilengkapi kompetensi jaringan serta operasional penanganan insiden teknis.",
  },

  skills: {
    groups: [
      {
        title: "Pengembangan Web (Fokus Utama)",
        badgeText: "Fokus Utama",
        tone: "cyan",
        description:
          "Fondasi pemrograman web dan basis data yang digunakan dalam pengembangan aplikasi praktis.",
        skills: [
          { name: "PHP", levelNote: "Pemrograman Web & CRUD" },
          { name: "MySQL / MariaDB", levelNote: "Basis Data Relasional" },
          { name: "Laravel", levelNote: "Framework Web PHP" },
          { name: "JavaScript", levelNote: "Interaksi Antarmuka Web" },
          { name: "HTML5 & CSS3", levelNote: "Tampilan Responsif" },
        ],
      },
      {
        title: "Jaringan, Operasional & IoT",
        badgeText: "Operasional & Hardware",
        tone: "emerald",
        description:
          "Keahlian infrastruktur jaringan, penanganan insiden, dan integrasi mikrokontroler ke web.",
        skills: [
          {
            name: "Jaringan TCP/IP & Subnetting",
            levelNote: "Tersertifikasi Networking",
          },
          { name: "Helpdesk & OMC", levelNote: "Penanganan ~50 Tiket/Hari" },
          {
            name: "Remote Troubleshooting",
            levelNote: "Panduan Teknisi & Perangkat",
          },
          { name: "ESP32 & Sensor IoT", levelNote: "Integrasi Alat ke Web" },
          {
            name: "Koordinasi & Eskalasi",
            levelNote: "Penjadwalan & Verifikasi Pelanggan",
          },
        ],
      },
      {
        title: "Perancangan Sistem & Pendukung",
        badgeText: "Workflow & Tools",
        tone: "amber",
        description:
          "Metodologi penerjemahan kebutuhan lapangan, pengujian nyata, dan kolaborasi kode.",
        skills: [
          {
            name: "Analisis Alur Bisnis",
            levelNote: "Pemetaan Kebutuhan Sistem",
          },
          {
            name: "Uji Coba Lapangan (UAT)",
            levelNote: "Pengujian di Pengguna Nyata",
          },
          {
            name: "Dokumentasi & Ticketing",
            levelNote: "Laporan Operasional Rapi",
          },
          { name: "Git & GitHub", levelNote: "Pengelolaan Kode" },
          {
            name: "Cloudflare Tunnel",
            levelNote: "Akses Aman Server Lokal",
          },
        ],
      },
    ] as SkillGroup[],
  },

  experienceSection: {
    label: "Rekam Jejak",
    title: "Pengalaman Industri, Pendidikan & Sertifikasi",
  },

  experience: [
    {
      role: "Intern Helpdesk / Operations Maintenance Center (OMC)",
      company: "PT. Ibinet Global Nusatindo",
      period:
        "26 Agustus 2024 – 26 Desember 2024 (4 Bulan / 104 Hari Kerja)",
      contract: "Program Magang Industri / MBKM",
      achievements: [
        "Menangani dan menyelesaikan hingga ~50 tiket gangguan teknis per hari selama 104 hari kerja pada operasional harian Helpdesk & OMC.",
        "Menguasai dan mengelola 4 proyek operasional berbeda secara mandiri dengan waktu adaptasi kurang dari 1 minggu untuk setiap proyek baru yang ditugaskan.",
        "Memandu teknisi lapangan secara jarak jauh (remote) untuk mempercepat penelusuran kendala jaringan/perangkat, mengatur penjadwalan kunjungan berdasarkan prioritas dan area layanan, serta berkomunikasi langsung dengan pelanggan via telepon untuk konfirmasi kendala hingga verifikasi hasil perbaikan.",
        "Memperbarui catatan tiket pada aplikasi web operasional kantor dan menyusun dokumentasi laporan penyelesaian secara rapi untuk kebutuhan tim.",
        "Dipercaya menangani beban kerja setara staf penuh waktu (full-time), memfasilitasi onboarding teknis bagi karyawan baru masa percobaan (probation) maupun peserta magang, serta mendapatkan penawaran langsung dari manajemen untuk pengangkatan sebagai karyawan tetap pasca-program magang.",
      ],
      skills: [
        "Helpdesk & OMC",
        "Remote Troubleshooting",
        "Ticketing Web App",
        "Penjadwalan Teknisi",
        "Komunikasi Pelanggan",
        "Technical Onboarding",
      ],
      certificateId: "IGN/SKT-001/XII/2024",
    },
  ] as ExperienceItem[],

  education: [
    {
      institution: "INSTIKI (Institut Bisnis dan Teknologi Indonesia)",
      degree: "S1 Rekayasa Sistem Komputer (RSK)",
      period: "Lulus 2026 • IPK 3,67/4,00",
      description:
        "Fokus pada pemrograman web (PHP, MySQL, JavaScript), basis data relasional, pemrograman berorientasi objek (OOP), jaringan komputer, dan sistem tertanam IoT.",
      competencies: [
        "Pemrograman Web (PHP, MySQL, JavaScript)",
        "Basis Data Relasional & Normalisasi",
        "Object-Oriented Programming (OOP)",
        "Embedded Systems & IoT (ESP32 / C++)",
        "Pengolahan Citra Digital (Python)",
        "Jaringan Komputer & Telemetri Sensor",
      ],
    },
    {
      institution: "SMK Negeri 1 Denpasar",
      degree: "Teknik Komputer dan Jaringan (Lulus 2022)",
      period: "2019 - 2022",
      description:
        "Fondasi jaringan TCP/IP, routing & switching, serta administrasi dasar server Linux dan Windows.",
      competencies: [
        "Fondasi Jaringan TCP/IP & Subnetting",
        "Routing & Switching",
        "Administrasi Dasar Server Linux & Windows",
      ],
    },
  ] as EducationItem[],

  certificates: [
    {
      title: "Information Technology Specialist: Networking",
      issuer: "Certiport (Pearson VUE)",
      date: "6 Desember 2025",
      credentialId: "RAcs-4wUY",
      score: "940/1000",
      url: "https://verify.certiport.com",
      imageUrl: "/certificates/networking-its.png",
      imageWidth: 1684,
      imageHeight: 1190,
      description:
        "Memvalidasi kompetensi fundamental jaringan komputer, arsitektur TCP/IP, protokol routing, troubleshooting infrastruktur, dan dasar keamanan jaringan (Skor 940/1000).",
      skills: [
        "Networking",
        "TCP/IP",
        "Troubleshooting",
        "Routing",
        "Keamanan Jaringan",
      ],
    },
    {
      title: "Sertifikat Kerja Praktek / Magang Industri (104 Hari Kerja)",
      issuer: "PT. Ibinet Global Nusatindo",
      date: "28 Desember 2024",
      credentialId: "IGN/SKT-001/XII/2024",
      url: "",
      imageUrl: "/certificates/magang-mbkm-ibinet.png",
      imageWidth: 1684,
      imageHeight: 1190,
      description:
        "Menyelesaikan Kerja Praktek Magang Industri selama 4 bulan / 104 hari kerja di divisi Helpdesk & OMC dengan evaluasi kinerja sangat memuaskan.",
      skills: [
        "Helpdesk & OMC",
        "Remote Troubleshooting",
        "Ticketing Web App",
        "Onboarding",
      ],
    },
    {
      title: "Azure: Create a Virtual Machine and Deploy a Web Server",
      issuer: "Coursera",
      date: "Juni 2023",
      credentialId: "WYYV3DK9HD89",
      url: "https://coursera.org/verify/WYYV3DK9HD89",
      imageUrl: "/certificates/azure-vm-web-server.png",
      imageWidth: 1584,
      imageHeight: 1224,
      description:
        "Menyelesaikan proyek praktik berbasis cloud di platform Coursera dengan membuat Virtual Machine (VM), mengonfigurasi lingkungan server, dan melakukan deployment web server di Microsoft Azure.",
      skills: [
        "Microsoft Azure",
        "Virtual Machine",
        "Web Server",
        "Cloud Computing",
        "Networking",
      ],
    },
    {
      title: "IC3 Digital Literacy Certification: GS6 Level 1",
      issuer: "Certiport (A Pearson VUE Business)",
      date: "29 Oktober 2025",
      credentialId: "JP3T-4wNo",
      url: "https://verify.certiport.com",
      imageUrl: "/certificates/ic3-gs6-level1.png",
      imageWidth: 1584,
      imageHeight: 1224,
      description:
        "Sertifikasi literasi digital global mencakup dasar teknologi komputer, kolaborasi digital, dan keamanan data dasar.",
      skills: ["Digital Literacy", "Technology Basics", "Data Security"],
    },
  ] as CertificateItem[],

  contactSection: {
    label: "Kontak & Diskusi",
    title: "Hubungi Saya",
    subtitle:
      "Tertarik berdiskusi mengenai posisi Junior Web Developer, jadwal wawancara, atau kebutuhan sistem? Kirim pesan langsung melalui formulir di bawah atau unduh CV saya.",
  },

  footer: {
    line1: "Rizky Septian Anggara Putra Nawarsyah",
    line2: "Junior Web Developer • Denpasar, Bali, Indonesia",
    line3: "© 2026 Rizky Septian.",
  },

  engineeringValues: [
    {
      title: "Kombinasi Hardware, Jaringan & Software",
      description:
        "Latar belakang TKJ dan S1 Rekayasa Sistem Komputer membantu saya memahami sistem dari sisi jaringan (TCP/IP, troubleshooting perangkat) hingga integrasi sensor mikrokontroler ESP32 ke server web.",
      points: [
        "Teruji mengintegrasikan ESP32, sensor suhu/kelembaban, dan aktuator ke REST API PHP",
        "Paham diagnosa jaringan dasar (IP, gateway, DNS, dan perangkat ONT/Router)",
        "Terbiasa menguji kestabilan koneksi lokal dan proteksi failsafe perangkat",
      ],
    },
    {
      title: "Pemahaman Masalah Operasional Nyata",
      description:
        "Saya terbiasa menerjemahkan kendala di lapangan menjadi rancangan sistem: baik kendala pengguna rumahan pada Smart Komposter maupun kebutuhan alur toko, gudang, dan presensi pada kasus Home Brass Bali.",
      points: [
        "Mampu memetakan alur kerja dan kebutuhan pengguna menjadi fitur terstruktur",
        "Berpengalaman menguji aplikasi langsung di lingkungan pengguna",
        "Fokus pada kegunaan praktis bagi pengguna awam dan kejelasan data",
      ],
    },
    {
      title: "Adaptif, Terstruktur & Terus Bertumbuh",
      description:
        "Memiliki kecepatan adaptasi tinggi yang teruji di lapangan: mampu menguasai arsitektur dan penanganan proyek baru dalam waktu singkat (≤ 1 minggu) serta konsisten memperdalam ekosistem web modern.",
      points: [
        "Teruji memegang 4 proyek industri berbeda secara mandiri dengan ramp-up time ≤ 1 minggu saat magang MBKM di ISP",
        "Dipercaya membimbing dan melatih rekan magang lainnya (peer onboarding) dalam penanganan teknis operasional",
        "Disiplin beradaptasi dari teknologi yang dikuasai (PHP/MySQL/IoT/Jaringan) ke eksplorasi ekosistem modern (Next.js, TypeScript, Prisma)",
      ],
    },
    {
      title: "Etos Kerja Industri & Penanganan Insiden",
      description:
        "Pengalaman kerja praktek magang industri selama 4 bulan di divisi Helpdesk & OMC PT. Ibinet Global Nusatindo membentuk kedisiplinan log harian, koordinasi lintas tim teknis, dan komunikasi profesional.",
      points: [
        "Terbiasa dengan alur ticketing gangguan dan eskalasi terstruktur ke teknisi lapangan",
        "Komunikasi tanggap, sopan, dan transparan",
        "Pencatatan rekap harian log performa backbone dan validasi berkala status koneksi ONT/Router pelanggan",
      ],
    },
  ],
};
