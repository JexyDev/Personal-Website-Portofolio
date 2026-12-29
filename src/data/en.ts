import type {
  Certificate,
  EducationItem,
  ExperienceItem,
  Milestone,
  Project,
  ProjectCategory,
  SkillDomain,
} from '../types/portfolio.ts';
import type { Language } from '../context/LanguageContext.tsx';

export interface WorkStep {
  step: string;
  title: string;
  summary: string;
  example: string;
}

export const WORK_STEPS_ID: WorkStep[] = [
  {
    step: '01',
    title: 'Dengarkan masalah',
    summary:
      'Saya mulai dari bertanya siapa yang memakai aplikasi dan bagian mana yang paling bikin repot.',
    example:
      'Di JerrTech, saya menyebar survei ke teman-teman sekolah dulu supaya tahu keluhan laptop yang paling sering muncul.',
  },
  {
    step: '02',
    title: 'Susun alur & data',
    summary:
      'Sebelum menulis banyak kode, saya rapikan dulu alur halaman dan susunan tabel database supaya tidak berantakan nanti.',
    example:
      'Di berseka.id, aturan akses 14 jenis pengguna dan relasi 83 model Prisma dirancang jelas supaya data tetap konsisten.',
  },
  {
    step: '03',
    title: 'Bangun & coba langsung',
    summary:
      'Kode dibagi per fitur kecil, dicek di HP maupun laptop, lalu dites supaya tidak ada tombol mati atau data hilang.',
    example:
      'Selama PKL, saya memperbaiki tampilan logbook yang bermasalah di iPhone Safari setelah menerima laporan langsung.',
  },
  {
    step: '04',
    title: 'Rilis & rawat',
    summary:
      'Setiap pembaruan dicek otomatis sebelum online, dan dicatat rapi supaya gampang dilanjutkan tim.',
    example:
      'Di Bitanic, alur kerja Git dirapikan jadi 3 tahap dengan pengecekan kode otomatis di GitHub (SQLite & PostgreSQL).',
  },
];

export const WORK_STEPS_EN: WorkStep[] = [
  {
    step: '01',
    title: 'Understand the problem',
    summary:
      'I start by clarifying who will use the app and which workflow currently causes the most friction.',
    example:
      'For JerrTech, I surveyed classmates first to identify the most common laptop issues before designing the symptom checker.',
  },
  {
    step: '02',
    title: 'Structure flows & data',
    summary:
      'Before writing lots of code, I map out user flows and relational schemas so data stays consistent as features grow.',
    example:
      'On berseka.id, multi-role access rules and 83 Prisma models on PostgreSQL were documented with PRD, SRS, SDD, and ERD specs.',
  },
  {
    step: '03',
    title: 'Build & test on real devices',
    summary:
      'I ship small incremental changes, verify on both mobile and desktop browsers, and add automated checks where practical.',
    example:
      'During my internship, real-device testing caught logbook layout bugs on iPhone Safari that desktop checks missed.',
  },
  {
    step: '04',
    title: 'Release & maintain',
    summary:
      'Updates pass automated checks before deploy, and decisions are documented clearly so teammates can pick them up.',
    example:
      'On Bitanic, I configured a 3-tier Git flow with automated Laravel CI running against both SQLite and PostgreSQL 17.',
  },
];

export const PROFILE_TEXT_EN = {
  role: 'Full-Stack & Backend Developer',
  headlineTag: 'Grade 12 PPLG Student · SMK Wikrama Bogor',
  location: 'Bogor & Bandung, Indonesia',
  statusLabel: 'Open to junior developer roles, internships, or collaboration',
  program: 'Software and Game Development (PPLG)',
  philosophy:
    'Good software is simple to use, clearly structured under the hood, and honest about its trade-offs and limitations.',
  intro:
    'Hi, I am Jeremy. I enjoy building practical, well-documented web and mobile apps. From July to December 2026, I completed a 6-month Full-Stack Developer internship at PT. Makerindo Prima Solusi (Bandung), contributing to berseka.id and Bitanic.',
  cvPath: '/cv-jeremy-en.html',
};

export const PROOF_STATS_EN: Record<
  string,
  { unit: string; label: string; detail: string; note: string; actionLabel: string }
> = {
  pkl: {
    unit: 'months',
    label: 'Internship (PKL)',
    detail: 'PT. Makerindo Prima Solusi',
    note: 'Completed a 6-month vocational internship (Jul 21 – Dec 4, 2026) in the Software Development division, Bandung, with a BAIK evaluation.',
    actionLabel: 'View internship',
  },
  database: {
    unit: 'models',
    label: 'Database schema',
    detail: 'Inside berseka.id',
    note: 'Designed and maintained an 83-model PostgreSQL/Prisma schema covering field attendance, grading, waste records, and e-certificates.',
    actionLabel: 'Open BERSEKA details',
  },
  commits: {
    unit: 'commits',
    label: 'Verified commits',
    detail: 'HEAD of BERSEKA repo',
    note: '1,374 non-merge commits authored out of 2,437 total team non-merge commits on the inspected HEAD branch.',
    actionLabel: 'Open BERSEKA details',
  },
  projects: {
    unit: 'projects',
    label: 'Documented work',
    detail: 'Web, mobile, IoT & 3D',
    note: 'From internship team platforms (berseka.id, Bitanic) to school entrepreneurship apps, Flutter prototypes, and WebGL experiments.',
    actionLabel: 'Browse all projects',
  },
};

