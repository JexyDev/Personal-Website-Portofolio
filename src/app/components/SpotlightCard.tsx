import type { MouseEvent, ReactNode } from 'react';
import { cn } from '../../lib/utils.ts';

interface SpotlightCardProps {
  children: ReactNode;
  className?: string;
  interactive?: boolean;
  onClick?: () => void;
  tabIndex?: number;
  role?: string;
  ariaLabel?: string;
}

export default function SpotlightCard({
  children,
  className,
  interactive = false,
  onClick,
  tabIndex,
  role,
  ariaLabel,
}: SpotlightCardProps) {
  const handleMove = (event: MouseEvent<HTMLDivElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    event.currentTarget.style.setProperty('--mx', `${event.clientX - rect.left}px`);
    event.currentTarget.style.setProperty('--my', `${event.clientY - rect.top}px`);
  };

  return (
    <div
      onMouseMove={handleMove}
      onClick={onClick}
      onKeyDown={(e) => {
        if (onClick && (e.key === 'Enter' || e.key === ' ')) {
          e.preventDefault();
          onClick();
        }
      }}
      tabIndex={tabIndex}
      role={role}
      aria-label={ariaLabel}
      className={cn(
        'panel-card spotlight-surface',
        interactive && 'panel-card-interactive cursor-pointer',
        className,
      )}
    >
      {children}
    </div>
  );
}
