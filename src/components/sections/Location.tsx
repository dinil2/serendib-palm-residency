import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { MapPin, Navigation, Sparkles } from 'lucide-react';
import { hotelConfig } from '@/config/hotel.config';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { Button } from '@/components/ui/Button';

export function Location() {
  const { t } = useTranslation();
  const { contact } = hotelConfig;
  const [mapInteractive, setMapInteractive] = useState(false);

  return (
    <section id="location" className="bg-mist/45 py-16 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12">
          {/* Address & Tuk-Tuk landmark card */}
          <div className="flex flex-col justify-between rounded-panel border border-ceylon/15 bg-sand p-6 shadow-soft sm:p-8 lg:col-span-5">
            <div>
              <SectionHeading eyebrow={t('location.eyebrow')} heading={t('location.heading')} />

              <div className="mt-6 flex items-start gap-3">
                <MapPin className="mt-1 h-5 w-5 shrink-0 text-gold-dark" />
                <address className="not-italic text-sm leading-relaxed text-charcoal">
                  {contact.addressLines.map((line) => (
                    <span key={line} className="block">
                      {line}
                    </span>
                  ))}
                </address>
              </div>

              <div className="mt-6 rounded-card border border-gold/35 bg-mist/70 p-4">
                <p className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.16em] text-ceylon">
                  <Sparkles className="h-3.5 w-3.5 text-gold-dark" />
                  <span>{t('location.tukTukTitle')}</span>
                </p>
                <p className="mt-2 text-xs leading-relaxed text-charcoal-muted sm:text-sm">
                  {contact.tukTukLandmark}
                </p>
              </div>
            </div>

            <div className="mt-8">
              <Button
                href={contact.googleMapsDirectionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                variant="ceylon"
                className="w-full"
              >
                <Navigation className="h-4 w-4 text-gold-light" />
                <span>{t('location.getDirections')}</span>
              </Button>
            </div>
          </div>

          {/* Lazy-loaded Google Maps iframe — click to interact so wheel scrolling never gets trapped */}
          <div
            onMouseLeave={() => setMapInteractive(false)}
            className="relative overflow-hidden rounded-panel border border-gold/30 bg-ceylon-deep shadow-elevated lg:col-span-7"
          >
            <iframe
              title={`Map to ${hotelConfig.identity.name}`}
              src={contact.mapEmbedUrl}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className={`h-[340px] w-full border-0 sm:h-[420px] lg:h-full lg:min-h-[430px] ${
                mapInteractive ? 'pointer-events-auto' : 'pointer-events-none'
              }`}
            />
            {!mapInteractive && (
              <button
                type="button"
                onClick={() => setMapInteractive(true)}
                data-cursor="pointer"
                className="absolute inset-0 flex items-end justify-end bg-transparent p-4 text-left"
                aria-label="Enable interactive map pan and zoom"
              >
                <span className="rounded-full border border-gold/40 bg-ceylon-deep/90 px-3.5 py-1.5 text-xs font-medium text-sand shadow-soft backdrop-blur-md">
                  Click map to zoom &amp; pan
                </span>
              </button>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