export const MILESTONES_EN: Record<string, Milestone> = {
  '2026': {
    year: '2026',
    title: 'Internship in Bandung & team shipping',
    summary:
      'Completed a 6-month PKL (Jul 21 – Dec 4, 2026) at PT. Makerindo Prima Solusi. Contributed to berseka.id and Bitanic CI/CD pipelines, and built JerrTech plus an interactive 3D studio.',
    outcome: 'Completed internship (evaluation: BAIK)',
  },
  '2025': {
    year: '2025',
    title: 'Building full-stack & mobile apps',
    summary:
      'Focused deeper on backends and relational databases using Laravel and Express, built a Flutter marketplace prototype (Bogor Tolo), and won 1st place at TH CUP band competition.',
    outcome: 'Shipped end-to-end web & mobile prototypes',
  },
  '2024': {
    year: '2024',
    title: 'Starting software engineering',
    summary:
      'Joined the PPLG program at SMK Wikrama Bogor. Learned HTML, CSS, JavaScript, SQL fundamentals, and Arduino sensor simulations in IoT Club.',
    outcome: 'Completed foundational Dicoding & SoloLearn courses',
  },
};

export const EDUCATION_EN: Record<string, Partial<EducationItem>> = {
  'SMK Wikrama Bogor': {
    program: 'Software and Game Development (PPLG)',
    location: 'Bogor, West Java, Indonesia',
    note: 'Hands-on vocational program emphasizing web engineering, mobile apps, relational databases, and active participation in the IoT Club.',
    highlights: [
      'Web (React, TypeScript, Tailwind)',
      'Backend & APIs (Express, Laravel)',
      'Databases (PostgreSQL, MySQL)',
      'Mobile Apps (Flutter & Dart)',
      'Sensors & IoT (Arduino, Wokwi)',
      'Teamwork with Git & Docker',
    ],
  },
  'SMP Mardi Yuana': {
    program: 'Junior High School',
    location: 'Bogor, West Java, Indonesia',
    note: 'Built academic fundamentals and discovered an interest in computers and music.',
  },
  'SD Mardi Yuana': {
    program: 'Elementary School',
    location: 'Bogor, West Java, Indonesia',
    note: 'Early curiosity for creative projects and tinkering with computers.',
  },
};

export const REFERENCES_EN = [
  {
    name: 'Dr. Agus Mulyana, S.Kom., M.T.',
    role: 'Managing Director',
    organization: 'PT. Makerindo Prima Solusi · Lecturer, UNIKOM',
  },
  {
    name: 'Sofyan Herdiana, S.E.',
    role: 'HRD & Field Mentor',
    organization: 'PT. Makerindo Prima Solusi',
  },
  {
    name: 'Juliana Mansur, S.Kom.',
    role: 'Head of PPLG Program & School Mentor',
    organization: 'SMK Wikrama Bogor',
  },
];

export const BEYOND_CODE_EN: { title: string; detail: string }[] = [
  {
    title: 'Playing bass in a band',
    detail:
      '1st place at TH CUP 2025 band competition. It keeps me practiced in tight teamwork and staying calm on stage.',
  },
  {
    title: 'Tinkering with Fedora Linux & hardware',
    detail:
      'Daily driver is Fedora Linux. Maintaining and cleaning laptops myself sparked the idea for JerrTech at school.',
  },
  {
    title: 'Home workouts',
    detail:
      'Consistent light workouts to stay fit—which also inspired building the Trainify dashboard prototype.',
  },
];

