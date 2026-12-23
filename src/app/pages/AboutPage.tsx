import { motion } from 'motion/react';
import { GraduationCap, Heart, MapPin, Sparkles } from 'lucide-react';
import { BEYOND_CODE, EDUCATION, MILESTONES, PROFILE } from '../../data/profile.ts';

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-[1040px] px-5 py-12 sm:px-6 lg:py-16">
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35 }}
        className="space-y-14"
      >
        {/* Intro Split */}
        <section className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <p className="font-mono text-[11px] uppercase tracking-wider text-accent">
              Tentang saya
            </p>
            <h1 className="mt-1.5 text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
              Cara saya belajar dan bekerja.
            </h1>
            <p className="mt-4 text-[15px] leading-relaxed text-muted-foreground">
              {PROFILE.philosophy}
            </p>
            <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
              Saya mulai serius belajar ngoding sejak masuk{' '}
              <strong className="text-foreground">{PROFILE.school}</strong> jurusan{' '}
              <strong className="text-foreground">PPLG</strong> tahun 2024. Awalnya cuma bikin
              halaman HTML sederhana, lalu pelan-pelan lanjut sampai ikut mengerjakan aplikasi
              sungguhan selama PKL 6 bulan di{' '}
              <strong className="text-foreground">PT. Makerindo Prima Solusi, Bandung</strong>.
            </p>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
              Kalau lagi buntu, saya juga sering diskusi bareng AI untuk cari sudut pandang baru.
              Tapi setiap kode yang masuk ke proyek tetap saya baca, pahami, dan tes sendiri dulu.
            </p>
            <img
              src={PROFILE.signature}
              alt="Tanda tangan Jeremy Darrell"
              className="signature-ink mt-6 h-10 w-auto select-none"
            />
          </div>

          <div className="lg:col-span-4">
            <div className="panel-card mx-auto max-w-[290px] overflow-hidden lg:ml-auto lg:mr-0">
              <div className="aspect-[3/4] border-b border-border bg-surface">
                <img
                  src={PROFILE.portrait}
                  alt={PROFILE.fullName}
                  className="h-full w-full object-cover object-top"
                />
              </div>
              <div className="flex items-center justify-between px-4 py-2.5 font-mono text-[11px]">
                <span className="text-foreground">{PROFILE.shortName}</span>
                <span className="inline-flex items-center gap-1 text-dim">
                  <MapPin className="h-3 w-3" />
                  Bogor, ID
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* Timeline */}
        <section>
          <div className="mb-6 flex items-center gap-2">
            <Sparkles className="h-4 w-4 text-accent" />
            <h2 className="text-xl font-semibold tracking-tight text-foreground">
              Perjalanan saya
            </h2>
          </div>
          <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
            {MILESTONES.map((m) => (
              <div key={m.year} className="panel-card flex flex-col p-5">
                <span className="font-mono text-xs font-semibold text-accent">{m.year}</span>
                <h3 className="mt-2 text-base font-semibold text-foreground">{m.title}</h3>
                <p className="mt-2 flex-1 text-xs leading-relaxed text-muted-foreground">
                  {m.summary}
                </p>
                <p className="mt-4 border-t border-border pt-3 font-mono text-[10px] text-emerald">
                  {m.outcome}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Education */}
        <section>
          <div className="mb-6 flex items-center gap-2">
            <GraduationCap className="h-4 w-4 text-accent" />
            <h2 className="text-xl font-semibold tracking-tight text-foreground">Pendidikan</h2>
          </div>
          <div className="space-y-4">
            {EDUCATION.map((edu) => (
              <div key={edu.school} className="panel-card p-6">
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <div>
                    <h3 className="text-lg font-semibold text-foreground">{edu.school}</h3>
                    <p className="text-sm text-muted-foreground">{edu.program}</p>
                  </div>
                  <div className="text-left font-mono text-xs sm:text-right">
                    <p className="text-foreground">{edu.period}</p>
                    <p className="text-dim">{edu.location}</p>
                  </div>
                </div>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{edu.note}</p>
                {edu.highlights && (
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {edu.highlights.map((h) => (
                      <span
                        key={h}
                        className="rounded border border-border bg-surface px-2.5 py-1 font-mono text-[11px] text-foreground"
                      >
                        {h}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>
        </section>

        {/* Beyond Code */}
        <section>
          <div className="mb-6 flex items-center gap-2">
            <Heart className="h-4 w-4 text-accent" />
            <h2 className="text-xl font-semibold tracking-tight text-foreground">Di luar coding</h2>
          </div>
          <div className="grid grid-cols-1 items-stretch gap-5 lg:grid-cols-12">
            <div className="panel-card overflow-hidden lg:col-span-4">
              <div className="aspect-[3/4] bg-surface">
                <img
                  src={PROFILE.bassPhoto}
                  alt="Jeremy bermain bass di TH CUP 2025"
                  className="h-full w-full object-cover object-center"
                />
              </div>
            </div>
            <div className="grid grid-cols-1 gap-4 lg:col-span-8">
              {BEYOND_CODE.map((item) => (
                <div key={item.title} className="panel-card p-5">
                  <h3 className="text-sm font-semibold text-foreground">{item.title}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
                    {item.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </motion.div>
    </div>
  );
}
