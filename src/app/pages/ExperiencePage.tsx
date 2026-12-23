import { Link } from 'react-router';
import { motion } from 'motion/react';
import { ArrowUpRight, Award, Briefcase, CheckCircle2, MapPin } from 'lucide-react';
import { EXPERIENCES } from '../../data/experience.ts';
import { PROJECTS } from '../../data/projects.ts';
import { REFERENCES } from '../../data/profile.ts';
import { CERTIFICATES } from '../../data/certificates.ts';
import { useWorkspace } from '../../context/WorkspaceContext.tsx';

export default function ExperiencePage() {
  const { openProjectById, openCert } = useWorkspace();
  const pklCert = CERTIFICATES.find((c) => c.id === 'pkl-makerindo');

  return (
    <div className="mx-auto max-w-[1040px] px-5 py-12 sm:px-6 lg:py-16">
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35 }}
      >
        <p className="font-mono text-[11px] uppercase tracking-wider text-accent">
          Pengalaman &amp; PKL
        </p>
        <h1 className="mt-1.5 text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
          Pengalaman kerja dan proyek
        </h1>
        <p className="mt-3 max-w-2xl text-[15px] leading-relaxed text-muted-foreground">
          Ringkasan pengalaman selama 6 bulan PKL di industri dan proyek usaha kecil yang saya
          bangun di sekolah.
        </p>

        <div className="mt-10 space-y-6">
          {EXPERIENCES.map((exp) => (
            <article key={exp.id} className="panel-card overflow-hidden">
              <div className="border-b border-border bg-surface/50 px-6 py-5">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-accent">
                        <Briefcase className="h-3.5 w-3.5" />
                        {exp.type}
                      </span>
                      <span className="rounded-full border border-emerald/30 bg-emerald-soft px-2.5 py-0.5 font-mono text-[10px] font-medium text-emerald">
                        {exp.badge}
                      </span>
                    </div>
                    <h2 className="mt-2 text-2xl font-semibold tracking-tight text-foreground">
                      {exp.company}
                    </h2>
                    <p className="mt-0.5 text-sm font-medium text-muted-foreground">{exp.role}</p>
                  </div>

                  <div className="text-left font-mono text-xs text-dim sm:text-right">
                    <p className="text-foreground">{exp.period}</p>
                    <p className="mt-1 inline-flex items-center gap-1">
                      <MapPin className="h-3 w-3" />
                      {exp.location}
                    </p>
                  </div>
                </div>
              </div>

              <div className="space-y-6 p-6">
                <p className="text-sm leading-relaxed text-muted-foreground">{exp.summary}</p>

                <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                  {exp.metrics.map((m) => (
                    <div key={m.label} className="rounded-lg border border-border bg-surface/50 p-3">
                      <p className="font-mono text-lg font-semibold text-foreground">{m.value}</p>
                      <p className="text-[11px] text-dim">{m.label}</p>
                    </div>
                  ))}
                </div>

                <div>
                  <h3 className="mb-3 font-mono text-[11px] font-semibold uppercase tracking-wider text-dim">
                    Yang saya kerjakan
                  </h3>
                  <ul className="space-y-2.5">
                    {exp.highlights.map((item) => (
                      <li key={item} className="flex items-start gap-2.5 text-sm text-muted-foreground">
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald" />
                        <span className="leading-relaxed">{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="flex flex-wrap gap-1.5">
                  {exp.stack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded border border-border bg-surface px-2.5 py-1 font-mono text-[11px] text-foreground"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="flex flex-wrap items-center gap-2.5 border-t border-border pt-4">
                  {exp.projectIds.map((pid) => {
                    const proj = PROJECTS.find((p) => p.id === pid);
                    if (!proj) return null;
                    return (
                      <button
                        key={pid}
                        type="button"
                        onClick={() => openProjectById(pid)}
                        className="inline-flex h-8 items-center gap-1.5 rounded-md border border-border-strong bg-surface px-3 text-xs font-medium text-foreground transition-colors hover:border-accent hover:text-accent"
                      >
                        Lihat proyek: {proj.title}
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </button>
                    );
                  })}

                  {exp.certificateRef && pklCert && (
                    <button
                      type="button"
                      onClick={() => openCert(pklCert)}
                      className="inline-flex h-8 items-center gap-1.5 rounded-md bg-accent px-3 text-xs font-medium text-white transition-colors hover:bg-accent-hover"
                    >
                      <Award className="h-3.5 w-3.5" />
                      Lihat Sertifikat PKL
                    </button>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Industry & Academic Supervisors */}
        <section className="mt-12">
          <h2 className="text-lg font-semibold tracking-tight text-foreground">
            Pembimbing &amp; Referensi
          </h2>
          <p className="mt-1 text-xs text-dim">
            Kontak pembimbing tersedia jika diperlukan untuk proses rekrutmen.
          </p>
          <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-3">
            {REFERENCES.map((ref) => (
              <div key={ref.name} className="panel-card p-5">
                <p className="text-sm font-semibold text-foreground">{ref.name}</p>
                <p className="mt-1 text-xs font-medium text-accent">{ref.role}</p>
                <p className="mt-1 text-xs text-muted-foreground">{ref.organization}</p>
              </div>
            ))}
          </div>
          <div className="mt-6">
            <Link
              to="/contact"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-accent hover:text-accent-hover"
            >
              Minta referensi lengkap atau diskusikan peluang →
            </Link>
          </div>
        </section>
      </motion.div>
    </div>
  );
}