export const EXPERIENCES_EN: Record<string, Partial<ExperienceItem>> = {
  'makerindo-pkl': {
    role: 'Full-Stack Developer Intern (PKL)',
    type: 'Vocational Internship',
    location: 'Bojongsoang, Bandung, Indonesia',
    period: 'Jul 21 – Dec 4, 2026',
    badge: 'Evaluation: BAIK',
    summary:
      'During a 6-month internship, I contributed to two team-built software platforms: BERSEKA (berseka.id, built with UNIKOM for waste tracking and KKN operations in Coblong District) and Bitanic (a Laravel 12 smart-agriculture platform).',
    highlights: [
      'Contributed 1,374 verified non-merge commits (out of 2,437 team non-merge commits on HEAD) across React/TypeScript frontend views and Express/Prisma APIs.',
      'Maintained an 83-model PostgreSQL schema and 662 Express route definitions across 54 route files with role-based access scoping.',
      'Built geolocation-checked attendance validation, field survey flows, passing-grade calculations, and async QR-enabled PDF e-certificates.',
      'Debugged mobile browser issues (including iPhone Safari logbook layout bugs) and authored PRD, SRS, SDD, ERD, and staging QC docs.',
      'On Bitanic (35 of 458 team commits on HEAD), configured 3-tier Git flow, PHP 8.4 CI running both SQLite & PostgreSQL 17 tests, and pinned SSH host keys for staging deploys.',
    ],
    metrics: [
      { label: 'Duration', value: '6 mo' },
      { label: 'Prisma models', value: '83' },
      { label: 'Commits (HEAD)', value: '1,374' },
      { label: 'Route defs', value: '662' },
    ],
  },
  'jerrtech-pkk': {
    role: 'Creator & Technician',
    type: 'School Entrepreneurship Project (Grade 12)',
    location: 'SMK Wikrama Bogor',
    period: 'Oct 2026 – Present',
    badge: 'Active',
    summary:
      'Built a lightweight laptop maintenance and diagnostics web app for students so booking, symptom triage, and 14-day warranty tracking stay transparent.',
    highlights: [
      'Surveyed classmates first to prioritize the most common laptop overheating and slowdown complaints.',
      'Implemented a 30-second symptom checker, 5-stage repair tracker, Q&A forum, and printable 14-day warranty card.',
      'Kept the server lightweight with PWA patterns designed for mobile browsers.',
    ],
    metrics: [
      { label: 'Warranty', value: '14 days' },
      { label: 'Tracking', value: '5 stages' },
      { label: 'Access', value: 'Mobile & web' },
    ],
  },
};

