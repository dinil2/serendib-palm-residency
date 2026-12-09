import gsap from 'gsap';
import { CheckCircle2, Clock, Coffee, MapPin, Wifi } from 'lucide-react';
import { hotelConfig } from '@/config/hotel.config';
import { useGsapContext } from '@/hooks/useGsapContext';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { ImageWithFallback } from '@/components/ui/ImageWithFallback';
import { THEME } from '@/config/theme';

const HIGHLIGHTS = [
  { icon: MapPin, label: '7 min to Temple of the Tooth' },
  { icon: Coffee, label: 'Free Sri Lankan breakfast daily' },
  { icon: Wifi, label: 'High-speed fibre Wi-Fi' },
  { icon: Clock, label: '24-hour front desk & free parking' },
];

/**
 * Beat 2: Quiet Arrival (clip-path reveal + clean asymmetric modern layout).
 * Deliberately calm before the Rooms Peak.
 */
export function About() {
  const reducedMotion = useReducedMotion();

  const scopeRef = useGsapContext(() => {
    if (reducedMotion) return;
    gsap.fromTo(
      '.calm-reveal-photo',
      { clipPath: 'inset(12% 0% 12% 0% round 1.5rem)', scale: 1.06 },
      {
        clipPath: 'inset(0% 0% 0% 0% round 1.5rem)',
        scale: 1,
        duration: 1.1,
        ease: THEME.motion.easeLuxury,
        scrollTrigger: {
          trigger: '.calm-reveal-photo',
          start: 'top 82%',
          once: true,
        },
      }
    );
  }, [reducedMotion]);

  return (
    <section id="about" ref={scopeRef} className="bg-sand py-20 lg:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14">
          {/* Left: Clean modern statement */}
          <div className="lg:col-span-6">
            <h2 className="font-display text-display-section font-bold text-ceylon">
              Hill-country calm, minutes from Kandy Lake.
            </h2>
            <p className="mt-5 text-base leading-relaxed text-charcoal-muted sm:text-lg">
              Set on quiet Rajapihilla Ridge above the city rush, {hotelConfig.identity.name} pairs
              clean modern rooms, warm Sri Lankan hospitality, and direct hill views at honest
              direct rates.
            </p>

            <div className="mt-7 grid grid-cols-1 gap-3 sm:grid-cols-2">
              {HIGHLIGHTS.map((item) => {
                const IconComp = item.icon;
                return (
                  <div
                    key={item.label}
                    className="flex items-center gap-3 rounded-2xl border border-ceylon/10 bg-sand-warm px-4 py-3"
                  >
                    <IconComp className="h-4 w-4 shrink-0 text-gold-dark" />
                    <span className="text-xs font-medium text-ceylon sm:text-sm">{item.label}</span>
                  </div>
                );
              })}
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-4 text-xs font-medium text-charcoal-muted">
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="h-4 w-4 text-ceylon" />
                Check-in 2:00 PM
              </span>
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="h-4 w-4 text-ceylon" />
                Check-out 11:00 AM
              </span>
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="h-4 w-4 text-ceylon" />
                Free Cancellation (48h)
              </span>
            </div>
          </div>

          {/* Right: Clean clip-path revealed verandah & lobby visual */}
          <div className="lg:col-span-6">
            <div className="calm-reveal-photo overflow-hidden rounded-panel shadow-elevated">
              <ImageWithFallback
                src="/images/hero/hero-2.webp"
                alt="Sunlit modern lobby and Ceylon tea welcome lounge"
                tone="emerald"
                className="aspect-[16/11] w-full"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
