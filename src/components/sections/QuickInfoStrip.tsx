import { useState, type MouseEvent } from 'react';
import gsap from 'gsap';
import { hotelConfig } from '@/config/hotel.config';
import { useGsapContext } from '@/hooks/useGsapContext';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { useMediaQuery } from '@/hooks/useMediaQuery';
import { Icon } from '@/components/ui/Icon';
import type { QuickInfoItem } from '@/types/hotel.types';
import { THEME } from '@/config/theme';

function TiltInfoCard({ item }: { item: QuickInfoItem }) {
  const reducedMotion = useReducedMotion();
  const isDesktop = useMediaQuery('(pointer: fine) and (min-width: 1024px)');
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });

  const handleMove = (e: MouseEvent<HTMLDivElement>) => {
    if (reducedMotion || !isDesktop) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ rx: -py * 10, ry: px * 10 });
  };

  return (
    <div
      onMouseMove={handleMove}
      onMouseLeave={() => setTilt({ rx: 0, ry: 0 })}
      style={{
        transform:
          !reducedMotion && isDesktop
            ? `perspective(700px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`
            : undefined,
        transition: 'transform 0.35s cubic-bezier(0.22, 1, 0.36, 1)',
      }}
      className="quick-info-card flex items-center gap-3.5 rounded-card border border-ceylon/10 bg-mist/65 p-4 shadow-soft hover:border-gold/50"
    >
      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-ceylon text-gold-light">
        <Icon name={item.icon} className="h-5 w-5" />
      </div>
      <div className="min-w-0">
        <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-charcoal-muted">
          {item.label}
        </p>
        <p className="truncate font-serif text-lg font-semibold text-ceylon">{item.value}</p>
      </div>
    </div>
  );
}

export function QuickInfoStrip() {
  const reducedMotion = useReducedMotion();

  const scopeRef = useGsapContext(() => {
    if (reducedMotion) return;
    gsap.from('.quick-info-card', {
      y: 26,
      opacity: 0,
      duration: 0.85,
      stagger: 0.08,
      ease: THEME.motion.easeLuxury,
      scrollTrigger: {
        trigger: '.quick-info-grid',
        start: 'top 86%',
        once: true,
      },
    });
  }, [reducedMotion]);

  return (
    <section
      ref={scopeRef}
      aria-label="Essential Hotel Information"
      className="mx-auto max-w-7xl px-4 pb-8 pt-10 sm:px-6 lg:pt-14"
    >
      <div className="quick-info-grid grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
        {hotelConfig.quickInfo.map((item) => (
          <TiltInfoCard key={item.id} item={item} />
        ))}
      </div>
    </section>
  );
}
