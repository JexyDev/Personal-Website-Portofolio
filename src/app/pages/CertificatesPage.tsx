import { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowUpRight, Award } from 'lucide-react';
import type { Certificate } from '../../types/portfolio.ts';
import { useWorkspace } from '../../context/WorkspaceContext.tsx';
import { usePortfolioData } from '../../lib/usePortfolioData.ts';
import { cn } from '../../lib/utils.ts';

type CertFilter = 'Semua' | Certificate['category'];
const CERT_FILTERS: CertFilter[] = ['Semua', 'Industri', 'Sertifikat', 'Prestasi'];

export default function CertificatesPage() {
  const { openCert } = useWorkspace();
  const { certificates, ui, getCertCategoryLabel } = usePortfolioData();
  const [filter, setFilter] = useState<CertFilter>('Semua');

  const items =
    filter === 'Semua'
      ? certificates
      : certificates.filter((c) => c.category === filter);

  return (
    <div className="mx-auto max-w-[1040px] px-5 py-12 sm:px-6 lg:py-16">
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35 }}
      >
        <p className="font-mono text-[11px] uppercase tracking-wider text-accent">
          {ui.certificates.tag}
        </p>
        <h1 className="mt-1.5 text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
          {ui.certificates.title}
        </h1>
        <p className="mt-3 max-w-2xl text-[15px] leading-relaxed text-muted-foreground">
          {ui.certificates.subtitle}
        </p>

        <div className="mt-8 flex flex-wrap gap-1.5">
          {CERT_FILTERS.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setFilter(cat)}
              className={cn(
                'rounded-md border px-3 py-1.5 font-mono text-xs transition-colors',
                filter === cat
                  ? 'border-accent bg-accent text-white'
                  : 'border-border bg-panel text-muted-foreground hover:border-border-strong hover:text-foreground',
              )}
            >
              {cat === 'Semua' ? ui.certificates.all : getCertCategoryLabel(cat)}
            </button>
          ))}
        </div>

        <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((cert) => (
            <motion.article
              key={cert.id}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.18 }}
              onClick={() => openCert(cert)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  openCert(cert);
                }
              }}
              tabIndex={0}
              role="button"
              aria-label={`Lihat ${cert.title}`}
              className="panel-card panel-card-interactive group flex flex-col overflow-hidden text-left"
            >
              <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-border bg-surface">
                <img
                  src={cert.image}
                  alt={cert.title}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                />
              </div>

              <div className="flex flex-1 flex-col p-5">
                <div className="flex items-center justify-between gap-2 font-mono text-[10px] text-dim">
                  <span className="inline-flex items-center gap-1 uppercase tracking-wider text-accent">
                    <Award className="h-3 w-3" />
                    {getCertCategoryLabel(cert.category)}
                  </span>
                  <span>{cert.date}</span>
                </div>
                <h2 className="mt-2 text-sm font-semibold leading-snug text-foreground group-hover:text-accent transition-colors">
                  {cert.title}
                </h2>
                <p className="mt-1 text-xs font-medium text-muted-foreground">{cert.issuer}</p>
                <p className="mt-2 flex-1 text-xs leading-relaxed text-dim">{cert.summary}</p>

                {cert.verifyUrl && (
                  <div className="mt-4 border-t border-border pt-3">
                    <a
                      href={cert.verifyUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={(e) => e.stopPropagation()}
                      className="inline-flex items-center gap-1 font-mono text-[11px] text-accent hover:text-accent-hover"
                    >
                      {ui.certificates.verify} · {cert.credentialId}
                      <ArrowUpRight className="h-3 w-3" />
                    </a>
                  </div>
                )}
              </div>
            </motion.article>
          ))}
        </div>
      </motion.div>
    </div>
  );
}
