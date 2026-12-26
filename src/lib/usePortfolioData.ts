import { useMemo } from 'react';
import {
  BEYOND_CODE,
  EDUCATION,
  MILESTONES,
  PROFILE,
  PROOF_STATS,
  REFERENCES,
} from '../data/profile.ts';
import { EXPERIENCES } from '../data/experience.ts';
import { PROJECTS } from '../data/projects.ts';
import { CERTIFICATES } from '../data/certificates.ts';
import { SKILL_DOMAINS } from '../data/skills.ts';
import {
  BEYOND_CODE_EN,
  CERT_CATEGORY_EN,
  CERTIFICATES_EN,
  EDUCATION_EN,
  EXPERIENCES_EN,
  MILESTONES_EN,
  PROFILE_TEXT_EN,
  PROJECT_FILTER_LABELS,
  PROJECT_STATUS_EN,
  PROJECTS_EN,
  PROOF_STATS_EN,
  REFERENCES_EN,
  SKILL_DOMAINS_EN,
  UI_COPY,
  WORK_STEPS_EN,
  WORK_STEPS_ID,
} from '../data/en.ts';
import { useLanguage } from '../context/LanguageContext.tsx';

export function usePortfolioData() {
  const { lang, setLang, toggleLang } = useLanguage();

  return useMemo(() => {
    const isEn = lang === 'en';

    const profile = isEn ? { ...PROFILE, ...PROFILE_TEXT_EN } : PROFILE;

    const proofStats = PROOF_STATS.map((stat) => {
      if (!isEn) return stat;
      const tr = PROOF_STATS_EN[stat.id];
      return tr ? { ...stat, ...tr } : stat;
    });

    const milestones = MILESTONES.map((m) => (isEn ? (MILESTONES_EN[m.year] ?? m) : m));

    const education = EDUCATION.map((edu) => {
      if (!isEn) return edu;
      const tr = EDUCATION_EN[edu.school];
      return tr ? { ...edu, ...tr } : edu;
    });

    const references = isEn ? REFERENCES_EN : REFERENCES;
    const beyondCode = isEn ? BEYOND_CODE_EN : BEYOND_CODE;
    const workSteps = isEn ? WORK_STEPS_EN : WORK_STEPS_ID;

    const experiences = EXPERIENCES.map((exp) => {
      if (!isEn) return exp;
      const tr = EXPERIENCES_EN[exp.id];
      return tr ? { ...exp, ...tr } : exp;
    });

    const projects = PROJECTS.map((proj) => {
      if (!isEn) return proj;
      const tr = PROJECTS_EN[proj.id];
      return tr ? { ...proj, ...tr } : proj;
    });

    const getProjectStatusLabel = (status: (typeof PROJECTS)[number]['status']) =>
      isEn ? PROJECT_STATUS_EN[status] : status;

    const certificates = CERTIFICATES.map((cert) => {
      if (!isEn) return cert;
      const tr = CERTIFICATES_EN[cert.id];
      return tr ? { ...cert, ...tr } : cert;
    });

    const getCertCategoryLabel = (category: (typeof CERTIFICATES)[number]['category']) =>
      isEn ? CERT_CATEGORY_EN[category] : category;

    const skillDomains = SKILL_DOMAINS.map((domain) => {
      if (!isEn) return domain;
      const tr = SKILL_DOMAINS_EN[domain.id];
      return tr ? { ...domain, ...tr } : domain;
    });

    return {
      lang,
      isEn,
      setLang,
      toggleLang,
      ui: UI_COPY[lang],
      filterLabels: PROJECT_FILTER_LABELS[lang],
      profile,
      proofStats,
      milestones,
      education,
      references,
      beyondCode,
      workSteps,
      experiences,
      projects,
      certificates,
      skillDomains,
      getProjectStatusLabel,
      getCertCategoryLabel,
    };
  }, [lang, setLang, toggleLang]);
}
