import { useTranslation } from 'react-i18next';
import { CalendarCheck, MessageCircle, Phone } from 'lucide-react';
import { hotelConfig } from '@/config/hotel.config';
import { buildWhatsAppUrl } from '@/lib/whatsapp';
import { scrollToTarget } from '@/hooks/useLenis';

/**
 * Thumb-friendly sticky bottom action bar visible on mobile devices only.
 */
export function MobileActionBar() {
  const { t } = useTranslation();

  return (
    <div className="fixed inset-x-0 bottom-0 z-[72] border-t border-gold/25 bg-ceylon-deep/95 px-3 py-2.5 backdrop-blur-xl md:hidden">
      <div className="mx-auto grid max-w-md grid-cols-3 gap-2">
        <a
          href={hotelConfig.contact.phoneHref}
          className="flex items-center justify-center gap-1.5 rounded-full border border-sand/20 bg-ceylon py-2.5 text-xs font-medium text-sand active:scale-95"
        >
          <Phone className="h-3.5 w-3.5 text-gold-light" />
          <span>{t('nav.callUs')}</span>
        </a>
        <a
          href={buildWhatsAppUrl()}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-center gap-1.5 rounded-full border border-sand/20 bg-ceylon py-2.5 text-xs font-medium text-sand active:scale-95"
        >
          <MessageCircle className="h-3.5 w-3.5 text-gold-light" />
          <span>{t('nav.whatsapp')}</span>
        </a>
        <button
          type="button"
          onClick={() => scrollToTarget('#hero', 0)}
          className="flex items-center justify-center gap-1.5 rounded-full bg-gold py-2.5 text-xs font-semibold text-ceylon-deep shadow-gold active:scale-95"
        >
          <CalendarCheck className="h-3.5 w-3.5" />
          <span>{t('nav.bookNow')}</span>
        </button>
      </div>
    </div>
  );
}
