import { useState } from 'react';
import { useNavigate } from 'react-router';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowUpRight, Briefcase, Database, FolderGit2, GitCommitHorizontal } from 'lucide-react';
import { PROOF_STATS, type HighlightStat } from '../../data/profile.ts';
import { useWorkspace } from '../../context/WorkspaceContext.tsx';
import SpotlightCard from './SpotlightCard.tsx';
import { cn } from '../../lib/utils.ts';

const ICON_MAP: Record<string, typeof Briefcase> = {
  pkl: Briefcase,
  database: Database,
  commits: GitCommitHorizontal,
  projects: FolderGit2,
};

function formatStatNumber(value: number, suffix = ''): string {
  return `${new Intl.NumberFormat('id-ID').format(value)}${suffix}`;
}

export default function HighlightStats() {
  const navigate = useNavigate();
  const { openProjectById } = useWorkspace();
  const [selectedId, setSelectedId] = useState<string>(PROOF_STATS[0]?.id ?? 'pkl');

  const selected = PROOF_STATS.find((item) => item.id === selectedId) ?? PROOF_STATS[0];

  const handleAction = (stat: HighlightStat) => {
    if (stat.actionKind === 'route') {
      navigate(stat.actionTarget);
    } else if (stat.actionKind === 'project') {
      openProjectById(stat.actionTarget);
    }
  };

  return (
    <div>
      <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
        <p className="font-mono text-[11px] tracking-wider text-dim">01 / RINGKASAN SINGKAT</p>
        <p className="text-[11px] text-dim">Pilih kartu untuk melihat konteksnya</p>
      </div>

      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        {PROOF_STATS.map((stat) => {
          const Icon = ICON_MAP[stat.id] ?? Briefcase;
          const active = stat.id === selected.id;
          return (
            <SpotlightCard
              key={stat.id}
              interactive
              onClick={() => setSelectedId(stat.id)}
              tabIndex={0}
              role="button"
              ariaLabel={`${stat.target} ${stat.unit ?? ''} ${stat.label}`}
              className={cn(
                'p-4 text-left transition-colors',
                active && 'border-accent bg-accent-soft/60',
              )}
            >
              <div className="flex items-center justify-between">
                <Icon className={cn('h-4 w-4', active ? 'text-accent' : 'text-dim')} />
                <span
                  className={cn(
                    'h-1.5 w-1.5 rounded-full transition-opacity',
                    active ? 'bg-accent opacity-100' : 'opacity-0',
                  )}
                  aria-hidden="true"
                />
              </div>

              <p className="mt-3 flex items-baseline gap-1.5">
                <span className="font-mono text-2xl font-semibold tracking-tight text-foreground">
                  {formatStatNumber(stat.target, stat.suffix)}
                </span>
                {stat.unit && (
                  <span className="text-xs font-medium text-muted-foreground">{stat.unit}</span>
                )}
              </p>

              <p className="mt-1 text-xs font-medium text-foreground">{stat.label}</p>
              <p className="mt-0.5 text-[11px] text-dim">{stat.detail}</p>
            </SpotlightCard>
          );
        })}
      </div>

      {/* Live contextual detail bar */}
      <AnimatePresence mode="wait">
        <motion.div
          key={selected.id}
          initial={{ opacity: 0, y: 4 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -4 }}
          transition={{ duration: 0.16 }}
          className="panel-card mt-3 flex flex-col items-start justify-between gap-3 px-4 py-3.5 sm:flex-row sm:items-center"
        >
          <p className="text-xs leading-relaxed text-muted-foreground">{selected.note}</p>
          <button
            type="button"
            onClick={() => handleAction(selected)}
            className="inline-flex shrink-0 items-center gap-1 rounded-md border border-border-strong bg-surface px-3 py-1.5 text-xs font-medium text-foreground transition-colors hover:border-accent hover:text-accent"
          >
            {selected.actionLabel}
            <ArrowUpRight className="h-3.5 w-3.5" />
          </button>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
