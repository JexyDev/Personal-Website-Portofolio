export type ProjectCategory =
  | 'utama'
  | 'iot-backend'
  | 'mobile'
  | 'web-3d'
  | 'arsip';

export type ProjectVisualKind = 'image' | 'studio3d';

export interface ProjectLink {
  label: string;
  url: string;
  kind: 'live' | 'github' | 'docs';
}

export interface Project {
  id: string;
  title: string;
  subtitle: string;
  category: ProjectCategory;
  categoryLabel: string;
  year: string;
  status: 'Dipakai langsung' | 'Aktif' | 'Selesai' | 'Online';
  featured: boolean;
  role: string;
  summary: string;
  challenge: string;
  solution: string[];
  outcomes: { label: string; value: string }[];
  stack: string[];
  visualKind: ProjectVisualKind;
  image?: string;
  links: ProjectLink[];
}

export interface ExperienceItem {
  id: string;
  company: string;
  role: string;
  type: string;
  location: string;
  period: string;
  badge: string;
  summary: string;
  highlights: string[];
  metrics: { label: string; value: string }[];
  stack: string[];
  certificateRef?: string;
  projectIds: string[];
}

export type CertificateCategory = 'Industri' | 'Sertifikat' | 'Prestasi';

export interface Certificate {
  id: string;
  title: string;
  issuer: string;
  date: string;
  category: CertificateCategory;
  credentialId?: string;
  verifyUrl?: string;
  image: string;
  summary: string;
}

export interface SkillDomain {
  id: string;
  title: string;
  shortTitle: string;
  summary: string;
  items: string[];
  projectIds: string[];
}

export interface Milestone {
  year: string;
  title: string;
  summary: string;
  outcome: string;
}

export interface EducationItem {
  school: string;
  program: string;
  period: string;
  location: string;
  note: string;
  highlights?: string[];
}
