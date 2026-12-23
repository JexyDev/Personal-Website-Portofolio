import { useMemo, useState } from 'react';
import { motion } from 'motion/react';
import { ArrowUpRight, Search } from 'lucide-react';
import { PROJECTS } from '../../data/projects.ts';
import type { ProjectCategory } from '../../types/portfolio.ts';
import { useWorkspace } from '../../context/WorkspaceContext.tsx';
import ProjectVisual from '../components/ProjectVisual.tsx';
import SpotlightCard from '../components/SpotlightCard.tsx';
import { cn } from '../../lib/utils.ts';

const FILTERS: { id: 'all' | ProjectCategory; label: string }[] = [
  { id: 'all', label: 'Semua' },
  { id: 'utama', label: 'Utama' },
  { id: 'iot-backend', label: 'IoT & Backend' },
  { id: 'mobile', label: 'Mobile' },
  { id: 'web-3d', label: 'Web / 3D' },
  { id: 'arsip', label: 'Arsip' },
];

export default function ProjectsPage() {
  const { openProjectById } = useWorkspace();
  const [filter, setFilter] = useState<'all' | ProjectCategory>('all');
  const [query, setQuery] = useState('');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return PROJECTS.filter((p) => {
      const matchCategory = filter === 'all' || p.category === filter;
      const matchQuery =
        !q ||
        p.title.toLowerCase().includes(q) ||
        p.subtitle.toLowerCase().includes(q) ||
        p.stack.some((t) => t.toLowerCase().includes(q));
      return matchCategory && matchQuery;
    });
  }, [filter, query]);

  return (
    <div className="mx-auto max-w-[1040px] px-5 py-12 sm:px-6 lg:py-16">
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35 }}
      >
        <p className="font-mono text-[11px] uppercase tracking-wider text-accent">
          Daftar proyek
        </p>
        <h1 className="mt-1.5 text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
          Proyek yang sudah saya buat
        </h1>
        <p className="mt-3 max-w-2xl text-[15px] leading-relaxed text-muted-foreground">
          Klik kartu untuk melihat masalah yang diselesaikan, bagian yang saya kerjakan, serta
          tautan ke aplikasi atau kode di GitHub.
        </p>

        {/* Controls */}
        <div className="mt-8 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div className="flex flex-wrap gap-1.5">
            {FILTERS.map((f) => {
              const active = filter === f.id;
              return (
                <button
                  key={f.id}
                  type="button"
                  onClick={() => setFilter(f.id)}
                  className={cn(
                    'rounded-md border px-3 py-1.5 font-mono text-xs transition-colors',
                    active
                      ? 'border-accent bg-accent text-white'
                      : 'border-border bg-panel text-muted-foreground hover:border-border-strong hover:text-foreground',
                  )}
                >
                  {f.label}
                </button>
              );
            })}
          </div>

          <div className="relative w-full md:w-64">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-dim" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Cari nama atau teknologi..."
              aria-label="Cari proyek"
              className="h-9 w-full rounded-md border border-border bg-panel pl-9 pr-3 text-xs text-foreground placeholder:text-dim focus:border-accent focus:outline-none"
            />
          </div>
        </div>

        {/* Grid */}
        {filtered.length === 0 ? (
          <div className="panel-card mt-8 p-12 text-center">
            <p className="text-sm text-muted-foreground">
              Tidak ada proyek yang cocok dengan filter saat ini.
            </p>
            <button
              type="button"
              onClick={() => {
                setFilter('all');
                setQuery('');
              }}
              className="mt-3 rounded-md border border-border-strong bg-surface px-3 py-1.5 text-xs font-medium text-foreground hover:border-accent"
            >
              Reset Filter
            </button>
          </div>
        ) : (
          <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
            {filtered.map((project) => (
              <SpotlightCard
                key={project.id}
                interactive
                onClick={() => openProjectById(project.id)}
                tabIndex={0}
                role="button"
                ariaLabel={`Lihat detail ${project.title}`}
                className="group flex flex-col overflow-hidden text-left"
              >
                <ProjectVisual project={project} />
                <div className="flex flex-1 flex-col p-5">
                  <div className="flex items-center justify-between gap-2 font-mono text-[11px] text-dim">
                    <span>{project.categoryLabel}</span>
                    <span className="inline-flex items-center gap-1.5">
                      <span>{project.status}</span>
                      <ArrowUpRight className="h-3.5 w-3.5 text-muted-foreground transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-accent" />
                    </span>
                  </div>
                  <h2 className="mt-1.5 text-base font-semibold text-foreground transition-colors group-hover:text-accent">
                    {project.title}
                  </h2>
                  <p className="mt-1.5 flex-1 text-xs leading-relaxed text-muted-foreground">
                    {project.summary}
                  </p>
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {project.stack.slice(0, 4).map((tech) => (
                      <span
                        key={tech}
                        className="rounded border border-border bg-surface px-2 py-0.5 font-mono text-[10px] text-muted-foreground"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </SpotlightCard>
            ))}
          </div>
        )}
      </motion.div>
    </div>
  );
}
