import type { EducationItem, Milestone } from '../types/portfolio.ts';

export const PROFILE = {
  fullName: 'Jeremy Darrell Andreas',
  shortName: 'Jeremy Darrell',
  handle: 'JexyDev',
  monogram: 'JD',
  role: 'Web & mobile developer',
  headlineTag: 'Kelas XII PPLG · SMK Wikrama Bogor',
  location: 'Bogor & Bandung',
  statusLabel: 'Terbuka untuk kerja junior, freelance, atau kolaborasi',
  school: 'SMK Wikrama Bogor',
  program: 'Pengembangan Perangkat Lunak dan Gim (PPLG)',
  philosophy:
    'Menurut saya, aplikasi yang bagus itu simpel dipakai, kodenya rapi, dan benar-benar membantu orang.',
  intro:
    'Halo, saya Jeremy. Saya suka bikin aplikasi web dan HP yang jelas cara pakainya. Selama 6 bulan terakhir (Juli–Desember 2026), saya PKL di PT. Makerindo Prima Solusi di Bandung dan ikut mengerjakan aplikasi berseka.id.',
  cvPath: '/cv-jeremy.html',
  portrait: '/projects/jeremy-portrait.jpg',
  signature: '/projects/jd-signature.png',
  bassPhoto: '/projects/jeremy-bass-thcup.jpg',
  portfolioUrl: 'https://personal-website-portofolio-two.vercel.app',
  contact: {
    email: 'jeremyddarell@gmail.com',
    phoneDisplay: '+62 817-6695-922',
    whatsappUrl:
      'https://wa.me/628176695922?text=Halo%20Jeremy%2C%20saya%20lihat%20portofolio%20kamu%20dan%20mau%20ngobrol%20soal%20kerja%20sama.',
    github: 'https://github.com/JexyDev',
    linkedin: 'https://www.linkedin.com/in/jereexy/',
    instagram: 'https://instagram.com/jeree.xy',
    studio3d: 'https://jexydev.github.io/jexydev-3d-studio/',
    berseka: 'https://berseka.id',
    formspreeEndpoint: 'https://formspree.io/f/mykoldal',
  },
} as const;

export interface HighlightStat {
  id: string;
  target: number;
  suffix?: string;
  unit?: string;
  label: string;
  detail: string;
  note: string;
  actionLabel: string;
  actionKind: 'route' | 'project' | 'cert';
  actionTarget: string;
}

export const PROOF_STATS: HighlightStat[] = [
  {
    id: 'pkl',
    target: 6,
    unit: 'bulan',
    label: 'Pengalaman PKL',
    detail: 'PT. Makerindo Prima Solusi',
    note: 'Menjalani PKL pada 21 Juli – 4 Desember 2026 di Divisi Software Development, Bandung, dengan predikat BAIK.',
    actionLabel: 'Lihat detail PKL',
    actionKind: 'route',
    actionTarget: '/experience',
  },
  {
    id: 'database',
    target: 83,
    unit: 'tabel',
    label: 'Struktur database',
    detail: 'Pada aplikasi berseka.id',
    note: 'Merancang dan merawat tabel PostgreSQL untuk presensi KKN, penilaian dosen, pelaporan warga, hingga e-sertifikat.',
    actionLabel: 'Buka detail BERSEKA',
    actionKind: 'project',
    actionTarget: 'berseka',
  },
  {
    id: 'commits',
    target: 1374,
    unit: 'commit',
    label: 'Kontribusi kode',
    detail: 'HEAD repositori BERSEKA',
    note: '1.374 commit non-merge milik saya dari total 2.437 commit non-merge tim pada branch HEAD yang diperiksa.',
    actionLabel: 'Buka detail BERSEKA',
    actionKind: 'project',
    actionTarget: 'berseka',
  },
  {
    id: 'projects',
    target: 10,
    unit: 'proyek',
    label: 'Karya terdokumentasi',
    detail: 'Web, security, mobile, IoT & 3D',
    note: 'Mulai dari open-source AgentGate v1.2.0 (MIT), aplikasi tim berseka.id & Bitanic, proyek sekolah JerrTech, Flutter, hingga eksperimen 3D.',
    actionLabel: 'Lihat semua proyek',
    actionKind: 'route',
    actionTarget: '/projects',
  },
];