export const PROJECTS_EN: Record<string, Partial<Project>> = {
  skillguard: {
    subtitle: 'Zero-dependency static security scanner for AI agent skills, MCP & GitHub Actions',
    categoryLabel: 'Backend & Security',
    role: 'Creator & Maintainer (Open-Source)',
    summary:
      'Open-source MIT CLI and composite GitHub Action with zero runtime dependencies for scanning SKILL.md packs, agent hooks, mcp.json configs, and GitHub Actions workflows before installation.',
    challenge:
      'Engineering teams installing third-party AI agent skills and MCP servers face prompt-injection smuggling, Trojan Source Unicode tricks, hardcoded secrets, unpinned npx drift, and risky CI/CD workflows.',
    solution: [
      'Engineered 35 detection rules across 8 categories (prompt injection with negation/HTTP-route guards, Unicode stealth, shell exec, secrets, data exfiltration, MCP supply-chain, GitHub Actions CI/CD, and SKILL.md hygiene).',
      'Built deterministic text, JSON, Markdown, and SARIF 2.1.0 reporters plus a reusable GitHub Action (action.yml) for CI gating.',
      'Verified with 21/21 passing tests across 7 suites, 0/100 self-scan, and automated AgentGate CI integration.',
    ],
    outcomes: [
      { label: 'Rules', value: '35 / 8 categories' },
      { label: 'Tests', value: '21/21 pass' },
      { label: 'Runtime deps', value: '0 deps' },
    ],
    links: [
      { label: 'GitHub repo (MIT)', url: 'https://github.com/JexyDev/skillguard', kind: 'github' },
      { label: 'Release v1.1.0', url: 'https://github.com/JexyDev/skillguard/releases/tag/v1.1.0', kind: 'github' },
    ],
  },
  agentgate: {
    subtitle: 'Open-source multi-tenant MCP security gateway (Learning project)',
    categoryLabel: 'Backend & Security',
    role: 'Creator & Developer (Learning project)',
    summary:
      'Open-source MIT prototype exploring security guardrails for Model Context Protocol (MCP) tool calls in TypeScript, Node.js 22, and React 19. Local runtime still uses node:sqlite.',
    challenge:
      'AI agents calling external tools need guardrails against secret leakage, unreviewed destructive actions, and SSRF requests to private networks.',
    solution: [
      'Built a 5-stage interception pipeline: 5-role fail-closed RBAC, token-bucket rate limiting, DLP redaction (including Indonesian NIK & Shannon-entropy token detection), cached declarative policies, and HITL approval queue.',
      'Added an AES-256-GCM Secret Vault, SHA-256 hash-chain audit logs, HTTP upstream proxy with v1.1.1 SSRF hardening (IPv6, CGNAT, .local/.internal), persistent Idempotency-Key replay, and a PostgreSQL 16 FORCE RLS helper.',
      'Shipped v1.4.0 modular SRP refactor and full CRUD UI/API parity across a 10-view React 19 control plane, verified with 27/27 passing automated tests across 11 suites (node:test).',
    ],
    outcomes: [
      { label: 'Tests', value: '27/27 pass' },
      { label: 'License', value: 'MIT (Public)' },
      { label: 'p50 dry-run', value: '0.291 ms*' },
    ],
    links: [
      { label: 'GitHub repo (MIT)', url: 'https://github.com/JexyDev/agentgate', kind: 'github' },
    ],
  },
  berseka: {
    subtitle: 'Smart waste sorting & KKN field governance platform (Team project)',
    categoryLabel: 'Flagship',
    status: 'Dipakai langsung',
    role: 'Full-Stack Developer Intern (Team project)',
    summary:
      'Team-built platform with UNIKOM for waste-sorting records and KKN field activity monitoring across RW communities in Coblong, Bandung. Source repository is private.',
    challenge:
      'Field records were fragmented. The system needed boundary-scoped multi-role access, location checks on attendance, and reliable mobile browser usability.',
    solution: [
      'Built React/TypeScript views and Express/Prisma APIs across 54 route files (662 route definitions).',
      'Maintained an 83-model PostgreSQL schema covering attendance, grading, waste records, and audit trails.',
      'Implemented Haversine location checks, Zod-validated XLSX imports, and BullMQ/Redis PDF+QR e-certificates.',
      'Fixed real-device iPhone Safari layout issues and kept PRD, SRS, SDD, ERD, and QC docs aligned.',
    ],
    outcomes: [
      { label: 'Prisma models', value: '83' },
      { label: 'Route defs', value: '662' },
      { label: 'My commits', value: '1,374' },
    ],
    links: [
      { label: 'Open berseka.id', url: 'https://berseka.id', kind: 'live' },
      {
        label: 'Public case study',
        url: 'https://github.com/JexyDev/JexyDev/blob/main/BERSEKA_CASE_STUDY.md',
        kind: 'docs',
      },
    ],
  },
  bitanic: {
    subtitle: 'Vocational smart-agriculture platform & CI/CD guardrails (Team project)',
    categoryLabel: 'IoT & Backend',
    role: 'Backend & CI/CD Contributor (Team project)',
    summary:
      'Collaborative Laravel 12 platform connecting agricultural school partners and lab soil-sensor workflows. Source repository is private for team/school maintenance.',
    challenge:
      'With multiple contributors editing one shared repo, changes needed automated checks against the real database engine and safer staging deploys.',
    solution: [
      'Configured a 3-tier Git flow (main, staging, development) with CODEOWNERS, PR templates, and branch protection hooks.',
      'Set up GitHub Actions CI running PHP 8.4, Laravel Pint, and PHPUnit across both SQLite and PostgreSQL 17 with Vite builds.',
      'Switched staging deploys to pinned SSH host keys (StrictHostKeyChecking=yes) deploying exact CI-passed commit SHAs.',
    ],
    outcomes: [
      { label: 'Git flow', value: '3 tiers' },
      { label: 'CI DBs', value: 'SQLite+PG17' },
      { label: 'My commits', value: '35 / 458' },
    ],
    links: [
      { label: 'GitHub profile (private repo)', url: 'https://github.com/JexyDev', kind: 'github' },
    ],
  },
  jerrtech: {
    subtitle: 'Student laptop maintenance & diagnostics web app',
    categoryLabel: 'Flagship',
    role: 'Creator & Technician',
    summary:
      'Grade 12 entrepreneurship project helping students triage laptop symptoms, book servicing, track repair progress, and keep a printable 14-day warranty card.',
    challenge:
      'Many student laptops overheated during coding labs, while outside repair shops raised cost and data-privacy concerns.',
    solution: [
      'Built a 30-second symptom checker giving immediate maintenance suggestions.',
      'Added booking forms, 5-stage progress tracking, Q&A forum, and printable warranty slips.',
      'Kept backend routes lightweight, rate-limited, and comfortable on mobile browsers.',
    ],
    outcomes: [
      { label: 'Warranty', value: '14 days' },
      { label: 'Triage', value: '30 sec' },
      { label: 'Access', value: 'Mobile & web' },
    ],
    links: [
      { label: 'View GitHub profile', url: 'https://github.com/JexyDev', kind: 'github' },
    ],
  },
  tolo: {
    subtitle: 'Hyperlocal SME mobile marketplace prototype',
    categoryLabel: 'Mobile',
    role: 'Web & Mobile Developer',
    summary:
      'Cross-platform mobile marketplace connecting local merchants in Bogor with a decoupled Laravel REST API for accounts, stores, and products.',
    challenge:
      'Balancing a clean mobile shopping flow with straightforward merchant catalog management.',
    solution: [
      'Built the Android/iOS client using Flutter, Dart, and Riverpod.',
      'Connected it to a Laravel REST API backed by MySQL.',
    ],
    outcomes: [
      { label: 'Client', value: 'Flutter' },
      { label: 'API', value: 'Laravel' },
      { label: 'Scope', value: 'Prototype' },
    ],
    links: [
      { label: 'Mobile app repo', url: 'https://github.com/JexyDev/tolo_app', kind: 'github' },
      { label: 'REST API repo', url: 'https://github.com/JexyDev/tolo-api', kind: 'github' },
    ],
  },
  'studio-3d': {
    subtitle: 'Interactive browser 3D WebGL showcase',
    categoryLabel: 'Web / 3D',
    role: 'Creator & Frontend Developer',
    summary:
      'Interactive 3D browser experiment built with Three.js and React Three Fiber, deployed on GitHub Pages.',
    challenge: 'Keeping interactive 3D scenes smooth on modest laptops without heavy load times.',
    solution: [
      'Built with React, TypeScript strict mode, Three.js, React Three Fiber, and Vite.',
    ],
    outcomes: [
      { label: 'Engine', value: 'Three.js' },
      { label: 'Host', value: 'GitHub Pages' },
      { label: 'Status', value: 'Live demo' },
    ],
    links: [
      { label: 'Open 3D demo', url: 'https://jexydev.github.io/jexydev-3d-studio/', kind: 'live' },
      { label: 'View on GitHub', url: 'https://github.com/JexyDev/jexydev-3d-studio', kind: 'github' },
    ],
  },
  trainify: {
    subtitle: 'Home workout tracking dashboard',
    categoryLabel: 'Archive',
    role: 'Developer & UI Designer',
    summary:
      'Personal web project to log home workouts, calories, and daily fitness goals—inspired by staying active without a gym membership.',
    challenge: 'Designing a readable dashboard that stays convenient on mobile screens.',
    solution: ['Designed wireframes in Figma first, then built the app with Laravel and MySQL.'],
    outcomes: [
      { label: 'Framework', value: 'Laravel' },
      { label: 'Design', value: 'Figma' },
      { label: 'Year', value: '2025' },
    ],
    links: [{ label: 'View on GitHub', url: 'https://github.com/JexyDev/TrainifyV1', kind: 'github' }],
  },
  tixid: {
    subtitle: 'Cinema ticket booking learning project',
    categoryLabel: 'Archive',
    role: 'Web Developer',
    summary:
      'School learning project practicing movie listings, cinema categories, and relational CRUD workflows in Laravel.',
    challenge: 'Connecting movie records, schedules, and transactions cleanly inside one app.',
    solution: ['Implemented listing views and admin management using Laravel, Bootstrap, and MySQL.'],
    outcomes: [
      { label: 'Focus', value: 'CRUD basics' },
      { label: 'Database', value: 'MySQL' },
      { label: 'Year', value: '2025' },
    ],
    links: [{ label: 'View on GitHub', url: 'https://github.com/JexyDev/tixid', kind: 'github' }],
  },
  carbon: {
    subtitle: 'UK electricity carbon intensity dashboard',
    categoryLabel: 'Archive',
    role: 'Frontend Developer',
    summary:
      'Dashboard pulling open carbon-intensity data from a public UK API to compare actual and forecast values.',
    challenge: 'Transforming live API responses into clear side-by-side comparison cards.',
    solution: ['Built a responsive React frontend consuming the public API.'],
    outcomes: [
      { label: 'Focus', value: 'Public API' },
      { label: 'UI', value: 'React' },
      { label: 'Year', value: '2025' },
    ],
    links: [{ label: 'View on GitHub', url: 'https://github.com/JexyDev/JejakCarbon', kind: 'github' }],
  },
  'smart-iot': {
    subtitle: 'Arduino Uno sensor simulation in Wokwi',
    categoryLabel: 'Archive',
    role: 'IoT Club Member',
    summary:
      'Early IoT Club exercise connecting Arduino Uno with temperature (DHT22), ultrasonic distance (HC-SR04), PIR motion, LED indicators, and an LCD display.',
    challenge: 'First experience bridging C++ firmware logic with virtual wiring and sensors.',
    solution: ['Simulated circuits in Wokwi and wrote basic C++ sensor-reading routines.'],
    outcomes: [
      { label: 'Board', value: 'Arduino Uno' },
      { label: 'Simulator', value: 'Wokwi' },
      { label: 'Year', value: '2024' },
    ],
    links: [{ label: 'View on GitHub', url: 'https://github.com/JexyDev/hydrosense', kind: 'github' }],
  },
};

