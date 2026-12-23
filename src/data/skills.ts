import type { SkillDomain } from '../types/portfolio.ts';

export const SKILL_DOMAINS: SkillDomain[] = [
  {
    id: 'frontend',
    title: 'Tampilan Web',
    shortTitle: 'Frontend',
    summary: 'Membuat halaman web yang rapi, cepat dibuka di HP maupun laptop, dan mudah digunakan.',
    items: ['React', 'TypeScript', 'Tailwind CSS', 'Vite', 'Motion', 'Three.js'],
    projectIds: ['berseka', 'studio-3d', 'jerrtech', 'carbon'],
  },
  {
    id: 'backend',
    title: 'Server & API',
    shortTitle: 'Backend',
    summary: 'Mengatur logika aplikasi, login, hak akses pengguna, dan pengiriman data ke frontend.',
    items: ['Node.js', 'Express', 'Laravel', 'PHP', 'REST API', 'Redis'],
    projectIds: ['berseka', 'bitanic', 'jerrtech', 'tolo'],
  },
  {
    id: 'database',
    title: 'Database',
    shortTitle: 'Database',
    summary: 'Merancang penyimpanan data yang terstruktur, cepat dicari, dan aman saat banyak pengguna mengaksesnya.',
    items: ['PostgreSQL', 'Prisma', 'MySQL', 'SQLite', 'Eloquent'],
    projectIds: ['berseka', 'bitanic', 'trainify', 'tixid'],
  },
  {
    id: 'mobile-iot',
    title: 'Mobile & IoT',
    shortTitle: 'Mobile & IoT',
    summary: 'Membuat aplikasi Android/iOS dan menghubungkan sensor perangkat keras ke website.',
    items: ['Flutter', 'Dart', 'Riverpod', 'ESP32', 'Arduino', 'Modbus RS485'],
    projectIds: ['tolo', 'bitanic', 'smart-iot'],
  },
  {
    id: 'devops',
    title: 'Kerja Tim & Server',
    shortTitle: 'Tools & Rilis',
    summary: 'Menjaga alur kerja tim lewat Git, mengetes kode sebelum rilis, dan memasang aplikasi di server.',
    items: ['Git & GitHub', 'Docker', 'GitHub Actions', 'Nginx', 'Linux Fedora', 'Postman'],
    projectIds: ['bitanic', 'berseka', 'jerrtech'],
  },
];