export const MILESTONES: Milestone[] = [
  {
    year: '2026',
    title: 'PKL di Bandung & proyek nyata',
    summary:
      'Enam bulan (21 Juli – 4 Desember 2026) PKL di PT. Makerindo Prima Solusi. Ikut mengerjakan aplikasi berseka.id dan merapikan repositori Bitanic. Di sekolah, saya juga bikin JerrTech dan halaman 3D interaktif.',
    outcome: 'Lulus PKL dengan predikat BAIK',
  },
  {
    year: '2025',
    title: 'Mulai bikin aplikasi utuh',
    summary:
      'Belajar lebih serius soal server dan database pakai Laravel & Express, lalu mulai bikin aplikasi HP (Bogor Tolo) pakai Flutter. Di tahun ini juga ikut band dan juara 1 di TH CUP.',
    outcome: 'Bisa bangun web & aplikasi HP dari nol',
  },
  {
    year: '2024',
    title: 'Awal belajar ngoding',
    summary:
      'Masuk jurusan PPLG di SMK Wikrama Bogor. Mulai dari HTML, CSS, JavaScript, database, sampai coba-coba rangkaian sensor Arduino di ekskul IoT.',
    outcome: 'Lulus kelas dasar web Dicoding & SoloLearn',
  },
];

export const EDUCATION: EducationItem[] = [
  {
    school: 'SMK Wikrama Bogor',
    program: 'Pengembangan Perangkat Lunak dan Gim (PPLG)',
    period: '2024 – 2027',
    location: 'Kota Bogor, Jawa Barat',
    note: 'Belajar dengan moto "Ilmu yang Amaliah, Amal yang Ilmiah, Akhlakul Karimah". Banyak praktik bikin website, aplikasi HP, dan aktif di IoT Club.',
    highlights: [
      'Website (React, TypeScript, Tailwind)',
      'Server & API (Express, Laravel)',
      'Database (PostgreSQL, MySQL)',
      'Aplikasi HP (Flutter & Dart)',
      'Rangkaian sensor (Arduino & IoT)',
      'Kerja tim dengan Git & Docker',
    ],
  },
  {
    school: 'SMP Mardi Yuana',
    program: 'Sekolah Menengah Pertama',
    period: '2022 – 2024',
    location: 'Kota Bogor, Jawa Barat',
    note: 'Masa belajar dasar akademik, disiplin, dan mulai tertarik sama komputer serta musik.',
  },
  {
    school: 'SD Mardi Yuana',
    program: 'Sekolah Dasar',
    period: '2017 – 2022',
    location: 'Kota Bogor, Jawa Barat',
    note: 'Awal mula senang mencoba hal kreatif dan mengutak-atik komputer.',
  },
];

export const REFERENCES = [
  {
    name: 'Dr. Agus Mulyana, S.Kom., M.T.',
    role: 'Direktur Utama',
    organization: 'PT. Makerindo Prima Solusi · Dosen UNIKOM',
  },
  {
    name: 'Sofyan Herdiana, S.E.',
    role: 'HRD dan Pembimbing Lapangan',
    organization: 'PT. Makerindo Prima Solusi',
  },
  {
    name: 'Juliana Mansur, S.Kom.',
    role: 'Kapro PPLG dan Pembimbing Sekolah',
    organization: 'SMK Wikrama Bogor',
  },
] as const;

export const BEYOND_CODE = [
  {
    title: 'Main bass di band',
    detail: 'Juara 1 lomba band TH CUP 2025. Seru karena melatih kompak bareng tim dan tetap tenang pas tampil di panggung.',
  },
  {
    title: 'Suka oprek Linux & laptop',
    detail: 'Sehari-hari pakai Fedora Linux. Dari kebiasaan bersihin dan rapihin laptop sendiri, akhirnya kepikiran bikin layanan JerrTech buat teman sekolah.',
  },
  {
    title: 'Olahraga di rumah',
    detail: 'Rutin latihan ringan biar badan tetap fit. Dari situ juga muncul ide bikin website Trainify.',
  },
] as const;
