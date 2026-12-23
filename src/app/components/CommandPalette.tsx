import { useEffect, useMemo, useRef, useState } from 'react';
import { useNavigate } from 'react-router';
import { useTheme } from 'next-themes';
import { AnimatePresence, motion } from 'motion/react';
import {
  ArrowRight,
  Award,
  Briefcase,
  Copy,
  FileText,
  FolderGit2,
  Home,
  Mail,
  Search,
  SunMoon,
  User,
} from 'lucide-react';
import { toast } from 'sonner';
import { PROFILE } from '../../data/profile.ts';
import { PROJECTS } from '../../data/projects.ts';
import { useWorkspace } from '../../context/WorkspaceContext.tsx';
import { cn, copyToClipboard } from '../../lib/utils.ts';

interface PaletteAction {
  id: string;
  group: string;
  label: string;
  hint: string;
  icon: typeof Home;
  run: () => void;
}

export default function CommandPalette() {
  const navigate = useNavigate();
  const { resolvedTheme, setTheme } = useTheme();
  const { isPaletteOpen, setPaletteOpen, openProjectById } = useWorkspace();
  const [query, setQuery] = useState('');
  const [selectedIndex, setSelectedIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  const actions = useMemo<PaletteAction[]>(() => {
    const navActions: PaletteAction[] = [
      { id: 'nav-home', group: 'Halaman', label: 'Beranda', hint: '/', icon: Home, run: () => navigate('/') },
      { id: 'nav-exp', group: 'Halaman', label: 'Pengalaman & PKL', hint: '/experience', icon: Briefcase, run: () => navigate('/experience') },
      { id: 'nav-proj', group: 'Halaman', label: 'Daftar Proyek', hint: '/projects', icon: FolderGit2, run: () => navigate('/projects') },
      { id: 'nav-cert', group: 'Halaman', label: 'Sertifikat', hint: '/certificates', icon: Award, run: () => navigate('/certificates') },
      { id: 'nav-about', group: 'Halaman', label: 'Tentang Saya', hint: '/about', icon: User, run: () => navigate('/about') },
      { id: 'nav-contact', group: 'Halaman', label: 'Kontak', hint: '/contact', icon: Mail, run: () => navigate('/contact') },
    ];

    const projectActions: PaletteAction[] = PROJECTS.slice(0, 6).map((p) => ({
      id: `proj-${p.id}`,
      group: 'Case Studies',
      label: p.title,
      hint: p.categoryLabel,
      icon: FolderGit2,
      run: () => openProjectById(p.id),
    }));

    const quickActions: PaletteAction[] = [
      {
        id: 'act-cv',
        group: 'Aksi',
        label: 'Buka CV (Siap Cetak)',
        hint: 'Tab baru',
        icon: FileText,
        run: () => window.open(PROFILE.cvPath, '_blank', 'noopener,noreferrer'),
      },
      {
        id: 'act-email',
        group: 'Aksi',
        label: 'Salin Alamat Email',
        hint: PROFILE.contact.email,
        icon: Copy,
        run: async () => {
          const ok = await copyToClipboard(PROFILE.contact.email);
          toast[ok ? 'success' : 'error'](ok ? 'Email disalin ke clipboard.' : 'Gagal menyalin email.');
        },
      },
      {
        id: 'act-theme',
        group: 'Aksi',
        label: 'Ganti Mode Gelap / Terang',
        hint: resolvedTheme === 'dark' ? 'Ke mode terang' : 'Ke mode gelap',
        icon: SunMoon,
        run: () => setTheme(resolvedTheme === 'dark' ? 'light' : 'dark'),
      },
    ];

    return [...navActions, ...projectActions, ...quickActions];
  }, [navigate, openProjectById, resolvedTheme, setTheme]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return actions;
    return actions.filter(
      (a) =>
        a.label.toLowerCase().includes(q) ||
        a.group.toLowerCase().includes(q) ||
        a.hint.toLowerCase().includes(q),
    );
  }, [actions, query]);

  useEffect(() => {
    if (isPaletteOpen) {
      setQuery('');
      setSelectedIndex(0);
      setTimeout(() => inputRef.current?.focus(), 20);
    }
  }, [isPaletteOpen]);

  useEffect(() => {
    setSelectedIndex(0);
  }, [query]);

  const runAction = (action: PaletteAction | undefined) => {
    if (!action) return;
    setPaletteOpen(false);
    action.run();
  };

  return (
    <AnimatePresence>
      {isPaletteOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.14 }}
          onClick={() => setPaletteOpen(false)}
          className="fixed inset-0 z-50 flex items-start justify-center bg-black/65 px-4 pt-[12vh] backdrop-blur-xs"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.97, y: -8 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: -8 }}
            transition={{ duration: 0.16 }}
            onClick={(e) => e.stopPropagation()}
            role="dialog"
            aria-modal="true"
            aria-label="Cari halaman atau proyek"
            className="w-full max-w-lg overflow-hidden rounded-xl border border-border-strong bg-panel shadow-2xl"
          >
            <div className="flex items-center gap-3 border-b border-border px-4 py-3">
              <Search className="h-4 w-4 text-dim" />
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'ArrowDown') {
                    e.preventDefault();
                    setSelectedIndex((i) => Math.min(i + 1, Math.max(0, filtered.length - 1)));
                  } else if (e.key === 'ArrowUp') {
                    e.preventDefault();
                    setSelectedIndex((i) => Math.max(i - 1, 0));
                  } else if (e.key === 'Enter') {
                    e.preventDefault();
                    runAction(filtered[selectedIndex]);
                  }
                }}
                placeholder="Cari halaman, proyek, atau aksi..."
                className="w-full bg-transparent text-sm text-foreground placeholder:text-dim focus:outline-none"
              />
              <kbd className="rounded border border-border bg-surface px-1.5 py-0.5 font-mono text-[10px] text-dim">
                ESC
              </kbd>
            </div>

            <div className="max-h-[55vh] overflow-y-auto p-2">
              {filtered.length === 0 ? (
                <p className="px-3 py-8 text-center text-xs text-muted-foreground">
                  Tidak ada hasil untuk &ldquo;{query}&rdquo;.
                </p>
              ) : (
                filtered.map((item, idx) => {
                  const Icon = item.icon;
                  const active = idx === selectedIndex;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onMouseEnter={() => setSelectedIndex(idx)}
                      onClick={() => runAction(item)}
                      className={cn(
                        'flex w-full items-center justify-between gap-3 rounded-lg px-3 py-2.5 text-left text-sm transition-colors',
                        active
                          ? 'bg-accent-soft text-foreground'
                          : 'text-muted-foreground hover:bg-surface hover:text-foreground',
                      )}
                    >
                      <span className="flex items-center gap-3 min-w-0">
                        <Icon className={cn('h-4 w-4 shrink-0', active ? 'text-accent' : 'text-dim')} />
                        <span className="truncate font-medium">{item.label}</span>
                      </span>
                      <span className="flex shrink-0 items-center gap-2 font-mono text-[11px] text-dim">
                        <span className="hidden sm:inline">{item.hint}</span>
                        {active && <ArrowRight className="h-3.5 w-3.5 text-accent" />}
                      </span>
                    </button>
                  );
                })
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
