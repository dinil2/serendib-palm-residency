import { useEffect, useRef, useState, type TouchEvent } from 'react';
import { useTranslation } from 'react-i18next';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, ShieldCheck, Star } from 'lucide-react';
import { hotelConfig } from '@/config/hotel.config';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { THEME } from '@/config/theme';

export function Testimonials() {
  const { t } = useTranslation();
  const { testimonials, trustBadges } = hotelConfig;
  const items = testimonials.items;
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const touchStartX = useRef<number | null>(null);

  useEffect(() => {
    if (paused || items.length <= 1) return;
    const timer = window.setInterval(() => {
      setIndex((prev) => (prev + 1) % items.length);
    }, 6200);
    return () => window.clearInterval(timer);
  }, [paused, items.length]);

  const current = items[index] ?? items[0];

  const handleTouchStart = (e: TouchEvent<HTMLDivElement>) => {
    setPaused(true);
    touchStartX.current = e.touches[0]?.clientX ?? null;
  };

  const handleTouchEnd = (e: TouchEvent<HTMLDivElement>) => {
    setPaused(false);
    if (touchStartX.current === null) return;
    const endX = e.changedTouches[0]?.clientX ?? touchStartX.current;
    const delta = endX - touchStartX.current;
    if (Math.abs(delta) > 40) {
      setIndex((prev) =>
        delta < 0 ? (prev + 1) % items.length : (prev - 1 + items.length) % items.length
      );
    }
    touchStartX.current = null;
  };

  return (
    <section id="testimonials" className="bg-mist/50 py-16 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <SectionHeading
            eyebrow={t('testimonials.eyebrow')}
            heading={t('testimonials.heading')}
          />

          {/* Overall rating pill */}
          <div className="inline-flex items-center gap-4 self-start rounded-card border border-gold/35 bg-sand px-5 py-3 shadow-soft lg:self-end">
            <span className="font-serif text-4xl font-semibold text-ceylon">
              {testimonials.overallRating.toFixed(1)}
            </span>
            <div>
              <div className="flex items-center gap-0.5 text-gold">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="h-4 w-4 fill-gold" />
                ))}
              </div>
              <p className="mt-0.5 text-xs text-charcoal-muted">
                {t('testimonials.basedOn', { count: testimonials.totalReviews })}
              </p>
            </div>
          </div>
        </div>

        {/* Auto-rotating swipeable review stage */}
        {current && (
          <div
            onMouseEnter={() => setPaused(true)}
            onMouseLeave={() => setPaused(false)}
            onTouchStart={handleTouchStart}
            onTouchEnd={handleTouchEnd}
            className="mt-10 rounded-panel border border-ceylon/12 bg-sand p-6 shadow-elevated sm:p-10 lg:p-12"
          >
            <div className="min-h-[210px] sm:min-h-[180px]">
              <AnimatePresence mode="wait">
                <motion.div
                  key={current.id}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  transition={{ duration: 0.45, ease: THEME.motion.framerEase }}
                >
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div className="flex items-center gap-1 text-gold">
                      {Array.from({ length: current.rating }).map((_, i) => (
                        <Star key={i} className="h-4 w-4 fill-gold" />
                      ))}
                    </div>
                    <span className="rounded-full border border-ceylon/15 bg-mist/65 px-3 py-1 text-xs font-semibold text-ceylon">
                      Verified on {current.source}
                    </span>
                  </div>

                  <blockquote className="mt-5 font-serif text-2xl leading-relaxed text-ceylon sm:text-3xl">
                    “{current.quote}”
                  </blockquote>

                  <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-ceylon/10 pt-5">
                    <div>
                      <p className="font-semibold text-sm text-ceylon">
                        <span className="mr-1.5" aria-hidden="true">
                          {current.flag}
                        </span>
                        {current.guestName} ·{' '}
                        <span className="font-normal text-charcoal-muted">{current.country}</span>
                      </p>
                      <p className="mt-0.5 text-xs text-charcoal-muted">
                        {current.stayType} · {current.date}
                      </p>
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Controls */}
            <div className="mt-6 flex items-center justify-between">
              <div className="flex items-center gap-2">
                {items.map((item, idx) => (
                  <button
                    key={item.id}
                    type="button"
                    aria-label={`Read review by ${item.guestName}`}
                    onClick={() => setIndex(idx)}
                    data-cursor="pointer"
                    className={`h-2 rounded-full transition-all duration-300 ${
                      idx === index ? 'w-8 bg-ceylon' : 'w-2 bg-ceylon/25 hover:bg-gold'
                    }`}
                  />
                ))}
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setIndex((prev) => (prev - 1 + items.length) % items.length)}
                  aria-label="Previous review"
                  data-cursor="pointer"
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-ceylon/20 text-ceylon transition-colors hover:bg-ceylon hover:text-sand"
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => setIndex((prev) => (prev + 1) % items.length)}
                  aria-label="Next review"
                  data-cursor="pointer"
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-ceylon/20 text-ceylon transition-colors hover:bg-ceylon hover:text-sand"
                >
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Trust strip */}
        <div className="mt-10 grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-4">
          {trustBadges.map((badge) => (
            <div
              key={badge.id}
              className="flex items-start gap-3 rounded-card border border-ceylon/12 bg-sand/85 p-4"
            >
              <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-gold-dark" />
              <div>
                <p className="font-serif text-lg font-semibold text-ceylon">{badge.title}</p>
                <p className="text-xs text-charcoal-muted">{badge.subtitle}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