export const CERTIFICATES_EN: Record<string, Partial<Certificate>> = {
  'pkl-makerindo': {
    title: 'Vocational Internship Certificate (PKL)',
    date: 'Dec 2026',
    summary:
      'Completed a 6-month internship in the Software Development division (Jul 21 – Dec 4, 2026) with a BAIK evaluation.',
  },
  'dicoding-python': {
    title: 'Getting Started with Python Programming',
    date: 'Feb 2026',
    summary:
      'Python fundamentals, data handling, loops, and program logic. Valid through February 2029.',
  },
  'dicoding-prompt': {
    title: 'Prompt Engineering for Software Developers',
    date: 'Nov 2025',
    summary:
      'Practical techniques for structuring instructions safely when working alongside AI tools. Valid through November 2028.',
  },
  'dicoding-web': {
    title: 'Web Programming Basics',
    date: 'Oct 2024',
    summary: 'Foundational HTML and CSS page structure and styling. Valid through October 2027.',
  },
  'dicoding-js': {
    title: 'JavaScript Fundamentals',
    summary: 'Core JavaScript logic for building interactive web pages.',
  },
  'wikrama-k3': {
    title: 'Occupational Health & Safety (K3)',
    summary: 'Workplace ergonomics, safety basics, and healthy computer habits.',
  },
  'sololearn-html': {
    title: 'HTML Basic',
    summary: 'First certificate earned when starting web development.',
  },
  'th-cup-2025': {
    title: '1st Place — TH CUP 2025 Band Competition',
    summary: 'Played bass in a student band—building tight teamwork and composure on stage.',
  },
};

