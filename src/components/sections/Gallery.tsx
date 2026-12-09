import { useMemo, useState } from 'react';
import { useTranslation } from 'react-i18next';
import gsap from 'gsap';
import { hotelConfig } from '@/config/hotel.config';
import { useGsapContext } from '@/hooks/useGsapContext';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { ImageWithFallback } from '@/components/ui/ImageWithFallback';
import { Lightbox } from '@/components/ui/Lightbox';
import type { GalleryCategory } from '@/types/hotel.types';
import { THEME } from '@/config/theme';

export function Gallery() {
  const { t } = useTranslation();
  const reducedMotion = useReducedMotion();
  const [category, setCategory] = useState<GalleryCategory>('all');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const filteredItems = useMemo(() => {
    if (category === 'all') return hotelConfig.gallery;
    return hotelConfig.gallery.filter((item) => item.category === category);
  }, [category]);

  const scopeRef = useGsapContext(() => {
    if (reducedMotion) return;
    gsap.fromTo(
      '.gallery-tile',
      { clipPath: 'inset(14% 0% 14% 0% round 1.25rem)', opacity: 0.4 },
      {
        clipPath: 'inset(0% 0% 0% 0% round 1.25rem)',
        opacity: 1,
        duration: 0.9,
        stagger: 0.06,
        ease: THEME.motion.easeLuxury,
        scrollTrigger: {
          trigger: '.gallery-grid',
          start: 'top 84%',
          once: true,
        },
      }
    );
  }, [reducedMotion, category]);

  const tabs: { id: GalleryCategory; label: string }[] = [
    { id: 'all', label: t('gallery.tabs.all') },
    { id: 'rooms', label: t('gallery.tabs.rooms') },
    { id: 'dining', label: t('gallery.tabs.dining') },
    { id: 'views', label: t('gallery.tabs.views') },
    { id: 'facilities', label: t('gallery.tabs.facilities') },
  ];

  const toneByCategory = {
    rooms: 'emerald',
    dining: 'terracotta',
    views: 'golden',
    facilities: 'mist',
  } as const;

  return (
    <section id="gallery" ref={scopeRef} className="bg-sand py-16 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <SectionHeading eyebrow={t('gallery.eyebrow')} heading={t('gallery.heading')} />

          <div className="flex flex-wrap gap-2" role="tablist" aria-label="Gallery categories">
            {tabs.map((tab) => {
              const active = category === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setCategory(tab.id)}
                  data-cursor="pointer"
                  className={`rounded-full px-4 py-2 text-xs font-semibold tracking-wide transition-all ${
                    active
                      ? 'bg-ceylon text-sand shadow-soft'
                      : 'border border-ceylon/18 bg-mist/60 text-ceylon hover:border-gold'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Masonry columns layout */}
        <div className="gallery-grid mt-10 columns-1 gap-4 space-y-4 sm:columns-2 lg:columns-4">
          {filteredItems.map((item, idx) => {
            const aspectClass =
              item.aspect === 'portrait'
                ? 'aspect-[3/4]'
                : item.aspect === 'square'
                  ? 'aspect-square'
                  : 'aspect-[4/3]';

            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setLightboxIndex(idx)}
                data-cursor="view"
                className="gallery-tile group relative block w-full break-inside-avoid overflow-hidden rounded-card border border-ceylon/10 text-left shadow-soft"
              >
                <ImageWithFallback
                  src={item.src}
                  alt={item.alt}
                  label={item.caption}
                  tone={toneByCategory[item.category]}
                  className={`${aspectClass} w-full transition-transform duration-700 ease-luxury group-hover:scale-105`}
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-ceylon-deep/85 via-ceylon-deep/35 to-transparent p-4 opacity-95 transition-opacity group-hover:opacity-100">
                  <p className="font-serif text-base text-sand">{item.caption}</p>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      <Lightbox
        items={filteredItems}
        activeIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onChangeIndex={(nextIdx) => setLightboxIndex(nextIdx)}
      />
    </section>
  );
}
