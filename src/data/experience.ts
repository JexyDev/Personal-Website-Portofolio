import type { ExperienceItem } from '../types/portfolio.ts';

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: 'makerindo-pkl',
    company: 'PT. Makerindo Prima Solusi',
    role: 'Web Developer & Pengatur Repositori (PKL)',
    type: 'Magang Industri',
    location: 'Bojongsoang, Bandung',
    period: '21 Juli – 4 Desember 2026',
    badge: 'Predikat: BAIK',
    summary:
      'Selama 6 bulan PKL, saya menjadi salah satu pengembang utama aplikasi berseka.id bersama UNIKOM untuk pencatatan sampah dan kegiatan KKN di 75 RW Kecamatan Coblong. Di bulan terakhir, saya juga membantu merapikan kode dan alur rilis pada proyek Bitanic.',
    highlights: [
      'Membangun tampilan web (React) dan server data (Express, TypeScript) yang melayani 14 jenis pengguna berbeda.',
      'Merancang database PostgreSQL berisi 83 tabel agar data presensi, nilai, dan laporan tetap rapi dan aman.',
      'Membuat fitur pengecekan lokasi absen agar tidak bisa dipalsukan, halaman survei lapangan, kalkulator nilai akhir otomatis, serta e-sertifikat PDF ber-QR code.',
      'Memperbaiki masalah yang ditemui langsung oleh pengguna (seperti halaman logbook di iPhone Safari) dan menyusun panduan uji coba untuk tim.',
      'Di proyek Bitanic (Laravel 12), merapikan alur kerja Git tim menjadi 3 tahap serta memasang pengecekan kode dan keamanan otomatis di GitHub.',
    ],
    metrics: [
      { label: 'Durasi', value: '6 bulan' },
      { label: 'Tabel database', value: '83 tabel' },
      { label: 'Perubahan kode', value: '1.371+' },
      { label: 'Endpoint API', value: '727' },
    ],
    stack: [
      'TypeScript',
      'React',
      'Express',
      'Prisma',
      'PostgreSQL',
      'Redis',
      'Laravel',
      'Docker',
      'GitHub Actions',
    ],
    certificateRef: '023/SERT-PKL/MPS/XII/2026',
    projectIds: ['berseka', 'bitanic'],
  },
  {
    id: 'jerrtech-pkk',
    company: 'JerrTech (Proyek Sekolah PKK)',
    role: 'Pembuat & Teknisi',
    type: 'Usaha Kecil / Proyek Kelas XII',
    location: 'SMK Wikrama Bogor',
    period: 'Oktober 2026 – Sekarang',
    badge: 'Aktif',
    summary:
      'Membuat website layanan perawatan dan pembersihan laptop siswa agar proses pemesanan, cek gejala, hingga kartu garansi terasa jelas dan transparan.',
    highlights: [
      'Menyusun pertanyaan survei langsung ke siswa untuk mengetahui masalah laptop yang paling sering terjadi.',
      'Membuat fitur cek gejala otomatis, pelacak status servis 5 tahap, dan struk garansi 14 hari siap cetak.',
      'Menjaga keamanan server dan membuat tampilan ringan yang nyaman dibuka dari HP.',
    ],
    metrics: [
      { label: 'Garansi', value: '14 hari' },
      { label: 'Pelacakan', value: '5 tahap' },
      { label: 'Akses', value: 'HP & laptop' },
    ],
    stack: ['Node.js', 'Express', 'HTML & CSS', 'PWA'],
    projectIds: ['jerrtech'],
  },
];
