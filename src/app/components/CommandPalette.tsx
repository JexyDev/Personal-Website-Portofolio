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
  Languages,
  Mail,
  Search,
  SunMoon,
  User,
} from 'lucide-react';
import { toast } from 'sonner';
import { useWorkspace } from '../../context/WorkspaceContext.tsx';
import { usePortfolioData } from '../../lib/usePortfolioData.ts';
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
  const { profile, projects, toggleLang, ui } = usePortfolioData();
  const [query, setQuery] = useState('');
  const [selectedIndex, setSelectedIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  const actions = useMemo<PaletteAction[]>(() => {
    const navActions: PaletteAction[] = [
      { id: 'nav-home', group: ui.palette.groupPages, label: ui.nav.home, hint: '/', icon: Home, run: () => navigate('/') },
      { id: 'nav-exp', group: ui.palette.groupPages, label: ui.nav.experience, hint: '/experience', icon: Briefcase, run: () => navigate('/experience') },
      { id: 'nav-proj', group: ui.palette.groupPages, label: ui.nav.projects, hint: '/projects', icon: FolderGit2, run: () => navigate('/projects') },
      { id: 'nav-cert', group: ui.palette.groupPages, label: ui.nav.certificates, hint: '/certificates', icon: Award, run: () => navigate('/certificates') },
      { id: 'nav-about', group: ui.palette.groupPages, label: ui.nav.about, hint: '/about', icon: User, run: () => navigate('/about') },
      { id: 'nav-contact', group: ui.palette.groupPages, label: ui.nav.contact, hint: '/contact', icon: Mail, run: () => navigate('/contact') },
    ];

    const projectActions: PaletteAction[] = projects.slice(0, 6).map((p) => ({
      id: `proj-${p.id}`,
      group: ui.palette.groupProjects,
      label: p.title,
      hint: p.categoryLabel,
      icon: FolderGit2,
      run: () => openProjectById(p.id),
    }));

    const quickActions: PaletteAction[] = [
      {
        id: 'act-cv',
        group: ui.palette.groupActions,
        label: ui.palette.openCv,
        hint: ui.palette.newTab,
        icon: FileText,
        run: () => window.open(profile.cvPath, '_blank', 'noopener,noreferrer'),
      },
      {
        id: 'act-email',
        group: ui.palette.groupActions,
        label: ui.palette.copyEmail,
        hint: profile.contact.email,
        icon: Copy,
        run: async () => {
          const ok = await copyToClipboard(profile.contact.email);
          toast[ok ? 'success' : 'error'](ok ? ui.palette.emailCopiedOk : ui.palette.emailCopiedErr);
        },
      },
      {
        id: 'act-lang',
        group: ui.palette.groupActions,
        label: ui.palette.toggleLang,
        hint: ui.palette.toOtherLang,
        icon: Languages,
        run: toggleLang,
      },
      {
        id: 'act-theme',
        group: ui.palette.groupActions,
        label: ui.palette.toggleTheme,
        hint: resolvedTheme === 'dark' ? ui.palette.toLight : ui.palette.toDark,
        icon: SunMoon,
        run: () => setTheme(resolvedTheme === 'dark' ? 'light' : 'dark'),
      },
    ];

    return [...navActions, ...projectActions, ...quickActions];
  }, [navigate, openProjectById, profile, projects, resolvedTheme, setTheme, toggleLang, ui]);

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
            aria-label={ui.palette.aria}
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
                placeholder={ui.palette.placeholder}
                className="w-full bg-transparent text-sm text-foreground placeholder:text-dim focus:outline-none"
              />
              <kbd className="rounded border border-border bg-surface px-1.5 py-0.5 font-mono text-[10px] text-dim">
                ESC
              </kbd>
            </div>

            <div className="max-h-[55vh] overflow-y-auto p-2">
              {filtered.length === 0 ? (
                <p className="px-3 py-8 text-center text-xs text-muted-foreground">
                  {ui.palette.empty} &ldquo;{query}&rdquo;.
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
