import { useEffect, useRef, useState, type FormEvent } from 'react';
import { useTranslation } from 'react-i18next';
import { Calendar, MessageCircle, Users } from 'lucide-react';
import { hotelConfig } from '@/config/hotel.config';
import { addDaysIsoDate, diffNights, getTodayIsoDate } from '@/lib/format';
import { buildWhatsAppUrl } from '@/lib/whatsapp';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { useMediaQuery } from '@/hooks/useMediaQuery';
import { scrollToTarget } from '@/hooks/useLenis';

/**
 * Dimensional 3D Hero built with scroll-craft layering:
 *   Plane 1 (Far): Misty Kandy hill-country background plate
 *   Plane 2 (Atmosphere): Warm golden valley mist veil
 *   Plane 3 (Mid / Behind Subject): Modern geometric headline that recedes behind the roofline
 *   Plane 4 (Foreground Alpha Cutout): Unstacked 3-storey hotel & palms with true alpha transparency
 *
 * Uses a single rAF scroll progress value (0..1) + subtle desktop pointer depth,
 * and stays compact (140svh) so scrolling feels effortless and never stuck.
 */
export function Hero() {
  const { t } = useTranslation();
  const reducedMotion = useReducedMotion();
  const isDesktop = useMediaQuery('(pointer: fine) and (min-width: 1024px)');

  const containerRef = useRef<HTMLElement | null>(null);
  const bgRef = useRef<HTMLDivElement | null>(null);
  const mistRef = useRef<HTMLDivElement | null>(null);
  const titleRef = useRef<HTMLDivElement | null>(null);
  const fgRef = useRef<HTMLDivElement | null>(null);

  const today = getTodayIsoDate();
  const [checkIn, setCheckIn] = useState<string>(addDaysIsoDate(today, 2));
  const [checkOut, setCheckOut] = useState<string>(addDaysIsoDate(today, 4));
  const [guests, setGuests] = useState<number>(2);
  const [dateError, setDateError] = useState<string | null>(null);

  useEffect(() => {
    if (reducedMotion) return;

    let rafId = 0;
    let pointerX = 0;
    let pointerY = 0;
    let smoothX = 0;
    let smoothY = 0;

    const updatePlanes = () => {
      const el = containerRef.current;
      if (!el) return;

      const rect = el.getBoundingClientRect();
      const totalScroll = Math.max(1, el.offsetHeight - window.innerHeight);
      const progress = Math.min(1, Math.max(0, -rect.top / totalScroll));

      // Smooth pointer damping on desktop
      smoothX += (pointerX - smoothX) * 0.08;
      smoothY += (pointerY - smoothY) * 0.08;

      const px = isDesktop ? smoothX : 0;
      const py = isDesktop ? smoothY : 0;

      // Plane 1: Far misty Kandy mountains (slowest scale & drift)
      if (bgRef.current) {
        const bgScale = 1.03 + progress * 0.07;
        const bgY = progress * -24 + py * -6;
        bgRef.current.style.transform = `translate3d(${px * -8}px, ${bgY}px, 0) scale(${bgScale})`;
      }

      // Plane 2: Subtle warm hill-country mist band
      if (mistRef.current) {
        mistRef.current.style.transform = `translate3d(${px * -4 + progress * 24}px, ${progress * -14}px, 0)`;
        mistRef.current.style.opacity = `${0.55 - progress * 0.25}`;
      }

      // Plane 3: Headline sits BETWEEN mountains and foreground hotel roof
      if (titleRef.current) {
        const titleY = progress * (isDesktop ? 135 : 64) + py * 4;
        const titleScale = 1 - progress * 0.06;
        const titleOpacity = Math.max(0, 1 - progress * 1.15);
        titleRef.current.style.transform = `translate3d(${px * 6}px, ${titleY}px, 0) scale(${titleScale})`;
        titleRef.current.style.opacity = `${titleOpacity}`;
      }

      // Plane 4: Foreground alpha cutout hotel + palms (moves faster, occludes receding headline)
      if (fgRef.current) {
        const fgScale = 1.0 + progress * 0.065;
        const fgY = progress * -18 + py * 8;
        fgRef.current.style.transform = `translate3d(${px * 12}px, ${fgY}px, 0) scale(${fgScale})`;
      }
    };

    const schedule = () => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(updatePlanes);
    };

    const onPointerMove = (e: MouseEvent) => {
      if (!isDesktop) return;
      pointerX = (e.clientX / window.innerWidth) * 2 - 1;
      pointerY = (e.clientY / window.innerHeight) * 2 - 1;
      schedule();
    };

    updatePlanes();
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule, { passive: true });
    if (isDesktop) {
      window.addEventListener('mousemove', onPointerMove, { passive: true });
    }

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
      window.removeEventListener('mousemove', onPointerMove);
    };
  }, [reducedMotion, isDesktop]);

  const handleCheckAvailability = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (diffNights(checkIn, checkOut) < 1) {
      setDateError(t('booking.errorDates'));
      return;
    }
    setDateError(null);
    window.open(
      buildWhatsAppUrl({ checkIn, checkOut, guests }),
      '_blank',
      'noopener,noreferrer'
    );
  };

  return (
    <section
      id="hero"
      ref={containerRef}
      aria-label={hotelConfig.identity.name}
      className={reducedMotion ? 'relative h-[100svh] bg-ceylon-deep' : 'relative h-[138svh] bg-ceylon-deep'}
    >
      <div className="sticky top-0 h-[100svh] w-full overflow-hidden">
        {/* PLANE 1: Clean Misty Kandy Mountains Background Plate */}
        <div
          ref={bgRef}
          className="absolute inset-0 z-[1] will-change-transform"
          style={{ transform: 'scale(1.03)' }}
        >
          <img
            src="/images/hero/hero-bg-plate.webp"
            alt="Misty Kandy hills at golden hour"
            fetchPriority="high"
            decoding="sync"
            className="h-full w-full object-cover object-center"
          />
          {/* Subtle top scrim only where nav & sky meet */}
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-b from-ceylon-deep/55 via-transparent to-ceylon-deep/30"
          />
        </div>

        {/* PLANE 2: Subtle Golden Atmospheric Mist Veil */}
        <div
          ref={mistRef}
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-[24%] z-[2] h-[36%] bg-gradient-to-b from-transparent via-sand/20 to-transparent blur-2xl will-change-transform"
        />

        {/* PLANE 3: Modern Display Typography Positioned BETWEEN Mountains & Hotel Cutout */}
        <div
          ref={titleRef}
          className="pointer-events-none absolute inset-x-0 top-[14%] z-[3] flex flex-col items-center px-4 text-center sm:top-[13%] lg:top-[12%] will-change-transform"
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-sand/30 bg-ceylon-deep/45 px-3.5 py-1 text-[11px] font-medium tracking-[0.16em] uppercase text-sand/95 backdrop-blur-md">
            {hotelConfig.identity.city}, {hotelConfig.identity.country}
          </span>
          <h1 className="mt-3 font-display text-display-hero font-extrabold text-sand drop-shadow-[0_12px_36px_rgba(10,43,44,0.42)]">
            {hotelConfig.identity.shortName}
          </h1>
          <p className="mt-2 max-w-md text-sm font-medium text-sand/95 drop-shadow-[0_4px_16px_rgba(10,43,44,0.55)] sm:text-base">
            {hotelConfig.identity.tagline}
          </p>
        </div>

        {/* PLANE 4: Unstacked Foreground Alpha Cutout (3-storey Boutique Hotel + Tropical Palms) */}
        <div
          ref={fgRef}
          className="pointer-events-none absolute inset-x-0 bottom-0 z-[4] h-[74%] sm:h-[82%] lg:h-[92%] origin-bottom will-change-transform"
        >
          <img
            src="/images/hero/hero-fg-cutout.webp"
            alt={hotelConfig.identity.name}
            fetchPriority="high"
            decoding="sync"
            className="h-full w-full object-cover object-bottom"
          />
          {/* Localized bottom scrim for crisp booking bar legibility */}
          <div
            aria-hidden="true"
            className="absolute inset-x-0 bottom-0 h-44 bg-gradient-to-t from-ceylon-deep/90 via-ceylon-deep/45 to-transparent"
          />
        </div>

        {/* Floating Bottom Booking Bar (Clean, Modern, Direct WhatsApp Conversion) */}
        <div className="absolute inset-x-0 bottom-20 z-[10] mx-auto max-w-5xl px-4 sm:bottom-8 sm:px-6">
          <form
            onSubmit={handleCheckAvailability}
            noValidate
            className="rounded-2xl border border-sand/20 bg-ceylon-deep/85 p-3 shadow-elevated backdrop-blur-xl sm:p-4"
          >
            <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-12 sm:items-center">
              <label className="col-span-1 flex flex-col rounded-xl bg-sand/10 px-3 py-2 sm:col-span-3">
                <span className="flex items-center gap-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-gold-light">
                  <Calendar className="h-3 w-3" />
                  {t('booking.checkIn')}
                </span>
                <input
                  type="date"
                  min={today}
                  value={checkIn}
                  onChange={(e) => {
                    const nextIn = e.target.value;
                    setCheckIn(nextIn);
                    if (diffNights(nextIn, checkOut) < 1) {
                      setCheckOut(addDaysIsoDate(nextIn, 1));
                    }
                    setDateError(null);
                  }}
                  className="mt-0.5 bg-transparent text-xs font-medium text-sand focus:outline-none sm:text-sm [color-scheme:dark]"
                />
              </label>

              <label className="col-span-1 flex flex-col rounded-xl bg-sand/10 px-3 py-2 sm:col-span-3">
                <span className="flex items-center gap-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-gold-light">
                  <Calendar className="h-3 w-3" />
                  {t('booking.checkOut')}
                </span>
                <input
                  type="date"
                  min={addDaysIsoDate(checkIn, 1)}
                  value={checkOut}
                  onChange={(e) => {
                    setCheckOut(e.target.value);
                    setDateError(null);
                  }}
                  className="mt-0.5 bg-transparent text-xs font-medium text-sand focus:outline-none sm:text-sm [color-scheme:dark]"
                />
              </label>

              <label className="col-span-2 flex flex-col rounded-xl bg-sand/10 px-3 py-2 sm:col-span-2">
                <span className="flex items-center gap-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-gold-light">
                  <Users className="h-3 w-3" />
                  {t('booking.guests')}
                </span>
                <select
                  value={guests}
                  onChange={(e) => setGuests(Number(e.target.value))}
                  className="mt-0.5 bg-transparent text-xs font-medium text-sand focus:outline-none sm:text-sm [&>option]:bg-ceylon-deep"
                >
                  {[1, 2, 3, 4, 5, 6].map((n) => (
                    <option key={n} value={n}>
                      {n} {n === 1 ? t('booking.guestSingular') : t('booking.guestPlural')}
                    </option>
                  ))}
                </select>
              </label>

              <div className="col-span-2 flex gap-2 sm:col-span-4">
                <button
                  type="submit"
                  className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-gold px-4 py-3 text-xs font-bold tracking-wide text-ceylon-deep transition-colors hover:bg-gold-light sm:text-sm"
                >
                  <MessageCircle className="h-4 w-4" />
                  <span>{t('booking.checkAvailability')}</span>
                </button>
                <button
                  type="button"
                  onClick={() => scrollToTarget('#rooms')}
                  className="hidden rounded-xl border border-sand/25 px-3.5 py-3 text-xs font-semibold text-sand transition-colors hover:bg-sand/10 lg:inline-flex lg:items-center"
                >
                  {t('nav.rooms')}
                </button>
              </div>
            </div>
            {dateError && (
              <p role="alert" className="mt-2 text-xs font-medium text-gold-light">
                {dateError}
              </p>
            )}
          </form>
        </div>
      </div>
    </section>
  );
}
