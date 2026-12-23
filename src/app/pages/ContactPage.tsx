import { useState, type FormEvent } from 'react';
import { motion } from 'motion/react';
import {
  Check,
  Clock,
  Copy,
  Github,
  Instagram,
  Linkedin,
  Mail,
  MessageCircle,
  Send,
} from 'lucide-react';
import { toast } from 'sonner';
import { PROFILE } from '../../data/profile.ts';
import { validateContactForm, type ContactFormInput } from '../../lib/validation.ts';
import { copyToClipboard } from '../../lib/utils.ts';

const INITIAL_FORM: ContactFormInput = {
  name: '',
  email: '',
  subject: '',
  message: '',
};

export default function ContactPage() {
  const [form, setForm] = useState<ContactFormInput>(INITIAL_FORM);
  const [errors, setErrors] = useState<Partial<Record<keyof ContactFormInput, string>>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [copiedField, setCopiedField] = useState<string | null>(null);

  const handleCopy = async (label: string, value: string) => {
    const ok = await copyToClipboard(value);
    if (ok) {
      setCopiedField(label);
      toast.success(`${label} disalin ke clipboard.`);
      window.setTimeout(() => setCopiedField(null), 1800);
    } else {
      toast.error(`Gagal menyalin ${label}.`);
    }
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const validation = validateContactForm(form);
    if (!validation.success || !validation.data) {
      setErrors(validation.fieldErrors);
      toast.error('Mohon periksa kembali kolom yang masih belum valid.');
      return;
    }

    setErrors({});
    setIsSubmitting(true);

    try {
      const response = await fetch(PROFILE.contact.formspreeEndpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify(validation.data),
      });

      if (!response.ok) {
        throw new Error(`Form endpoint returned HTTP ${response.status}`);
      }

      toast.success('Pesan terkirim! Terima kasih, saya akan segera membalas.');
      setForm(INITIAL_FORM);
    } catch (error) {
      const detail = error instanceof Error ? error.message : 'Network error';
      toast.error(`Gagal mengirim via form (${detail}). Silakan hubungi lewat email atau WhatsApp.`);
    } finally {
      setIsSubmitting(false);
    }
  };

  const channels = [
    {
      label: 'Email',
      value: PROFILE.contact.email,
      href: `mailto:${PROFILE.contact.email}`,
      icon: Mail,
      copyable: true,
    },
    {
      label: 'WhatsApp',
      value: PROFILE.contact.phoneDisplay,
      href: PROFILE.contact.whatsappUrl,
      icon: MessageCircle,
      copyable: true,
    },
    {
      label: 'GitHub',
      value: '@JexyDev',
      href: PROFILE.contact.github,
      icon: Github,
      copyable: false,
    },
    {
      label: 'LinkedIn',
      value: 'linkedin.com/in/jereexy',
      href: PROFILE.contact.linkedin,
      icon: Linkedin,
      copyable: false,
    },
    {
      label: 'Instagram',
      value: '@jeree.xy',
      href: PROFILE.contact.instagram,
      icon: Instagram,
      copyable: false,
    },
  ];

  return (
    <div className="mx-auto max-w-[1040px] px-5 py-12 sm:px-6 lg:py-16">
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35 }}
      >
        <p className="font-mono text-[11px] uppercase tracking-wider text-accent">Kontak</p>
        <h1 className="mt-1.5 text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
          Mari berdiskusi.
        </h1>
        <p className="mt-3 max-w-2xl text-[15px] leading-relaxed text-muted-foreground">
          Setelah menyelesaikan PKL di PT. Makerindo Prima Solusi, saya siap untuk kesempatan{' '}
          <strong className="text-foreground">kerja junior</strong>, proyek freelance web atau
          mobile, serta kolaborasi tim.
        </p>

        <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Contact Form */}
          <div className="panel-card p-6 lg:col-span-7">
            <h2 className="text-base font-semibold text-foreground">Kirim pesan langsung</h2>
            <p className="mt-1 text-xs text-dim">
              Isi kolom di bawah ini, lalu klik kirim.
            </p>

            <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-4">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="contact-name" className="mb-1.5 block text-xs font-medium text-foreground">
                    Nama
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    value={form.name}
                    onChange={(e) => setForm((prev) => ({ ...prev, name: e.target.value }))}
                    placeholder="Nama lengkap Anda"
                    className="h-10 w-full rounded-md border border-border bg-surface px-3 text-sm text-foreground placeholder:text-dim focus:border-accent focus:outline-none"
                  />
                  {errors.name && <p className="mt-1 text-xs text-danger">{errors.name}</p>}
                </div>

                <div>
                  <label htmlFor="contact-email" className="mb-1.5 block text-xs font-medium text-foreground">
                    Email
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    value={form.email}
                    onChange={(e) => setForm((prev) => ({ ...prev, email: e.target.value }))}
                    placeholder="anda@domain.com"
                    className="h-10 w-full rounded-md border border-border bg-surface px-3 text-sm text-foreground placeholder:text-dim focus:border-accent focus:outline-none"
                  />
                  {errors.email && <p className="mt-1 text-xs text-danger">{errors.email}</p>}
                </div>
              </div>

              <div>
                <label htmlFor="contact-subject" className="mb-1.5 block text-xs font-medium text-foreground">
                  Subjek
                </label>
                <input
                  id="contact-subject"
                  type="text"
                  value={form.subject}
                  onChange={(e) => setForm((prev) => ({ ...prev, subject: e.target.value }))}
                  placeholder="Misal: Peluang Junior Developer / Proyek Web"
                  className="h-10 w-full rounded-md border border-border bg-surface px-3 text-sm text-foreground placeholder:text-dim focus:border-accent focus:outline-none"
                />
                {errors.subject && <p className="mt-1 text-xs text-danger">{errors.subject}</p>}
              </div>

              <div>
                <label htmlFor="contact-message" className="mb-1.5 block text-xs font-medium text-foreground">
                  Pesan
                </label>
                <textarea
                  id="contact-message"
                  rows={5}
                  value={form.message}
                  onChange={(e) => setForm((prev) => ({ ...prev, message: e.target.value }))}
                  placeholder="Ceritakan singkat kebutuhan atau diskusi yang ingin dijalankan..."
                  className="w-full resize-none rounded-md border border-border bg-surface px-3 py-2.5 text-sm text-foreground placeholder:text-dim focus:border-accent focus:outline-none"
                />
                {errors.message && <p className="mt-1 text-xs text-danger">{errors.message}</p>}
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="inline-flex h-10 w-full items-center justify-center gap-2 rounded-md bg-accent px-4 text-sm font-medium text-white transition-colors hover:bg-accent-hover disabled:cursor-not-allowed disabled:opacity-60"
              >
                <Send className="h-4 w-4" />
                {isSubmitting ? 'Mengirim...' : 'Kirim Pesan'}
              </button>

              <p className="flex items-center gap-1.5 font-mono text-[11px] text-dim">
                <Clock className="h-3.5 w-3.5" />
                Respon rata-rata: 1–2 jam kerja (WIB / GMT+7)
              </p>
            </form>
          </div>

          {/* Direct Channels */}
          <div className="space-y-4 lg:col-span-5">
            <div className="panel-card p-6">
              <div className="flex items-center gap-2 font-mono text-xs text-emerald">
                <span className="status-dot" />
                <span>Siap menerima proyek &amp; kerja</span>
              </div>
              <p className="mt-2 text-sm text-foreground font-medium">
                {PROFILE.statusLabel}
              </p>
              <div className="mt-4 space-y-1.5 border-t border-border pt-4 font-mono text-xs text-muted-foreground">
                <div className="flex justify-between">
                  <span className="text-dim">Lokasi</span>
                  <span>{PROFILE.location}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-dim">Zona waktu</span>
                  <span>GMT+7 (WIB)</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-dim">Sistem kerja</span>
                  <span>Remote / Hybrid / On-site</span>
                </div>
              </div>
            </div>

            <div className="panel-card divide-y divide-border overflow-hidden">
              {channels.map((ch) => {
                const Icon = ch.icon;
                const isCopied = copiedField === ch.label;
                return (
                  <div
                    key={ch.label}
                    className="flex items-center justify-between gap-3 px-4 py-3 transition-colors hover:bg-surface/60"
                  >
                    <a
                      href={ch.href}
                      target={ch.href.startsWith('http') ? '_blank' : undefined}
                      rel={ch.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                      className="flex min-w-0 flex-1 items-center gap-3"
                    >
                      <Icon className="h-4 w-4 shrink-0 text-accent" />
                      <div className="min-w-0">
                        <p className="text-xs font-medium text-foreground">{ch.label}</p>
                        <p className="truncate font-mono text-[11px] text-muted-foreground">
                          {ch.value}
                        </p>
                      </div>
                    </a>
                    {ch.copyable && (
                      <button
                        type="button"
                        onClick={() => handleCopy(ch.label, ch.value)}
                        aria-label={`Salin ${ch.label}`}
                        className="grid h-7 w-7 shrink-0 place-items-center rounded border border-border bg-surface text-muted-foreground hover:border-border-strong hover:text-foreground"
                      >
                        {isCopied ? (
                          <Check className="h-3.5 w-3.5 text-emerald" />
                        ) : (
                          <Copy className="h-3.5 w-3.5" />
                        )}
                      </button>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
