import type { Project } from '../types/portfolio.ts';

export const PROJECTS: Project[] = [
  {
    id: 'skillguard',
    title: 'SkillGuard v1.1.0',
    subtitle: 'Scanner keamanan statis zero-dependency untuk AI agent skills, MCP & GitHub Actions',
    category: 'iot-backend',
    categoryLabel: 'Backend & Security',
    year: '2026',
    status: 'Aktif',
    featured: true,
    role: 'Pembuat & pengembang (open-source)',
    summary:
      'CLI dan GitHub Action open-source (MIT) tanpa dependency runtime untuk memindai risiko prompt injection, secret bocor, eksekusi shell berbahaya, celah supply-chain mcp.json, dan workflow GitHub Actions sebelum instalasi.',
    challenge:
      'Tim developer yang memasang SKILL.md, hook agen AI, atau server MCP pihak ketiga rentan terhadap instruksi tersembunyi, Trojan Source Unicode, paket npx tanpa pin versi, serta workflow CI/CD berisiko.',
    solution: [
      'Menyusun 35 aturan deteksi lintas 8 kategori (prompt injection dengan guard negasi/HTTP route, Unicode stealth, shell exec, secrets, exfiltration, MCP config, GitHub Actions CI/CD, dan hygiene SKILL.md).',
      'Mengeluarkan laporan text, JSON, Markdown, dan SARIF 2.1.0 untuk integrasi langsung dengan GitHub Code Scanning serta composite action.yml.',
      'Terverifikasi dengan 21/21 tes otomatis (7 suites), self-scan 0/100, serta integrasi CI otomatis di repositori AgentGate.',
    ],
    outcomes: [
      { label: 'Aturan deteksi', value: '35 aturan / 8 kategori' },
      { label: 'Tes otomatis', value: '21/21 lulus' },
      { label: 'Runtime deps', value: '0 dependency' },
    ],
    stack: ['TypeScript', 'Node.js 22', 'SARIF 2.1.0', 'GitHub Actions'],
    visualKind: 'image',
    links: [
      { label: 'Repo GitHub (MIT)', url: 'https://github.com/JexyDev/skillguard', kind: 'github' },
      { label: 'Release v1.1.0', url: 'https://github.com/JexyDev/skillguard/releases/tag/v1.1.0', kind: 'github' },
    ],
  },
  {
    id: 'agentgate',
    title: 'AgentGate v1.4.0',
    subtitle: 'Gateway keamanan multi-tenant open-source untuk tool call MCP',
    category: 'iot-backend',
    categoryLabel: 'Backend & Security',
    year: '2026',
    status: 'Aktif',
    featured: true,
    role: 'Pembuat & pengembang (proyek belajar)',
    summary:
      'Prototipe open-source (MIT) untuk mempelajari keamanan panggilan tool Model Context Protocol (MCP) dengan TypeScript, Node.js 22, dan React 19. Persistensi lokal masih memakai node:sqlite.',
    challenge:
      'Saat mempelajari agen AI berbasis MCP, dibutuhkan guardrail agar agen tidak membocorkan secret ke log, menjalankan aksi berisiko tanpa review, atau mengakses IP privat.',
    solution: [
      'Membangun pipeline intersepsi 5 tahap: RBAC 5 peran, token-bucket rate limiter, pemindai DLP (termasuk NIK Indonesia & deteksi token high-entropy), policy engine dengan cache per-tenant, dan antrean persetujuan HITL.',
      'Menambahkan AES-256-GCM Secret Vault, audit log hash-chain SHA-256, proxy HTTP upstream dengan hardening SSRF v1.1.1 (IPv6, CGNAT, .local/.internal), Idempotency-Key persisten, dan helper PostgreSQL 16 FORCE RLS.',
      'Merilis v1.4.0 dengan refactor modular SRP (router/repository), paritas CRUD UI/API penuh di 10 halaman control plane (React 19 + Tailwind CSS 4), serta 27/27 tes otomatis lulus di 11 suites (node:test).',
    ],
    outcomes: [
      { label: 'Tes otomatis', value: '27/27 lulus' },
      { label: 'Lisensi', value: 'MIT (Publik)' },
      { label: 'Latensi p50', value: '0,291 ms*' },
    ],
    stack: ['TypeScript', 'Node.js 22', 'React 19', 'PostgreSQL 16', 'Docker', 'Zod'],
    visualKind: 'image',
    image: '/share/agentgate-v1.1.png',
    links: [
      { label: 'Repo GitHub (MIT)', url: 'https://github.com/JexyDev/agentgate', kind: 'github' },
    ],
  },
  {
    id: 'berseka',
    title: 'BERSEKA (berseka.id)',
    subtitle: 'Aplikasi pemilahan sampah dan pantauan KKN di Bandung',
    category: 'utama',
    categoryLabel: 'Utama',
    year: '2026',
    status: 'Dipakai langsung',
    featured: true,
    role: 'Web developer & penjaga repositori',
    summary:
      'Website yang dipakai bersama UNIKOM untuk mencatat pengelolaan sampah dan memantau kegiatan KKN mahasiswa di 75 RW Kecamatan Coblong, Kota Bandung.',
    challenge:
      'Sebelumnya catatan lapangan terpisah-pisah. Sistem perlu mencegah absen palsu, membedakan akses tiap jenis pengguna, dan tetap lancar saat dibuka dari HP.',
    solution: [
      'Membuat tampilan web (React) dan server (Express, TypeScript) untuk 14 jenis pengguna berbeda.',
      'Merancang database PostgreSQL berisi 83 tabel agar data presensi, nilai, dan laporan tetap rapi.',
      'Menambah cek lokasi saat absen, impor file Excel besar sekaligus, dan e-sertifikat PDF ber-QR code otomatis.',
      'Memperbaiki bug tampilan di iPhone Safari serta membantu merapikan proses rilis ke server.',
    ],
    outcomes: [
      { label: 'Database', value: '83 model' },
      { label: 'Definisi rute', value: '662' },
      { label: 'Kontribusi', value: '1.374 commit' },
    ],
    stack: ['TypeScript', 'React', 'Express', 'Prisma', 'PostgreSQL', 'Redis', 'Docker'],
    visualKind: 'image',
    image: '/projects/berseka-real.jpg',
    links: [
      { label: 'Buka berseka.id', url: 'https://berseka.id', kind: 'live' },
      { label: 'Catatan proyek di GitHub', url: 'https://github.com/JexyDev/JexyDev/blob/main/BERSEKA_CASE_STUDY.md', kind: 'docs' },
    ],
  },
  {
    id: 'bitanic',
    title: 'Bitanic',
    subtitle: 'Platform belajar pertanian pintar dan alat sensor tanah',
    category: 'iot-backend',
    categoryLabel: 'IoT & Backend',
    year: '2026',
    status: 'Aktif',
    featured: true,
    role: 'Pengatur repositori & backend',
    summary:
      'Aplikasi belajar pertanian vokasi yang menampilkan data sekolah mitra di peta Indonesia serta terhubung ke perangkat sensor tanah di laboratorium.',
    challenge:
      'Saat banyak orang ikut mengubah kode yang sama, perlu alur kerja yang rapi supaya perubahan aman sebelum dirilis dan alat lab tidak bentrok.',
    solution: [
      'Merapikan alur kerja Git tim menjadi 3 tahap (pengembangan, uji coba, lalu rilis utama).',
      'Memasang pengecekan kode dan keamanan otomatis di GitHub setiap kali ada pembaruan.',
      'Membantu mendukung fitur aplikasi Laravel untuk pencatatan alat dan data sensor.',
    ],
    outcomes: [
      { label: 'Alur Git', value: '3 tahap' },
      { label: 'Pengecekan', value: 'Otomatis' },
      { label: 'Database', value: 'PostgreSQL' },
    ],
    stack: ['Laravel 12', 'PHP', 'PostgreSQL', 'Leaflet', 'GitHub Actions'],
    visualKind: 'image',
    image: '/projects/bitanic-real.jpg',
    links: [
      { label: 'Profil GitHub (repo privat)', url: 'https://github.com/JexyDev', kind: 'github' },
    ],
  },
  {
    id: 'jerrtech',
    title: 'JerrTech',
    subtitle: 'Website servis dan perawatan laptop siswa',
    category: 'utama',
    categoryLabel: 'Utama',
    year: '2026',
    status: 'Aktif',
    featured: false,
    role: 'Pembuat & teknisi',
    summary:
      'Proyek kewirausahaan kelas XII untuk membantu teman sekolah mengecek gejala kerusakan laptop, daftar servis, pantau progres, dan simpan kartu garansi 14 hari.',
    challenge:
      'Banyak laptop siswa panas dan lemot saat praktik ngoding, tapi mereka ragu ke tempat servis luar karena biaya dan soal privasi data.',
    solution: [
      'Membuat halaman cek gejala 30 detik supaya siswa langsung dapat saran perbaikan.',
      'Menyediakan formulir daftar servis, pelacakan status pengerjaan, forum tanya jawab, dan kartu garansi cetak.',
      'Menjaga server tetap ringan, anti-spam, dan nyaman dibuka lewat HP.',
    ],
    outcomes: [
      { label: 'Garansi', value: '14 hari' },
      { label: 'Cek gejala', value: '30 detik' },
      { label: 'Akses', value: 'HP & laptop' },
    ],
    stack: ['Node.js', 'Express', 'HTML & CSS', 'PWA'],
    visualKind: 'image',
    image: '/projects/jerrtech-real.jpg',
    links: [
      { label: 'Lihat profil GitHub', url: 'https://github.com/JexyDev', kind: 'github' },
    ],
  },
  {
    id: 'tolo',
    title: 'Bogor Tolo',
    subtitle: 'Aplikasi belanja untuk UMKM lokal Kota Bogor',
    category: 'mobile',
    categoryLabel: 'Mobile',
    year: '2026',
    status: 'Aktif',
    featured: false,
    role: 'Web & mobile developer',
    summary:
      'Aplikasi HP untuk membantu toko dan UMKM lokal berjualan online, terhubung ke server Laravel untuk mengatur akun, toko, dan produk.',
    challenge:
      'Bikin tampilan belanja yang enak dipakai di HP sekaligus gampang dikelola pemilik toko.',
    solution: [
      'Membuat aplikasi mobile Android/iOS memakai Flutter dan Dart.',
      'Membangun server data (API) dengan Laravel dan database MySQL.',
    ],
    outcomes: [
      { label: 'Aplikasi HP', value: 'Flutter' },
      { label: 'Server', value: 'Laravel' },
      { label: 'Fokus', value: 'UMKM lokal' },
    ],
    stack: ['Flutter', 'Dart', 'Riverpod', 'Laravel', 'MySQL'],
    visualKind: 'image',
    image: '/projects/tolo-framed.jpg',
    links: [
      { label: 'Kode aplikasi HP', url: 'https://github.com/JexyDev/tolo_app', kind: 'github' },
      { label: 'Kode server API', url: 'https://github.com/JexyDev/tolo-api', kind: 'github' },
    ],
  },
  {
    id: 'studio-3d',
    title: 'JexyDev 3D Studio',
    subtitle: 'Eksperimen halaman 3D interaktif di browser',
    category: 'web-3d',
    categoryLabel: 'Web / 3D',
    year: '2026',
    status: 'Online',
    featured: false,
    role: 'Pembuat & frontend',
    summary:
      'Halaman web 3D interaktif yang bisa digeser dan dijelajahi langsung di browser menggunakan Three.js.',
    challenge:
      'Supaya tampilan 3D tetap mulus dibuka tanpa membuat laptop cepat panas.',
    solution: [
      'Dibuat dengan React, TypeScript, Three.js, dan React Three Fiber lalu dipublikasikan ke GitHub Pages.',
    ],
    outcomes: [
      { label: 'Teknologi', value: 'Three.js' },
      { label: 'Hosting', value: 'GitHub Pages' },
      { label: 'Status', value: 'Bisa dicoba' },
    ],
    stack: ['React', 'TypeScript', 'Three.js', 'Vite'],
    visualKind: 'studio3d',
    links: [
      { label: 'Buka demo 3D', url: 'https://jexydev.github.io/jexydev-3d-studio/', kind: 'live' },
      { label: 'Lihat di GitHub', url: 'https://github.com/JexyDev/jexydev-3d-studio', kind: 'github' },
    ],
  },
  {
    id: 'trainify',
    title: 'Trainify',
    subtitle: 'Dashboard panduan olahraga di rumah',
    category: 'arsip',
    categoryLabel: 'Arsip',
    year: '2025',
    status: 'Selesai',
    featured: false,
    role: 'Developer & desainer UI',
    summary:
      'Website untuk mencatat latihan, kalori, dan target olahraga harian di rumah — idenya muncul karena ingin tetap olahraga tanpa harus bayar gym.',
    challenge:
      'Menyusun tampilan dashboard yang gampang dibaca dan nyaman dibuka di HP.',
    solution: [
      'Mendesain tampilan di Figma dulu, lalu membangun aplikasinya dengan Laravel dan MySQL.',
    ],
    outcomes: [
      { label: 'Framework', value: 'Laravel' },
      { label: 'Desain', value: 'Figma' },
      { label: 'Tahun', value: '2025' },
    ],
    stack: ['PHP', 'Laravel', 'MySQL', 'Figma'],
    visualKind: 'image',
    image: '/projects/trainify.jpeg',
    links: [
      { label: 'Lihat di GitHub', url: 'https://github.com/JexyDev/TrainifyV1', kind: 'github' },
    ],
  },
  {
    id: 'tixid',
    title: 'TixID Clone',
    subtitle: 'Latihan website pemesanan tiket bioskop',
    category: 'arsip',
    categoryLabel: 'Arsip',
    year: '2025',
    status: 'Selesai',
    featured: false,
    role: 'Web developer',
    summary:
      'Proyek latihan di sekolah untuk memahami alur daftar film, kategori bioskop, dan pengelolaan database pakai Laravel.',
    challenge:
      'Menghubungkan data film, jadwal, dan transaksi dalam satu aplikasi.',
    solution: [
      'Membuat halaman daftar film dan fitur kelola data memakai Laravel, Bootstrap, dan MySQL.',
    ],
    outcomes: [
      { label: 'Fokus', value: 'Belajar CRUD' },
      { label: 'Database', value: 'MySQL' },
      { label: 'Tahun', value: '2025' },
    ],
    stack: ['PHP', 'Laravel', 'MySQL', 'Bootstrap'],
    visualKind: 'image',
    image: '/projects/tixid.jpeg',
    links: [
      { label: 'Lihat di GitHub', url: 'https://github.com/JexyDev/tixid', kind: 'github' },
    ],
  },
  {
    id: 'carbon',
    title: 'Carbon Insight',
    subtitle: 'Dashboard data intensitas karbon listrik UK',
    category: 'arsip',
    categoryLabel: 'Arsip',
    year: '2025',
    status: 'Selesai',
    featured: false,
    role: 'Frontend developer',
    summary:
      'Dashboard yang mengambil data terbuka intensitas karbon listrik di Inggris (real-time API) untuk menampilkan perbandingan nilai aktual dan perkiraan.',
    challenge:
      'Mengambil data dari API publik lalu menampilkannya dalam kartu yang jelas dan mudah dibandingkan.',
    solution: [
      'Membangun tampilan dashboard responsif menggunakan React dan fetch API.',
    ],
    outcomes: [
      { label: 'Fokus', value: 'Ambil data API' },
      { label: 'Tampilan', value: 'React' },
      { label: 'Tahun', value: '2025' },
    ],
    stack: ['React', 'JavaScript', 'API Publik', 'CSS'],
    visualKind: 'image',
    image: '/projects/carbon.jpeg',
    links: [
      { label: 'Lihat di GitHub', url: 'https://github.com/JexyDev/JejakCarbon', kind: 'github' },
    ],
  },
  {
    id: 'smart-iot',
    title: 'Simulasi Sensor Arduino Uno',
    subtitle: 'Rangkaian sensor suhu, gerak, dan jarak di Wokwi',
    category: 'arsip',
    categoryLabel: 'Arsip',
    year: '2024',
    status: 'Selesai',
    featured: false,
    role: 'Peserta IoT Club',
    summary:
      'Proyek awal di ekskul IoT SMK Wikrama: merangkai Arduino Uno dengan sensor suhu (DHT22), jarak (HC-SR04), gerak (PIR), LED indikator, dan layar LCD.',
    challenge:
      'Baru pertama kali menghubungkan kode program dengan rangkaian kabel dan sensor elektronik.',
    solution: [
      'Membuat simulasi rangkaian di Wokwi dan menulis kode pembacaan sensor dasar memakai C++.',
    ],
    outcomes: [
      { label: 'Board', value: 'Arduino Uno' },
      { label: 'Simulasi', value: 'Wokwi' },
      { label: 'Tahun', value: '2024' },
    ],
    stack: ['Arduino Uno', 'C++', 'DHT22', 'Wokwi'],
    visualKind: 'image',
    image: '/projects/iot.jpeg',
    links: [
      { label: 'Lihat di GitHub', url: 'https://github.com/JexyDev/hydrosense', kind: 'github' },
    ],
  },
];
