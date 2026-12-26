import { Link } from 'react-router';
import { Github, Instagram, Linkedin, Mail } from 'lucide-react';
import { usePortfolioData } from '../../lib/usePortfolioData.ts';

export default function Footer() {
  const { profile, ui } = usePortfolioData();
  return (
    <footer className="mt-20 border-t border-border bg-panel/40">
      <div className="mx-auto flex max-w-[1040px] flex-col items-start justify-between gap-6 px-5 py-10 sm:flex-row sm:items-center sm:px-6">
        <div className="space-y-1">
          <p className="text-xs font-medium text-muted-foreground">{profile.statusLabel}</p>
          <p className="text-xs text-dim">
            © {new Date().getFullYear()} {profile.fullName} · {profile.school}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-4 text-xs text-muted-foreground">
          <Link to="/experience" className="transition-colors hover:text-foreground">
            {ui.nav.experience}
          </Link>
          <Link to="/projects" className="transition-colors hover:text-foreground">
            {ui.nav.projects}
          </Link>
          <a
            href={profile.cvPath}
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors hover:text-foreground"
          >
            CV
          </a>
          <span className="h-3.5 w-px bg-border" aria-hidden="true" />
          <div className="flex items-center gap-2.5">
            <a
              href={profile.contact.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="text-muted-foreground transition-colors hover:text-foreground"
            >
              <Github className="h-4 w-4" />
            </a>
            <a
              href={profile.contact.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="text-muted-foreground transition-colors hover:text-foreground"
            >
              <Linkedin className="h-4 w-4" />
            </a>
            <a
              href={profile.contact.instagram}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
              className="text-muted-foreground transition-colors hover:text-foreground"
            >
              <Instagram className="h-4 w-4" />
            </a>
            <a
              href={`mailto:${profile.contact.email}`}
              aria-label="Email"
              className="text-muted-foreground transition-colors hover:text-foreground"
            >
              <Mail className="h-4 w-4" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
