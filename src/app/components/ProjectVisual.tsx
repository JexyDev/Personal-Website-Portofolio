import { ArrowUpRight, Globe } from 'lucide-react';
import type { Project } from '../../types/portfolio.ts';

function getDisplayHost(project: Project): string {
  const primary = project.links[0]?.url;
  if (!primary) return project.id;
  try {
    const parsed = new URL(primary);
    return parsed.hostname.replace(/^www\./, '');
  } catch {
    return project.id;
  }
}

export default function ProjectVisual({
  project,
  showChrome = true,
}: {
  project: Project;
  showChrome?: boolean;
}) {
  const host = getDisplayHost(project);

  if (project.visualKind === 'image' && project.image) {
    return (
      <div className="overflow-hidden border-b border-border bg-surface">
        {showChrome && (
          <div className="flex items-center justify-between border-b border-border bg-panel/90 px-3 py-1.5 font-mono text-[10px] text-dim">
            <span className="inline-flex items-center gap-1.5 truncate">
              <Globe className="h-3 w-3 shrink-0 opacity-70" />
              <span className="truncate">{host}</span>
            </span>
            <span className="shrink-0 text-[10px] opacity-70">{project.year}</span>
          </div>
        )}
        <div className="relative aspect-[16/10] w-full overflow-hidden">
          <img
            src={project.image}
            alt={project.title}
            loading="lazy"
            className="h-full w-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.025]"
          />
        </div>
      </div>
    );
  }

  return (
    <div className="overflow-hidden border-b border-border bg-surface">
      {showChrome && (
        <div className="flex items-center justify-between border-b border-border bg-panel/90 px-3 py-1.5 font-mono text-[10px] text-dim">
          <span className="inline-flex items-center gap-1.5 truncate">
            <Globe className="h-3 w-3 shrink-0 opacity-70" />
            <span className="truncate">{host}</span>
          </span>
          <span className="shrink-0 text-[10px] opacity-70">{project.year}</span>
        </div>
      )}
      <div className="relative flex aspect-[16/10] w-full flex-col justify-between p-5">
        <div className="hero-dot-canvas pointer-events-none absolute inset-0" aria-hidden="true" />
        <div className="relative">
          <span className="inline-block rounded border border-border-strong bg-panel px-2 py-0.5 font-mono text-[10px] text-muted-foreground">
            Interactive 3D
          </span>
        </div>
        <div className="relative">
          <p className="text-2xl font-semibold tracking-tight text-foreground">3D Studio</p>
          <p className="mt-1 text-xs text-muted-foreground">
            Halaman web 3D interaktif yang bisa langsung dicoba di browser.
          </p>
        </div>
        <span className="relative inline-flex items-center gap-1 text-xs font-medium text-accent">
          Buka demo
          <ArrowUpRight className="h-3.5 w-3.5" />
        </span>
      </div>
    </div>
  );
}
