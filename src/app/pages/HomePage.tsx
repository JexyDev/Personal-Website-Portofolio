import { useState } from 'react';
import { Link } from 'react-router';
import { motion } from 'motion/react';
import { ArrowRight, ArrowUpRight, FileText, Github, Linkedin, Mail } from 'lucide-react';
import { PROFILE } from '../../data/profile.ts';
import { PROJECTS } from '../../data/projects.ts';
import { SKILL_DOMAINS } from '../../data/skills.ts';
import { EXPERIENCES } from '../../data/experience.ts';
import { useWorkspace } from '../../context/WorkspaceContext.tsx';
import HighlightStats from '../components/HighlightStats.tsx';
import ProjectVisual from '../components/ProjectVisual.tsx';
import SpotlightCard from '../components/SpotlightCard.tsx';
import { cn } from '../../lib/utils.ts';

const WORK_STEPS = [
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
      'Di berseka.id, aturan akses 14 jenis pengguna dan relasi 83 tabel dirancang jelas supaya data tetap konsisten.',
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
      'Di Bitanic, alur kerja Git dirapikan jadi 3 tahap dengan pengecekan kode otomatis di GitHub.',
  },
] as const;

const TOOL_LIST = [
  'React',
  'TypeScript',
  'Tailwind CSS',
  'Express',
  'Laravel',
  'PostgreSQL',
  'Prisma',
  'MySQL',
  'Redis',
  'Flutter',
  'Docker',
  'GitHub Actions',
  'Linux Fedora',
  'Arduino',
] as const;

