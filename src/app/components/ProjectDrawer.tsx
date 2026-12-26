import { AnimatePresence, motion } from 'motion/react';
import { ArrowUpRight, CheckCircle2, FileText, Github, X } from 'lucide-react';
import { useWorkspace } from '../../context/WorkspaceContext.tsx';
import { usePortfolioData } from '../../lib/usePortfolioData.ts';
import ProjectVisual from './ProjectVisual.tsx';

export default function ProjectDrawer() {
  const { activeProject: rawProject, closeProject } = useWorkspace();
  const { projects, ui, getProjectStatusLabel } = usePortfolioData();
  const activeProject = rawProject
    ? (projects.find((p) => p.id === rawProject.id) ?? rawProject)
    : null;

  return (
    <AnimatePresence>
      {activeProject && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.16 }}
          onClick={closeProject}
          className="fixed inset-0 z-50 flex justify-end bg-black/60 backdrop-blur-xs"
        >
          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', stiffness: 360, damping: 36 }}
            onClick={(e) => e.stopPropagation()}
            role="dialog"
            aria-modal="true"
            aria-label={`Case study: ${activeProject.title}`}
            className="flex h-full w-full max-w-xl flex-col overflow-hidden border-l border-border-strong bg-panel shadow-2xl"
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-border px-6 py-4">
              <div className="min-w-0">
                <p className="text-xs text-dim">
                  {ui.drawer.headerPrefix} · {activeProject.categoryLabel} · {activeProject.year}
                </p>
                <h2 className="truncate text-lg font-semibold tracking-tight text-foreground">
                  {activeProject.title}
                </h2>
              </div>
              <button
                type="button"
                onClick={closeProject}
                aria-label={ui.drawer.closeAria}
                className="grid h-8 w-8 shrink-0 place-items-center rounded-md border border-border bg-surface text-muted-foreground transition-colors hover:border-border-strong hover:text-foreground"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Body */}
            <div className="flex-1 overflow-y-auto">
              <div className="group">
                <ProjectVisual project={activeProject} />
              </div>

              <div className="space-y-6 p-6">
                <div>
                  <div className="mb-2 flex flex-wrap items-center gap-2">
                    <span className="rounded-full border border-accent-border bg-accent-soft px-2.5 py-0.5 font-mono text-[11px] font-medium text-accent">
                      {getProjectStatusLabel(activeProject.status)}
                    </span>
                    <span className="text-xs text-muted-foreground">{activeProject.role}</span>
                  </div>
                  <p className="text-sm leading-relaxed text-muted-foreground">
                    {activeProject.summary}
                  </p>
                </div>

                {/* Outcomes */}
                <div className="grid grid-cols-3 gap-3">
                  {activeProject.outcomes.map((o) => (
                    <div
                      key={o.label}
                      className="rounded-lg border border-border bg-surface px-3 py-2.5"
                    >
                      <p className="font-mono text-[10px] uppercase tracking-wide text-dim">
                        {o.label}
                      </p>
                      <p className="mt-0.5 text-sm font-semibold text-foreground">{o.value}</p>
                    </div>
                  ))}
                </div>

                {/* Challenge */}
                <div className="space-y-2">
                  <h3 className="font-mono text-[11px] font-semibold uppercase tracking-wider text-dim">
                    {ui.drawer.challenge}
                  </h3>
                  <p className="text-sm leading-relaxed text-muted-foreground">
                    {activeProject.challenge}
                  </p>
                </div>

                {/* Solution */}
                <div className="space-y-2.5">
                  <h3 className="font-mono text-[11px] font-semibold uppercase tracking-wider text-dim">
                    {ui.drawer.solution}
                  </h3>
                  <ul className="space-y-2">
                    {activeProject.solution.map((step) => (
                      <li key={step} className="flex items-start gap-2.5 text-sm text-muted-foreground">
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald" />
                        <span className="leading-relaxed">{step}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Stack */}
                <div className="space-y-2">
                  <h3 className="font-mono text-[11px] font-semibold uppercase tracking-wider text-dim">
                    {ui.drawer.stack}
                  </h3>
                  <div className="flex flex-wrap gap-1.5">
                    {activeProject.stack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded border border-border bg-surface px-2 py-1 font-mono text-[11px] text-foreground"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Footer Links */}
            <div className="flex flex-wrap items-center gap-2.5 border-t border-border bg-background/60 px-6 py-4">
              {activeProject.links.map((link) => {
                const isPrimary = link.kind === 'live';
                const Icon =
                  link.kind === 'github' ? Github : link.kind === 'docs' ? FileText : ArrowUpRight;
                return (
                  <a
                    key={link.url}
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={
                      isPrimary
                        ? 'inline-flex h-9 items-center gap-1.5 rounded-md bg-accent px-4 text-xs font-medium text-white transition-colors hover:bg-accent-hover'
                        : 'inline-flex h-9 items-center gap-1.5 rounded-md border border-border bg-surface px-4 text-xs font-medium text-foreground transition-colors hover:border-border-strong'
                    }
                  >
                    <Icon className="h-3.5 w-3.5" />
                    {link.label}
                  </a>
                );
              })}
            </div>
          </motion.aside>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
