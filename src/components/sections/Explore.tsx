import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Clock, MapPin, MessageCircle, Star } from 'lucide-react';
import { hotelConfig } from '@/config/hotel.config';
import { formatLkr } from '@/lib/format';
import { buildExperienceWhatsAppUrl } from '@/lib/whatsapp';
import { ImageWithFallback } from '@/components/ui/ImageWithFallback';
import { Lightbox } from '@/components/ui/Lightbox';
import type { GalleryItem } from '@/types/hotel.types';

/**
 * Beat 5: Explore Kandy & Visual Strip + Verified Guest Voices.
 * Horizontal editorial strip with Lightbox zoom and concise nearby landmark distances.
 */
export function Explore() {
  const { t } = useTranslation();
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);

  const featuredExperiences = hotelConfig.experiences.slice(0, 3);
  const stripGallery: GalleryItem[] = hotelConfig.gallery.slice(0, 8);
  const featuredReviews = hotelConfig.testimonials.items.slice(0, 3);

  return (
    <section id="explore" className="bg-sand py-20 lg:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold-dark">
              {t('experiences.eyebrow')}
            </p>
            <h2 className="mt-2 font-display text-display-section font-bold text-ceylon">
              {t('experiences.heading')}
            </h2>
          </div>
          <p className="max-w-sm text-sm text-charcoal-muted">
            Vetted local drivers, fair LKR rates, and zero commission traps.
          </p>
        </div>

        {/* 3 Heroic Kandy Experience Cards */}
        <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-3">
          {featuredExperiences.map((exp) => (
            <article
              key={exp.id}
              className="group flex flex-col overflow-hidden rounded-panel border border-ceylon/10 bg-sand-warm shadow-soft transition-transform duration-300 hover:-translate-y-1"
            >
              <div className="overflow-hidden">
                <ImageWithFallback
                  src={exp.image}
                  alt={exp.title}
                  tone="golden"
                  className="aspect-[16/10] w-full transition-transform duration-700 ease-luxury group-hover:scale-105"
                  sizes="(max-width: 768px) 100vw, 33vw"
                />
              </div>
              <div className="flex flex-1 flex-col p-5">
                <h3 className="font-display text-lg font-bold text-ceylon">{exp.title}</h3>
                <p className="mt-2 flex-1 text-xs leading-relaxed text-charcoal-muted sm:text-sm">
                  {exp.description}
                </p>
                <div className="mt-4 flex items-center justify-between border-t border-ceylon/10 pt-3 text-xs">
                  <span className="flex items-center gap-1 text-charcoal-muted">
                    <Clock className="h-3.5 w-3.5 text-gold-dark" />
                    {exp.duration}
                  </span>
                  <span className="font-display text-sm font-bold text-ceylon">
                    {formatLkr(exp.priceFromLkr)}
                  </span>
                </div>
                <a
                  href={buildExperienceWhatsAppUrl(exp.title)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-3.5 flex items-center justify-center gap-1.5 rounded-full border border-ceylon/20 py-2 text-xs font-semibold text-ceylon transition-colors hover:bg-ceylon hover:text-sand"
                >
                  <MessageCircle className="h-3.5 w-3.5" />
                  <span>{t('experiences.enquire')}</span>
                </a>
              </div>
            </article>
          ))}
        </div>

        {/* Nearby landmarks pill strip */}
        <div className="mt-8 flex flex-wrap gap-2.5">
          {hotelConfig.nearbyAttractions.map((place) => (
            <span
              key={place.id}
              className="inline-flex items-center gap-2 rounded-full border border-ceylon/12 bg-mist/60 px-3.5 py-2 text-xs font-medium text-ceylon"
            >
              <MapPin className="h-3.5 w-3.5 text-gold-dark" />
              <span>{place.name}</span>
              <span className="font-bold text-gold-dark">{place.travelTime}</span>
            </span>
          ))}
        </div>

        {/* Clean horizontal photo strip (click any photo for Lightbox) */}
        <div className="mt-14">
          <div className="no-scrollbar flex snap-x snap-mandatory gap-4 overflow-x-auto pb-2">
            {stripGallery.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setLightboxIdx(idx)}
                className="group relative w-[74vw] max-w-[300px] shrink-0 snap-start overflow-hidden rounded-2xl text-left shadow-soft sm:w-[270px]"
              >
                <ImageWithFallback
                  src={item.src}
                  alt={item.alt}
                  tone="emerald"
                  className="aspect-[4/3] w-full transition-transform duration-500 group-hover:scale-105"
                  sizes="300px"
                />
              </button>
            ))}
          </div>
        </div>

        {/* 3 Concise Verified Reviews */}
        <div className="mt-14 grid grid-cols-1 gap-5 md:grid-cols-3">
          {featuredReviews.map((rev) => (
            <div
              key={rev.id}
              className="rounded-2xl border border-ceylon/10 bg-sand-warm p-5"
            >
              <div className="flex items-center justify-between text-xs">
                <div className="flex gap-0.5 text-gold">
                  {Array.from({ length: rev.rating }).map((_, i) => (
                    <Star key={i} className="h-3.5 w-3.5 fill-gold" />
                  ))}
                </div>
                <span className="font-medium text-charcoal-muted">{rev.source}</span>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-ceylon">“{rev.quote}”</p>
              <p className="mt-4 text-xs font-semibold text-charcoal-muted">
                {rev.flag} {rev.guestName} · {rev.country}
              </p>
            </div>
          ))}
        </div>
      </div>

      <Lightbox
        items={stripGallery}
        activeIndex={lightboxIdx}
        onClose={() => setLightboxIdx(null)}
        onChangeIndex={(next) => setLightboxIdx(next)}
      />
    </section>
  );
}
