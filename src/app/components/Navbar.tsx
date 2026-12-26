import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router';
import { useTheme } from 'next-themes';
import { AnimatePresence, motion } from 'motion/react';
import { FileText, Menu, Moon, Search, Sun, X } from 'lucide-react';
import { useWorkspace } from '../../context/WorkspaceContext.tsx';
import { usePortfolioData } from '../../lib/usePortfolioData.ts';
import { cn } from '../../lib/utils.ts';

export default function Navbar() {
  const location = useLocation();
  const { resolvedTheme, setTheme } = useTheme();
  const { togglePalette } = useWorkspace();
  const { lang, toggleLang, profile, ui } = usePortfolioData();
  const [mounted, setMounted] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);

  const navItems = [
    { label: ui.nav.home, path: '/' },
    { label: ui.nav.experience, path: '/experience' },
    { label: ui.nav.projects, path: '/projects' },
    { label: ui.nav.certificates, path: '/certificates' },
    { label: ui.nav.about, path: '/about' },
    { label: ui.nav.contact, path: '/contact' },
  ] as const;

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    setIsMobileOpen(false);
  }, [location.pathname]);

  const isActive = (path: string) =>
    path === '/' ? location.pathname === '/' : location.pathname.startsWith(path);

  const toggleTheme = () => {
    setTheme(resolvedTheme === 'dark' ? 'light' : 'dark');
  };

  return (
    <header className="sticky top-0 z-40 h-14 border-b border-border bg-background/85 backdrop-blur-md">
      <div className="mx-auto flex h-full max-w-[1040px] items-center justify-between gap-4 px-5 sm:px-6">
        {/* Brand */}
        <Link to="/" className="flex shrink-0 items-center gap-2.5 group">
          <span className="grid h-7 w-7 place-items-center rounded-md border border-border-strong bg-surface-elevated font-mono text-xs font-semibold text-foreground transition-colors group-hover:border-accent">
            {profile.monogram}
          </span>
          <span className="text-sm font-semibold tracking-tight text-foreground">
            {profile.shortName}
          </span>
        </Link>

        {/* Desktop Navigation */}
        <nav aria-label="Primary navigation" className="hidden items-center gap-1 lg:flex">
          {navItems.map((item) => {
            const active = isActive(item.path);
            return (
              <Link
                key={item.path}
                to={item.path}
                className={cn(
                  'relative rounded-md px-2.5 py-1.5 text-[13px] font-medium transition-colors',
                  active
                    ? 'text-foreground'
                    : 'text-muted-foreground hover:bg-surface hover:text-foreground',
                )}
              >
                {item.label}
                {active && (
                  <motion.span
                    layoutId="nav-active-underline"
                    className="absolute inset-x-2.5 -bottom-[11px] h-[2px] rounded-full bg-accent"
                    transition={{ type: 'spring', stiffness: 450, damping: 35 }}
                  />
                )}
              </Link>
            );
          })}
        </nav>

        {/* Right Actions */}
        <div className="flex shrink-0 items-center gap-2">
          <button
            type="button"
            onClick={togglePalette}
            aria-label={ui.nav.searchAria}
            className="hidden h-8 items-center gap-2 rounded-md border border-border bg-panel px-2.5 text-xs text-muted-foreground transition-colors hover:border-border-strong hover:text-foreground sm:inline-flex"
          >
            <Search className="h-3.5 w-3.5" />
            <span>{ui.nav.search}</span>
            <kbd className="rounded border border-border bg-surface px-1 py-0.5 font-mono text-[10px] text-dim">
              Ctrl K
            </kbd>
          </button>

          <button
            type="button"
            onClick={toggleLang}
            aria-label={ui.nav.langAria}
            title={ui.nav.langAria}
            className="inline-flex h-8 items-center rounded-md border border-border bg-panel px-2 font-mono text-[11px] font-medium text-muted-foreground transition-colors hover:border-border-strong hover:text-foreground"
          >
            <span className={cn(lang === 'id' && 'text-foreground font-semibold')}>ID</span>
            <span className="mx-1 text-dim">/</span>
            <span className={cn(lang === 'en' && 'text-foreground font-semibold')}>EN</span>
          </button>

          <button
            type="button"
            onClick={toggleTheme}
            aria-label={
              mounted && resolvedTheme === 'dark' ? ui.nav.toggleToLight : ui.nav.toggleToDark
            }
            className="grid h-8 w-8 place-items-center rounded-md border border-border bg-panel text-muted-foreground transition-colors hover:border-border-strong hover:text-foreground"
          >
            {mounted && resolvedTheme === 'dark' ? (
              <Sun className="h-3.5 w-3.5" />
            ) : (
              <Moon className="h-3.5 w-3.5" />
            )}
          </button>

          <a
            href={profile.cvPath}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden h-8 items-center gap-1.5 rounded-md bg-accent px-3 text-xs font-medium text-white transition-colors hover:bg-accent-hover sm:inline-flex"
          >
            <FileText className="h-3.5 w-3.5" />
            <span>{ui.nav.cv}</span>
          </a>

          <button
            type="button"
            onClick={() => setIsMobileOpen((prev) => !prev)}
            aria-label={ui.nav.openMenu}
            aria-expanded={isMobileOpen}
            className="grid h-8 w-8 place-items-center rounded-md border border-border bg-panel text-foreground lg:hidden"
          >
            {isMobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown */}
      <AnimatePresence>
        {isMobileOpen && (
          <motion.nav
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.16 }}
            aria-label="Mobile navigation"
            className="border-b border-border bg-background/95 px-5 py-4 backdrop-blur-md lg:hidden"
          >
            <div className="flex flex-col gap-1">
              {navItems.map((item) => (
                <Link
                  key={item.path}
                  to={item.path}
                  className={cn(
                    'rounded-md px-3 py-2 text-sm font-medium transition-colors',
                    isActive(item.path)
                      ? 'bg-accent-soft text-foreground'
                      : 'text-muted-foreground hover:bg-surface hover:text-foreground',
                  )}
                >
                  {item.label}
                </Link>
              ))}
            </div>
            <div className="mt-3 flex items-center gap-2 border-t border-border pt-3">
              <button
                type="button"
                onClick={() => {
                  setIsMobileOpen(false);
                  togglePalette();
                }}
                className="flex h-9 flex-1 items-center justify-center gap-2 rounded-md border border-border bg-panel text-xs font-medium text-foreground"
              >
                <Search className="h-3.5 w-3.5" />
                {ui.nav.quickSearch}
              </button>
              <a
                href={profile.cvPath}
                target="_blank"
                rel="noopener noreferrer"
                className="flex h-9 flex-1 items-center justify-center gap-2 rounded-md bg-accent text-xs font-medium text-white"
              >
                <FileText className="h-3.5 w-3.5" />
                {ui.nav.viewCv}
              </a>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