export default function HomePage() {
  const { openProjectById } = useWorkspace();
  const [activeDomainId, setActiveDomainId] = useState(SKILL_DOMAINS[0]?.id ?? 'frontend');
  const [activeStepIdx, setActiveStepIdx] = useState(0);

  const featuredProjects = PROJECTS.filter((p) => p.featured);
  const activeDomain = SKILL_DOMAINS.find((d) => d.id === activeDomainId) ?? SKILL_DOMAINS[0];
  const activeStep = WORK_STEPS[activeStepIdx] ?? WORK_STEPS[0];
  const pkl = EXPERIENCES[0];

  return (
    <div>
      {/* Hero — calm depth + real portrait + real signature */}
      <section className="relative overflow-hidden border-b border-border">
        <div className="hero-dot-canvas pointer-events-none absolute inset-0" aria-hidden="true" />
        <div
          className="hero-ambient pointer-events-none absolute -top-24 right-[4%] h-[420px] w-[420px] rounded-full blur-3xl"
          aria-hidden="true"
        />

        <div className="relative mx-auto max-w-[1040px] px-5 py-16 sm:px-6 lg:py-24">
          <div className="grid grid-cols-1 items-center gap-10 md:grid-cols-12 md:gap-12">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35 }}
              className="md:col-span-8"
            >
              <div className="inline-flex items-center gap-2 rounded-full border border-border-strong bg-panel/90 px-3 py-1 font-mono text-[11px] text-muted-foreground">
                <span className="status-dot" />
                <span>{PROFILE.headlineTag}</span>
              </div>

              <h1 className="mt-4 text-4xl font-semibold leading-[1.08] tracking-[-0.032em] text-foreground sm:text-5xl lg:text-[54px]">
                {PROFILE.fullName}
              </h1>

              <p className="mt-3 text-base font-medium text-accent">{PROFILE.role}</p>

              <p className="mt-5 max-w-xl text-[15px] leading-relaxed text-muted-foreground">
                {PROFILE.intro}
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-3">
                <Link
                  to="/projects"
                  className="inline-flex h-10 items-center gap-2 rounded-md bg-accent px-4 text-sm font-medium text-white transition-colors hover:bg-accent-hover"
                >
                  Lihat proyek
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <a
                  href={PROFILE.cvPath}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-10 items-center gap-2 rounded-md border border-border-strong bg-panel px-4 text-sm font-medium text-foreground transition-colors hover:bg-surface"
                >
                  <FileText className="h-4 w-4" />
                  Lihat CV
                </a>
              </div>

              <div className="mt-8 flex flex-wrap items-center justify-between gap-6 border-t border-border pt-6">
                <div className="flex flex-wrap items-center gap-5 text-xs text-muted-foreground">
                  <a
                    href={PROFILE.contact.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 transition-colors hover:text-foreground"
                  >
                    <Github className="h-3.5 w-3.5" />
                    GitHub
                  </a>
                  <a
                    href={PROFILE.contact.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 transition-colors hover:text-foreground"
                  >
                    <Linkedin className="h-3.5 w-3.5" />
                    LinkedIn
                  </a>
                  <a
                    href={`mailto:${PROFILE.contact.email}`}
                    className="inline-flex items-center gap-1.5 transition-colors hover:text-foreground"
                  >
                    <Mail className="h-3.5 w-3.5" />
                    Email
                  </a>
                </div>

                <img
                  src={PROFILE.signature}
                  alt="Tanda tangan Jeremy Darrell"
                  className="signature-ink h-9 w-auto select-none"
                />
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.05 }}
              className="md:col-span-4"
            >
              <figure className="panel-card mx-auto max-w-[290px] overflow-hidden shadow-xl shadow-black/15 md:ml-auto md:mr-0">
                <div className="aspect-[3/4] bg-surface">
                  <img
                    src={PROFILE.portrait}
                    alt="Jeremy Darrell Andreas — SMK Wikrama Bogor"
                    className="h-full w-full object-cover object-top"
                  />
                </div>
                <figcaption className="flex items-center justify-between border-t border-border px-3.5 py-2.5 text-[11px] text-dim">
                  <span>{PROFILE.location}</span>
                  <span className="inline-flex items-center gap-1.5 text-emerald">
                    <span className="status-dot" />
                    Siap berkontribusi
                  </span>
                </figcaption>
              </figure>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 01 — Interactive Highlights */}
      <section className="mx-auto max-w-[1040px] px-5 pt-14 sm:px-6">
        <HighlightStats />
      </section>

      {/* 02 — Featured Projects */}
      <motion.section
        initial={{ opacity: 0, y: 14 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.35 }}
        className="mx-auto max-w-[1040px] px-5 pt-16 sm:px-6"
      >
        <div className="mb-7 flex flex-col items-start justify-between gap-2 sm:flex-row sm:items-end">
          <div>
            <p className="font-mono text-[11px] tracking-wider text-dim">02 / PROYEK UTAMA</p>
            <h2 className="mt-1.5 text-2xl font-semibold tracking-tight text-foreground">
              Karya yang paling sering saya kerjakan
            </h2>
          </div>
          <Link
            to="/projects"
            className="inline-flex items-center gap-1 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
          >
            Semua proyek ({PROJECTS.length})
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
          {featuredProjects.map((project) => (
            <SpotlightCard
              key={project.id}
              interactive
              onClick={() => openProjectById(project.id)}
              tabIndex={0}
              role="button"
              ariaLabel={`Lihat detail proyek ${project.title}`}
              className="group flex flex-col overflow-hidden text-left"
            >
              <ProjectVisual project={project} />
              <div className="flex flex-1 flex-col p-5">
                <div className="flex items-center justify-between gap-2 text-xs text-dim">
                  <span className="font-mono text-[11px] text-accent">{project.status}</span>
                  <ArrowUpRight className="h-3.5 w-3.5 text-muted-foreground transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-accent" />
                </div>
                <h3 className="mt-1.5 text-base font-semibold text-foreground transition-colors group-hover:text-accent">
                  {project.title}
                </h3>
                <p className="mt-1.5 flex-1 text-xs leading-relaxed text-muted-foreground">
                  {project.subtitle}
                </p>
              </div>
            </SpotlightCard>
          ))}
        </div>
      </motion.section>

      {/* 03 — Experience + Interactive Skills */}
      <motion.section
        initial={{ opacity: 0, y: 14 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.35 }}
        className="mx-auto max-w-[1040px] px-5 pt-16 sm:px-6"
      >
        <p className="mb-4 font-mono text-[11px] tracking-wider text-dim">
          03 / PENGALAMAN &amp; KEAHLIAN
        </p>
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
          {pkl && (
            <SpotlightCard className="p-6 lg:col-span-5">
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-medium text-dim">Pengalaman terbaru</span>
                <span className="rounded-full border border-emerald/25 bg-emerald-soft px-2.5 py-0.5 font-mono text-[10px] font-medium text-emerald">
                  {pkl.badge}
                </span>
              </div>
              <h2 className="mt-2.5 text-xl font-semibold tracking-tight text-foreground">
                {pkl.company}
              </h2>
              <p className="mt-0.5 text-sm text-muted-foreground">{pkl.role}</p>
              <p className="mt-1 font-mono text-[11px] text-dim">{pkl.period}</p>
              <p className="mt-4 text-sm leading-relaxed text-muted-foreground">{pkl.summary}</p>
              <Link
                to="/experience"
                className="mt-5 inline-flex items-center gap-1 text-sm font-medium text-accent transition-colors hover:text-accent-hover"
              >
                Baca cerita PKL
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            </SpotlightCard>
          )}

          <SpotlightCard className="p-6 lg:col-span-7">
            <h2 className="text-xl font-semibold tracking-tight text-foreground">
              Teknologi yang biasa saya pakai
            </h2>
            <p className="mt-1 text-xs text-muted-foreground">
              Pilih bidang untuk melihat alat dan proyek yang memakainya.
            </p>

            <div className="mt-4 flex flex-wrap gap-1.5">
              {SKILL_DOMAINS.map((domain) => {
                const active = domain.id === activeDomain.id;
                return (
                  <button
                    key={domain.id}
                    type="button"
                    onClick={() => setActiveDomainId(domain.id)}
                    className={cn(
                      'rounded-md border px-3 py-1.5 text-xs font-medium transition-colors',
                      active
                        ? 'border-accent bg-accent text-white'
                        : 'border-border bg-surface text-muted-foreground hover:border-border-strong hover:text-foreground',
                    )}
                  >
                    {domain.shortTitle}
                  </button>
                );
              })}
            </div>

            <div className="mt-4 rounded-lg border border-border bg-surface/60 p-4">
              <p className="text-xs leading-relaxed text-muted-foreground">{activeDomain.summary}</p>
              <div className="mt-3 flex flex-wrap gap-1.5">
                {activeDomain.items.map((item) => (
                  <span
                    key={item}
                    className="rounded border border-border bg-panel px-2.5 py-1 text-xs text-foreground"
                  >
                    {item}
                  </span>
                ))}
              </div>
              <div className="mt-3.5 flex flex-wrap items-center gap-2 border-t border-border pt-3">
                <span className="text-[11px] text-dim">Dipakai di:</span>
                {activeDomain.projectIds.map((pid) => {
                  const proj = PROJECTS.find((p) => p.id === pid);
                  if (!proj) return null;
                  return (
                    <button
                      key={pid}
                      type="button"
                      onClick={() => openProjectById(pid)}
                      className="rounded border border-accent-border bg-accent-soft px-2 py-0.5 text-[11px] font-medium text-accent transition-colors hover:bg-accent hover:text-white"
                    >
                      {proj.title}
                    </button>
                  );
                })}
              </div>
            </div>
          </SpotlightCard>
        </div>
      </motion.section>

      {/* 04 — Interactive Workflow (approachable, zero hacker jargon) */}
      <motion.section
        initial={{ opacity: 0, y: 14 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.35 }}
        className="mx-auto max-w-[1040px] px-5 pt-16 sm:px-6"
      >
        <p className="font-mono text-[11px] tracking-wider text-dim">04 / CARA KERJA</p>
        <h2 className="mt-1.5 text-2xl font-semibold tracking-tight text-foreground">
          Biasanya saya mulai dari mana?
        </h2>

        <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {WORK_STEPS.map((item, idx) => {
            const active = idx === activeStepIdx;
            return (
              <button
                key={item.step}
                type="button"
                onClick={() => setActiveStepIdx(idx)}
                className={cn(
                  'rounded-xl border p-4 text-left transition-colors',
                  active
                    ? 'border-accent bg-accent-soft'
                    : 'border-border bg-panel hover:border-border-strong',
                )}
              >
                <span
                  className={cn(
                    'font-mono text-[11px] font-medium',
                    active ? 'text-accent' : 'text-dim',
                  )}
                >
                  {item.step}
                </span>
                <p className="mt-1.5 text-sm font-semibold text-foreground">{item.title}</p>
              </button>
            );
          })}
        </div>

        <SpotlightCard className="mt-3 p-5 sm:p-6">
          <p className="text-sm font-medium text-foreground">{activeStep.summary}</p>
          <p className="mt-2 text-xs leading-relaxed text-muted-foreground">
            <span className="font-mono text-accent">Contoh nyata:</span> {activeStep.example}
          </p>
        </SpotlightCard>
      </motion.section>

      {/* Quiet Tools Strip */}
      <section className="mx-auto max-w-[1040px] px-5 pt-14 sm:px-6">
        <div className="border-t border-border pt-8">
          <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2.5 font-mono text-[11px] text-dim">
            {TOOL_LIST.map((tool) => (
              <span key={tool} className="transition-colors hover:text-foreground">
                {tool}
              </span>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
