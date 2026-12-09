import type { ReactNode } from 'react';

type BadgeTone = 'gold' | 'ceylon' | 'cinnamon' | 'mist' | 'glass';

interface BadgeProps {
  children: ReactNode;
  tone?: BadgeTone;
  className?: string;
}

const TONE_CLASSES: Record<BadgeTone, string> = {
  gold: 'bg-gold/18 text-gold-dark border border-gold/35',
  ceylon: 'bg-ceylon text-sand border border-ceylon-light',
  cinnamon: 'bg-cinnamon text-sand border border-cinnamon-light',
  mist: 'bg-mist text-ceylon border border-mist-dark',
  glass: 'bg-ceylon-deep/55 text-sand border border-sand/20 backdrop-blur-md',
};

export function Badge({ children, tone = 'mist', className = '' }: BadgeProps) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-medium tracking-wide ${TONE_CLASSES[tone]} ${className}`}
    >
      {children}
    </span>
  );
}
