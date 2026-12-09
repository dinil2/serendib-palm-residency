import { useMemo, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import { hotelConfig } from '@/config/hotel.config';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { Icon } from '@/components/ui/Icon';
import type { AmenityGroup } from '@/types/hotel.types';
import { THEME } from '@/config/theme';

type TabKey = 'all' | AmenityGroup;

export function Amenities() {
  const { t } = useTranslation();
  const [activeTab, setActiveTab] = useState<TabKey>('all');

  const items = useMemo(() => {
    if (activeTab === 'all') return hotelConfig.amenities;
    return hotelConfig.amenities.filter((item) => item.group === activeTab);
  }, [activeTab]);

  const tabs: { id: TabKey; label: string }[] = [
    { id: 'all', label: t('amenities.tabs.all') },
    { id: 'essentials', label: t('amenities.tabs.essentials') },
    { id: 'comfort', label: t('amenities.tabs.comfort') },
    { id: 'services', label: t('amenities.tabs.services') },
  ];

  // Marquee items duplicated for seamless loop
  const marqueeList = [...hotelConfig.amenities.slice(0, 10), ...hotelConfig.amenities.slice(0, 10)];

  return (
    <section id="amenities" className="relative bg-sand py-16 lg:py-24 overflow-hidden">
      {/* Subtle gold-accented marquee strip */}
      <div
        aria-hidden="true"
        className="mb-14 border-y border-ceylon/10 bg-ceylon py-3.5 text-sand overflow-hidden"
      >
        <div className="flex w-max animate-marquee items-center gap-8">
          {marqueeList.map((amenity, idx) => (
            <div key={`${amenity.id}-${idx}`} className="flex items-center gap-3 text-xs uppercase tracking-[0.2em] text-sand/90">
              <Icon name={amenity.icon} className="h-3.5 w-3.5 text-gold-light" />
              <span>{amenity.name}</span>
              <span className="text-gold/50">✦</span>
            </div>
          ))}
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <SectionHeading
            eyebrow={t('amenities.eyebrow')}
            heading={t('amenities.heading')}
          />

          <div
            className="flex flex-wrap gap-2"
            role="tablist"
            aria-label="Filter amenities by category"
          >
            {tabs.map((tab) => {
              const active = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveTab(tab.id)}
                  data-cursor="pointer"
                  className={`rounded-full px-4 py-2 text-xs font-semibold tracking-wide transition-all duration-300 ${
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

        {/* Animated grid with hover lift and subtle gold glow */}
        <motion.div
          layout
          className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4"
        >
          {items.map((item) => (
            <motion.div
              key={item.id}
              layout
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.5, ease: THEME.motion.framerEase }}
              className="group rounded-card border border-ceylon/10 bg-sand-warm/75 p-5 transition-all duration-300 ease-luxury hover:-translate-y-1 hover:border-gold/60 hover:shadow-gold"
            >
              <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-ceylon/10 text-ceylon transition-colors duration-300 group-hover:bg-ceylon group-hover:text-gold-light">
                <Icon name={item.icon} className="h-5 w-5" />
              </div>
              <h3 className="mt-4 font-serif text-xl font-medium text-ceylon">{item.name}</h3>
              <p className="mt-1.5 text-xs leading-relaxed text-charcoal-muted sm:text-sm">
                {item.description}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