export const SKILL_DOMAINS_EN: Record<string, Partial<SkillDomain>> = {
  frontend: {
    title: 'Frontend & Web UI',
    shortTitle: 'Frontend',
    summary: 'Building clean, responsive web interfaces that work reliably across mobile and desktop.',
  },
  backend: {
    title: 'Backend & APIs',
    shortTitle: 'Backend',
    summary: 'Designing application logic, authentication, role-based access scoping, and REST APIs.',
  },
  database: {
    title: 'Databases',
    shortTitle: 'Database',
    summary: 'Modeling relational schemas, migrations, and transactional workflows safely.',
  },
  'mobile-iot': {
    title: 'Mobile & IoT',
    shortTitle: 'Mobile & IoT',
    summary: 'Building cross-platform Flutter prototypes and integrating sensor workflows with web apps.',
  },
  devops: {
    title: 'Git, CI/CD & Servers',
    shortTitle: 'Tools & CI',
    summary: 'Managing team Git flows, automated test matrices, and predictable server deployments.',
  },
};

export const PROJECT_STATUS_EN: Record<Project['status'], string> = {
  'Dipakai langsung': 'In use',
  Aktif: 'Active',
  Selesai: 'Completed',
  Online: 'Live demo',
};

export const CERT_CATEGORY_EN: Record<Certificate['category'], string> = {
  Industri: 'Industry',
  Sertifikat: 'Certificate',
  Prestasi: 'Award',
};

export const PROJECT_FILTER_LABELS: Record<Language, Record<'all' | ProjectCategory, string>> = {
  id: {
    all: 'Semua',
    utama: 'Utama',
    'iot-backend': 'IoT & Backend',
    mobile: 'Mobile',
    'web-3d': 'Web / 3D',
    arsip: 'Arsip',
  },
  en: {
    all: 'All',
    utama: 'Flagship',
    'iot-backend': 'IoT & Backend',
    mobile: 'Mobile',
    'web-3d': 'Web / 3D',
    arsip: 'Archive',
  },
};

