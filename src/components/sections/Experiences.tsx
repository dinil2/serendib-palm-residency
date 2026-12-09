import { useState, type MouseEvent } from 'react';
import { useTranslation } from 'react-i18next';
import { Clock, MapPin, MessageCircle, Compass } from 'lucide-react';
import { hotelConfig } from '@/config/hotel.config';
import { formatLkr } from '@/lib/format';
import { buildExperienceWhatsAppUrl } from '@/lib/whatsapp';
import { useMediaQuery } from '@/hooks/useMediaQuery';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { ImageWithFallback } from '@/components/ui/ImageWithFallback';
import { Button } from '@/components/ui/Button';
import type { NearbyAttraction } from '@/types/hotel.types';

export function Experiences() {
  const { t } = useTranslation();
  const isDesktop = useMediaQuery('(pointer: fine) and (min-width: 1024px)');
  const reducedMotion = useReducedMotion();

  const [hoveredAttraction, setHoveredAttraction] = useState<NearbyAttraction | null>(null);
  const [tappedId, setTappedId] = useState<string | null>(null);
  const [pointerPos, setPointerPos] = useState({ x: 0, y: 0 });

  const handleRowMove = (e: MouseEvent<HTMLDivElement>) => {
    if (!isDesktop || reducedMotion) return;
    setPointerPos({ x: e.clientX, y: e.clientY });
  };

  return (
    <section id="experiences" className="bg-mist/45 py-16 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <SectionHeading
          eyebrow={t('experiences.eyebrow')}
          heading={t('experiences.heading')}
          subheading={t('experiences.subheading')}
        />

        {/* Experience cards */}
        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {hotelConfig.experiences.map((exp) => (
            <article
              key={exp.id}
              className="group flex flex-col overflow-hidden rounded-panel border border-ceylon/12 bg-sand shadow-soft transition-all duration-500 hover:-translate-y-1 hover:shadow-elevated"
            >
              <div className="relative overflow-hidden">
                <ImageWithFallback
                  src={exp.image}
                  alt={exp.title}
                  label={exp.title}
                  tone="golden"
                  className="aspect-[16/10] w-full transition-transform duration-700 ease-luxury group-hover:scale-105"
                  sizes="(max-width: 768px) 100vw, 33vw"
                />
                <span className="absolute left-3.5 top-3.5 rounded-full bg-ceylon-deep/80 px-3 py-1 text-[11px] font-medium text-gold-light backdrop-blur-sm">
                  {exp.bestTime}
                </span>
              </div>

              <div className="flex flex-1 flex-col p-5 sm:p-6">
                <h3 className="font-serif text-2xl font-medium text-ceylon">{exp.title}</h3>
                <p className="mt-1 text-xs font-medium text-gold-dark">{exp.subtitle}</p>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-charcoal-muted">
                  {exp.description}
                </p>

                <div className="mt-5 flex items-center justify-between border-t border-ceylon/10 pt-4 text-xs">
                  <span className="flex items-center gap-1.5 text-charcoal-muted">
                    <Clock className="h-3.5 w-3.5 text-gold-dark" />
                    {exp.duration}
                  </span>
                  <span className="font-serif text-lg font-semibold text-ceylon">
                    {t('rooms.from')} {formatLkr(exp.priceFromLkr)}
                  </span>
                </div>

                <Button
                  href={buildExperienceWhatsAppUrl(exp.title)}
                  target="_blank"
                  rel="noopener noreferrer"
                  variant="ghostDark"
                  size="sm"
                  className="mt-4 w-full"
                >
                  <MessageCircle className="h-3.5 w-3.5" />
                  <span>{t('experiences.enquire')}</span>
                </Button>
              </div>
            </article>
          ))}
        </div>

        {/* Nearby Attractions interactive list with cursor-following image reveal */}
        <div className="mt-20">
          <SectionHeading
            eyebrow={t('experiences.nearbyEyebrow')}
            heading={t('experiences.nearbyHeading')}
          />

          <div
            onMouseMove={handleRowMove}
            onMouseLeave={() => setHoveredAttraction(null)}
            className="mt-8 divide-y divide-ceylon/12 rounded-panel border border-ceylon/12 bg-sand px-4 sm:px-8"
          >
            {hotelConfig.nearbyAttractions.map((place) => {
              const isExpandedMobile = tappedId === place.id;
              return (
                <div
                  key={place.id}
                  onMouseEnter={() => isDesktop && setHoveredAttraction(place)}
                  onClick={() => !isDesktop && setTappedId(isExpandedMobile ? null : place.id)}
                  data-cursor="pointer"
                  className="group py-5 transition-colors hover:text-ceylon"
                >
                  <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-center">
                    <div className="flex items-start gap-3">
                      <MapPin className="mt-1 h-4 w-4 shrink-0 text-gold-dark" />
                      <div>
                        <h3 className="font-serif text-xl font-medium text-ceylon transition-colors group-hover:text-cinnamon sm:text-2xl">
                          {place.name}
                        </h3>
                        <p className="mt-0.5 text-xs text-charcoal-muted sm:text-sm">
                          {place.note}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3 pl-7 text-xs font-semibold text-ceylon sm:pl-0 sm:text-right shrink-0">
                      <span className="rounded-full bg-mist px-3 py-1">{place.distance}</span>
                      <span className="flex items-center gap-1 text-gold-dark">
                        <Compass className="h-3.5 w-3.5" />
                        {place.travelTime}
                      </span>
                    </div>
                  </div>

                  {/* Mobile tap-to-reveal thumbnail */}
                  {!isDesktop && isExpandedMobile && (
                    <div className="mt-4 overflow-hidden rounded-card">
                      <ImageWithFallback
                        src={place.image}
                        alt={place.name}
                        label={place.name}
                        tone="emerald"
                        className="aspect-[16/9] w-full"
                        sizes="90vw"
                      />
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Desktop cursor-following preview image */}
      {isDesktop && !reducedMotion && hoveredAttraction && (
        <div
          aria-hidden="true"
          className="pointer-events-none fixed left-0 top-0 z-[65] w-64 overflow-hidden rounded-card border border-gold/45 shadow-elevated transition-opacity duration-200"
          style={{
            transform: `translate3d(${pointerPos.x + 22}px, ${pointerPos.y - 90}px, 0)`,
          }}
        >
          <ImageWithFallback
            src={hoveredAttraction.image}
            alt={hoveredAttraction.name}
            label={hoveredAttraction.name}
            tone="golden"
            className="aspect-[16/10] w-full"
            sizes="256px"
          />
        </div>
      )}
    </section>
  );
}
