import { useTranslation } from 'react-i18next';
import { Check, MessageCircle, Sparkles } from 'lucide-react';
import { hotelConfig } from '@/config/hotel.config';
import { formatLkr } from '@/lib/format';
import { buildOfferWhatsAppUrl, buildWhatsAppUrl } from '@/lib/whatsapp';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { MagneticButton } from '@/components/ui/MagneticButton';

export function Offers() {
  const { t } = useTranslation();
  const { offers } = hotelConfig;

  return (
    <section id="offers" className="bg-sand py-16 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
          <SectionHeading eyebrow={t('offers.eyebrow')} heading={t('offers.heading')} />
          <Badge tone="gold" className="self-start lg:self-end">
            <Sparkles className="h-3.5 w-3.5" />
            <span>{offers.seasonalNote}</span>
          </Badge>
        </div>

        {/* Book direct & save 10% banner */}
        <div className="mt-8 flex flex-col items-start justify-between gap-6 rounded-panel border border-gold/40 bg-ceylon p-6 text-sand shadow-elevated sm:p-8 lg:flex-row lg:items-center">
          <div className="max-w-2xl">
            <span className="inline-block rounded-full bg-gold/20 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.2em] text-gold-light">
              Direct Booking Benefit
            </span>
            <h3 className="mt-3 font-serif text-3xl font-medium text-sand sm:text-4xl">
              {offers.directBannerTitle}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-sand/82">
              {offers.directBannerSubtitle}
            </p>
          </div>
          <MagneticButton>
            <Button
              href={buildWhatsAppUrl({
                customMessage: `Ayubowan ${hotelConfig.identity.name}! I would like to claim the 10% Direct Booking Discount.`,
              })}
              target="_blank"
              rel="noopener noreferrer"
              variant="gold"
              size="lg"
            >
              <MessageCircle className="h-4 w-4" />
              <span>{t('offers.directCta')}</span>
            </Button>
          </MagneticButton>
        </div>

        {/* 3 Offer cards */}
        <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-3">
          {offers.packages.map((pkg) => (
            <article
              key={pkg.id}
              className="flex flex-col rounded-panel border border-ceylon/12 bg-sand-warm/80 p-6 shadow-soft transition-all duration-300 hover:-translate-y-1 hover:border-gold/55 hover:shadow-elevated"
            >
              <div className="flex items-center justify-between gap-2">
                <Badge tone="cinnamon">{pkg.badge}</Badge>
                <span className="text-xs font-semibold text-gold-dark">{pkg.savingsText}</span>
              </div>

              <h3 className="mt-4 font-serif text-2xl font-medium text-ceylon">{pkg.title}</h3>
              <p className="mt-1 text-[11px] uppercase tracking-[0.16em] text-charcoal-muted">
                {pkg.validUntil}
              </p>
              <p className="mt-3 text-sm leading-relaxed text-charcoal-muted">{pkg.description}</p>

              <ul className="mt-5 flex-1 space-y-2 border-t border-ceylon/10 pt-4 text-xs sm:text-sm text-charcoal">
                {pkg.inclusions.map((inc) => (
                  <li key={inc} className="flex items-start gap-2">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-gold-dark" />
                    <span>{inc}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-6 flex items-baseline justify-between border-t border-ceylon/10 pt-4">
                <span className="text-xs uppercase tracking-[0.14em] text-charcoal-muted">
                  Package {t('rooms.from')}
                </span>
                <span className="font-serif text-2xl font-semibold text-ceylon">
                  {formatLkr(pkg.priceFromLkr)}
                </span>
              </div>

              <Button
                href={buildOfferWhatsAppUrl(pkg.title)}
                target="_blank"
                rel="noopener noreferrer"
                variant="ceylon"
                className="mt-4 w-full"
              >
                <MessageCircle className="h-4 w-4 text-gold-light" />
                <span>{pkg.ctaText}</span>
              </Button>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