export const UI_COPY = {
  id: {
    nav: {
      home: 'Beranda',
      experience: 'Pengalaman',
      projects: 'Proyek',
      certificates: 'Sertifikat',
      about: 'Tentang',
      contact: 'Kontak',
      search: 'Cari',
      quickSearch: 'Cari cepat',
      viewCv: 'Lihat CV',
      cv: 'CV',
      toggleToLight: 'Ganti ke mode terang',
      toggleToDark: 'Ganti ke mode gelap',
      openMenu: 'Buka menu navigasi',
      searchAria: 'Cari halaman atau proyek',
      langAria: 'Ganti bahasa ke Inggris',
    },
    home: {
      ctaProjects: 'Lihat proyek',
      ctaCv: 'Lihat CV',
      readyToContribute: 'Siap berkontribusi',
      statsTag: '01 / RINGKASAN SINGKAT',
      statsHint: 'Pilih kartu untuk melihat konteksnya',
      featuredTag: '02 / PROYEK UTAMA',
      featuredTitle: 'Karya yang paling sering saya kerjakan',
      allProjects: 'Semua proyek',
      expSkillsTag: '03 / PENGALAMAN & KEAHLIAN',
      latestExp: 'Pengalaman terbaru',
      readInternship: 'Baca cerita PKL',
      skillsTitle: 'Teknologi yang biasa saya pakai',
      skillsSubtitle: 'Pilih bidang untuk melihat alat dan proyek yang memakainya.',
      usedIn: 'Dipakai di:',
      workflowTag: '04 / CARA KERJA',
      workflowTitle: 'Biasanya saya mulai dari mana?',
      realExample: 'Contoh nyata:',
      viewDetailAria: 'Lihat detail proyek',
    },
    experience: {
      tag: 'Pengalaman & PKL',
      title: 'Pengalaman kerja dan proyek',
      subtitle:
        'Ringkasan pengalaman selama 6 bulan PKL di industri dan proyek usaha kecil yang saya bangun di sekolah.',
      whatIDid: 'Yang saya kerjakan',
      viewProject: 'Lihat proyek:',
      viewPklCert: 'Lihat Sertifikat PKL',
      refsTitle: 'Pembimbing & Referensi',
      refsNote: 'Kontak pembimbing tersedia jika diperlukan untuk proses rekrutmen.',
      refsCta: 'Minta referensi lengkap atau diskusikan peluang →',
    },
    projects: {
      tag: 'Daftar proyek',
      title: 'Proyek yang sudah saya buat',
      subtitle:
        'Klik kartu untuk melihat masalah yang diselesaikan, bagian yang saya kerjakan, serta tautan ke aplikasi atau kode di GitHub.',
      searchPlaceholder: 'Cari nama atau teknologi...',
      searchAria: 'Cari proyek',
      empty: 'Tidak ada proyek yang cocok dengan filter saat ini.',
      resetFilter: 'Reset Filter',
    },
    certificates: {
      tag: 'Bukti belajar & PKL',
      title: 'Sertifikat & pencapaian',
      subtitle:
        'Sertifikat PKL, kursus online yang sudah diselesaikan, serta penghargaan lomba. Klik kartu untuk memperbesar gambar.',
      all: 'Semua',
      verify: 'Cek keaslian',
    },
    about: {
      tag: 'Tentang saya',
      title: 'Cara saya belajar dan bekerja.',
      p1Before: 'Saya mulai serius belajar ngoding sejak masuk ',
      p1Mid: ' jurusan ',
      p1After:
        ' tahun 2024. Awalnya cuma bikin halaman HTML sederhana, lalu pelan-pelan lanjut sampai ikut mengerjakan aplikasi sungguhan selama PKL 6 bulan di ',
      p2: 'Kalau lagi buntu, saya juga sering diskusi bareng AI untuk cari sudut pandang baru. Tapi setiap kode yang masuk ke proyek tetap saya baca, pahami, dan tes sendiri dulu.',
      journeyTitle: 'Perjalanan saya',
      educationTitle: 'Pendidikan',
      beyondTitle: 'Di luar coding',
    },
    contact: {
      tag: 'Kontak',
      title: 'Mari berdiskusi.',
      subtitleBefore: 'Setelah menyelesaikan PKL di PT. Makerindo Prima Solusi, saya siap untuk kesempatan ',
      subtitleBold: 'kerja junior',
      subtitleAfter: ', proyek freelance web atau mobile, serta kolaborasi tim.',
      formTitle: 'Kirim pesan langsung',
      formHint: 'Isi kolom di bawah ini, lalu klik kirim.',
      nameLabel: 'Nama',
      namePlaceholder: 'Nama lengkap Anda',
      emailLabel: 'Email',
      emailPlaceholder: 'anda@domain.com',
      subjectLabel: 'Subjek',
      subjectPlaceholder: 'Misal: Peluang Junior Developer / Proyek Web',
      messageLabel: 'Pesan',
      messagePlaceholder: 'Ceritakan singkat kebutuhan atau diskusi yang ingin dijalankan...',
      submit: 'Kirim Pesan',
      submitting: 'Mengirim...',
      responseTime: 'Respon rata-rata: 1–2 jam kerja (WIB / GMT+7)',
      availableBadge: 'Siap menerima proyek & kerja',
      locationLabel: 'Lokasi',
      timezoneLabel: 'Zona waktu',
      workModeLabel: 'Sistem kerja',
      copiedOk: 'disalin ke clipboard.',
      copiedErr: 'Gagal menyalin',
      invalidForm: 'Mohon periksa kembali kolom yang masih belum valid.',
      sentOk: 'Pesan terkirim! Terima kasih, saya akan segera membalas.',
      sentErr: 'Gagal mengirim via form',
      sentErrFallback: 'Silakan hubungi lewat email atau WhatsApp.',
      copyAria: 'Salin',
    },
    drawer: {
      headerPrefix: 'Detail proyek',
      closeAria: 'Tutup detail proyek',
      challenge: 'Masalah yang diselesaikan',
      solution: 'Yang saya kerjakan',
      stack: 'Teknologi',
    },
    certModal: {
      closeAria: 'Tutup pratinjau sertifikat',
      copiedOk: 'Nomor sertifikat disalin.',
      copiedErr: 'Gagal menyalin nomor sertifikat.',
      verify: 'Cek keaslian',
    },
    palette: {
      groupPages: 'Halaman',
      groupProjects: 'Case Studies',
      groupActions: 'Aksi',
      openCv: 'Buka CV (Siap Cetak)',
      newTab: 'Tab baru',
      copyEmail: 'Salin Alamat Email',
      emailCopiedOk: 'Email disalin ke clipboard.',
      emailCopiedErr: 'Gagal menyalin email.',
      toggleTheme: 'Ganti Mode Gelap / Terang',
      toLight: 'Ke mode terang',
      toDark: 'Ke mode gelap',
      toggleLang: 'Ganti Bahasa (ID / EN)',
      toOtherLang: 'Switch to English',
      placeholder: 'Cari halaman, proyek, atau aksi...',
      empty: 'Tidak ada hasil untuk',
      aria: 'Cari halaman atau proyek',
    },
  },
  en: {
    nav: {
      home: 'Home',
      experience: 'Experience',
      projects: 'Projects',
      certificates: 'Certificates',
      about: 'About',
      contact: 'Contact',
      search: 'Search',
      quickSearch: 'Quick search',
      viewCv: 'View CV',
      cv: 'CV',
      toggleToLight: 'Switch to light mode',
      toggleToDark: 'Switch to dark mode',
      openMenu: 'Open navigation menu',
      searchAria: 'Search pages or projects',
      langAria: 'Switch language to Indonesian',
    },
    home: {
      ctaProjects: 'View projects',
      ctaCv: 'View CV',
      readyToContribute: 'Open to contribute',
      statsTag: '01 / SNAPSHOT',
      statsHint: 'Select a card for context',
      featuredTag: '02 / FEATURED WORK',
      featuredTitle: 'Projects I spent the most time building',
      allProjects: 'All projects',
      expSkillsTag: '03 / EXPERIENCE & SKILLS',
      latestExp: 'Latest experience',
      readInternship: 'Read internship details',
      skillsTitle: 'Technologies I work with',
      skillsSubtitle: 'Pick an area to see tools and related projects.',
      usedIn: 'Used in:',
      workflowTag: '04 / HOW I WORK',
      workflowTitle: 'Where do I usually start?',
      realExample: 'Real example:',
      viewDetailAria: 'View project details',
    },
    experience: {
      tag: 'Experience & Internship',
      title: 'Work experience and projects',
      subtitle:
        'A summary of my 6-month industry internship (PKL) and the student entrepreneurship project I built at school.',
      whatIDid: 'What I contributed',
      viewProject: 'Open project:',
      viewPklCert: 'View Internship Certificate',
      refsTitle: 'Mentors & References',
      refsNote: 'Reference contacts are available on request during hiring processes.',
      refsCta: 'Request full references or discuss an opportunity →',
    },
    projects: {
      tag: 'Project directory',
      title: 'Projects I have built',
      subtitle:
        'Select any card to inspect the problem, my specific contribution, tech stack, and public links.',
      searchPlaceholder: 'Search name or stack...',
      searchAria: 'Search projects',
      empty: 'No projects match the current filter.',
      resetFilter: 'Reset Filter',
    },
    certificates: {
      tag: 'Learning & credentials',
      title: 'Certificates & achievements',
      subtitle:
        'Internship certificate, completed online courses, and competition award. Click a card to inspect closely.',
      all: 'All',
      verify: 'Verify',
    },
    about: {
      tag: 'About me',
      title: 'How I learn and work.',
      p1Before: 'I started taking software development seriously when I joined ',
      p1Mid: ' in the ',
      p1After:
        ' program in 2024. Starting from simple HTML pages, I gradually progressed to contributing to team-built web applications during a 6-month internship at ',
      p2: 'I use AI tools as a sounding board when exploring unfamiliar trade-offs, while reading, understanding, and testing every line of code before it lands in a project.',
      journeyTitle: 'My journey',
      educationTitle: 'Education',
      beyondTitle: 'Beyond coding',
    },
    contact: {
      tag: 'Contact',
      title: "Let's talk.",
      subtitleBefore:
        'After finishing my internship at PT. Makerindo Prima Solusi, I am open to ',
      subtitleBold: 'junior developer roles',
      subtitleAfter: ', internships, freelance web/mobile work, and team collaboration.',
      formTitle: 'Send a direct message',
      formHint: 'Fill in the fields below and click send.',
      nameLabel: 'Name',
      namePlaceholder: 'Your full name',
      emailLabel: 'Email',
      emailPlaceholder: 'you@domain.com',
      subjectLabel: 'Subject',
      subjectPlaceholder: 'e.g. Junior Developer Role / Web Project',
      messageLabel: 'Message',
      messagePlaceholder: 'Share a short overview of what you would like to discuss...',
      submit: 'Send Message',
      submitting: 'Sending...',
      responseTime: 'Typical reply: 1–2 business hours (WIB / GMT+7)',
      availableBadge: 'Open to roles & collaboration',
      locationLabel: 'Location',
      timezoneLabel: 'Time zone',
      workModeLabel: 'Work mode',
      copiedOk: 'copied to clipboard.',
      copiedErr: 'Failed to copy',
      invalidForm: 'Please review the highlighted fields before submitting.',
      sentOk: 'Message sent! Thanks for reaching out—I will reply shortly.',
      sentErr: 'Failed to send via form',
      sentErrFallback: 'Please reach out via email or WhatsApp instead.',
      copyAria: 'Copy',
    },
    drawer: {
      headerPrefix: 'Project details',
      closeAria: 'Close project details',
      challenge: 'Problem to solve',
      solution: 'What I built',
      stack: 'Tech stack',
    },
    certModal: {
      closeAria: 'Close certificate preview',
      copiedOk: 'Credential ID copied.',
      copiedErr: 'Failed to copy credential ID.',
      verify: 'Verify credential',
    },
    palette: {
      groupPages: 'Pages',
      groupProjects: 'Case Studies',
      groupActions: 'Actions',
      openCv: 'Open CV (Printable)',
      newTab: 'New tab',
      copyEmail: 'Copy Email Address',
      emailCopiedOk: 'Email copied to clipboard.',
      emailCopiedErr: 'Failed to copy email.',
      toggleTheme: 'Toggle Dark / Light Mode',
      toLight: 'To light mode',
      toDark: 'To dark mode',
      toggleLang: 'Switch Language (ID / EN)',
      toOtherLang: 'Ganti ke Bahasa Indonesia',
      placeholder: 'Search pages, projects, or actions...',
      empty: 'No results for',
      aria: 'Search pages or projects',
    },
  },
} as const;
