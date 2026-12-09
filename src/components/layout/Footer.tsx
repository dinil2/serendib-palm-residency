import { useTranslation } from 'react-i18next';
import { hotelConfig } from '@/config/hotel.config';
import { scrollToTarget } from '@/hooks/useLenis';

export function Footer() {
  const { t, i18n } = useTranslation();
  const { identity, contact, footer } = hotelConfig;

  return (
    <footer className="border-t border-sand/10 bg-ceylon-deep pb-24 pt-10 text-sand md:pb-10">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 px-4 text-xs text-sand/70 sm:flex-row sm:px-6 md:pr-44">
        <div>
          <p className="font-display text-base font-bold text-sand">{identity.name}</p>
          <p className="mt-1">{contact.fullAddress}</p>
        </div>

        <div className="flex flex-wrap items-center gap-4">
          <button
            type="button"
            onClick={() => scrollToTarget('#rooms')}
            className="hover:text-gold-light"
          >
            {t('nav.rooms')}
          </button>
          <button
            type="button"
            onClick={() => scrollToTarget('#dining')}
            className="hover:text-gold-light"
          >
            {t('nav.dining')}
          </button>
          <button
            type="button"
            onClick={() => scrollToTarget('#essentials')}
            className="hover:text-gold-light"
          >
            {t('nav.guestInfo')}
          </button>
          <button
            type="button"
            onClick={() => void i18n.changeLanguage(i18n.language === 'si' ? 'en' : 'si')}
            className="rounded-full border border-sand/20 px-3 py-1 font-semibold text-sand hover:border-gold"
          >
            {i18n.language === 'si' ? 'English' : 'සිංහල'}
          </button>
        </div>

        <p>
          © {new Date().getFullYear()} {footer.copyrightOwner}
        </p>
      </div>
    </footer>
  );
}
