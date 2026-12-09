import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { AnimatePresence, motion } from 'framer-motion';
import gsap from 'gsap';
import { ChevronDown, Clock } from 'lucide-react';
import { hotelConfig } from '@/config/hotel.config';
import { formatLkr } from '@/lib/format';
import { useGsapContext } from '@/hooks/useGsapContext';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { ImageWithFallback } from '@/components/ui/ImageWithFallback';
import { THEME } from '@/config/theme';

/**
 * Beat 4: Taste of Ceylon (Dark Deep Ceylon chapter with opposing vertical parallax).
 */
export function Dining() {
  const { t } = useTranslation();
  const reducedMotion = useReducedMotion();
  const [menuOpen, setMenuOpen] = useState(false);
  const { dining } = hotelConfig;

  const scopeRef = useGsapContext(() => {
    if (reducedMotion) return;
    gsap.fromTo(
      '.dining-par-up',
      { y: 24 },
      {
        y: -24,
        ease: 'none',
        scrollTrigger: {
          trigger: '.dining-stage',
          start: 'top bottom',
          end: 'bottom top',
          scrub: true,
        },
      }
    );
    gsap.fromTo(
      '.dining-par-down',
      { y: -20 },
      {
        y: 20,
        ease: 'none',
        scrollTrigger: {
          trigger: '.dining-stage',
          start: 'top bottom',
          end: 'bottom top',
          scrub: true,
        },
      }
    );
  }, [reducedMotion]);

  return (
    <section
      id="dining"
      ref={scopeRef}
      className="bg-ceylon py-20 text-sand lg:py-28 overflow-x-clip"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="dining-stage grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
          {/* Left: Opposing parallax photography pair */}
          <div className="grid grid-cols-12 gap-4 lg:col-span-6">
            <div className="dining-par-up col-span-7 overflow-hidden rounded-panel shadow-elevated">
              <ImageWithFallback
                src={dining.heroImage}
                alt="Open-air hill-country dining verandah"
                tone="terracotta"
                className="aspect-[4/5] w-full"
                sizes="(max-width: 1024px) 60vw, 30vw"
              />
            </div>
            <div className="dining-par-down col-span-5 flex flex-col justify-end gap-4">
              <div className="overflow-hidden rounded-2xl shadow-elevated">
                <ImageWithFallback
                  src="/images/dining/rice-curry.webp"
                  alt="Clay-pot Kandyan rice and curry"
                  tone="amber"
                  className="aspect-square w-full"
                  sizes="(max-width: 1024px) 40vw, 20vw"
                />
              </div>
              <div className="overflow-hidden rounded-2xl shadow-elevated">
                <ImageWithFallback
                  src="/images/dining/kottu.webp"
                  alt="Sizzling Sri Lankan kottu roti"
                  tone="golden"
                  className="aspect-[4/3] w-full"
                  sizes="(max-width: 1024px) 40vw, 20vw"
                />
              </div>
            </div>
          </div>

          {/* Right: Modern concise dining info */}
          <div className="lg:col-span-6">
            <h2 className="font-display text-display-section font-bold text-sand">
              Clay-pot curries, warm hoppers, and Hanthana tea.
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-sand/80 sm:text-base">
              {dining.description}
            </p>

            <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
              <div className="rounded-2xl border border-sand/15 bg-ceylon-deep/60 p-4">
                <p className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-gold-light">
                  <Clock className="h-3.5 w-3.5" />
                  {t('dining.breakfastLabel')}
                </p>
                <p className="mt-1 text-xs text-sand/85">{dining.breakfastHours}</p>
              </div>
              <div className="rounded-2xl border border-sand/15 bg-ceylon-deep/60 p-4">
                <p className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-gold-light">
                  <Clock className="h-3.5 w-3.5" />
                  {t('dining.restaurantLabel')}
                </p>
                <p className="mt-1 text-xs text-sand/85">{dining.restaurantHours}</p>
              </div>
            </div>

            <div className="mt-5 flex flex-wrap gap-2">
              {dining.dietaryOptions.map((opt) => (
                <span
                  key={opt}
                  className="rounded-full border border-sand/20 bg-sand/10 px-3 py-1 text-xs font-medium text-sand"
                >
                  {opt}
                </span>
              ))}
            </div>

            <button
              type="button"
              onClick={() => setMenuOpen((o) => !o)}
              aria-expanded={menuOpen}
              className="mt-7 inline-flex items-center gap-2 rounded-full bg-gold px-6 py-3 text-sm font-bold text-ceylon-deep transition-colors hover:bg-gold-light"
            >
              <span>{menuOpen ? t('dining.menuButtonClose') : t('dining.menuButtonOpen')}</span>
              <ChevronDown
                className={`h-4 w-4 transition-transform duration-300 ${menuOpen ? 'rotate-180' : ''}`}
              />
            </button>
          </div>
        </div>

        {/* Expandable LKR Sample Menu */}
        <AnimatePresence initial={false}>
          {menuOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.45, ease: THEME.motion.framerEase }}
              className="overflow-hidden"
            >
              <div className="mt-10 grid grid-cols-1 gap-8 rounded-panel bg-sand p-6 text-charcoal sm:p-8 lg:grid-cols-3">
                {dining.sampleMenu.map((cat) => (
                  <div key={cat.id}>
                    <h3 className="font-display text-lg font-bold text-ceylon">{cat.title}</h3>
                    <p className="mt-0.5 text-xs font-medium text-gold-dark">{cat.timing}</p>
                    <ul className="mt-4 space-y-3.5 border-t border-ceylon/10 pt-4">
                      {cat.items.map((item) => (
                        <li key={item.name} className="flex items-start justify-between gap-3">
                          <div>
                            <p className="text-sm font-semibold text-ceylon">{item.name}</p>
                            <p className="mt-0.5 text-xs text-charcoal-muted">{item.description}</p>
                          </div>
                          <span className="shrink-0 font-display text-sm font-bold text-ceylon">
                            {formatLkr(item.priceLkr)}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
