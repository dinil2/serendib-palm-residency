import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, MessageCircle, Phone, X } from 'lucide-react';
import { hotelConfig } from '@/config/hotel.config';
import { scrollToTarget } from '@/hooks/useLenis';
import { buildWhatsAppUrl } from '@/lib/whatsapp';
import { THEME } from '@/config/theme';

const NAV_ITEMS = [
  { key: 'rooms', href: '#rooms' },
  { key: 'dining', href: '#dining' },
  { key: 'gallery', href: '#explore' },
  { key: 'guestInfo', href: '#essentials' },
  { key: 'contact', href: '#contact' },
] as const;

export function Navbar() {
  const { t, i18n } = useTranslation();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener('keydown', onKey);
    };
  }, [mobileOpen]);

  const toggleLanguage = () => {
    void i18n.changeLanguage(i18n.language === 'si' ? 'en' : 'si');
  };

  const handleNavClick = (href: string) => {
    setMobileOpen(false);
    scrollToTarget(href);
  };

  return (
    <>
      <header className="fixed inset-x-0 top-3 z-[75] px-3 sm:top-4 sm:px-6">
        <nav
          aria-label="Primary Navigation"
          className={`mx-auto flex max-w-6xl items-center justify-between rounded-full transition-all duration-300 ${
            scrolled
              ? 'bg-ceylon-deep/95 px-4 py-2.5 shadow-elevated backdrop-blur-xl border border-gold/25'
              : 'bg-ceylon-deep/55 px-4 py-2.5 backdrop-blur-md border border-sand/20'
          }`}
        >
          <a
            href="#hero"
            onClick={(e) => {
              e.preventDefault();
              handleNavClick('#hero');
            }}
            className="flex items-center gap-2.5 text-sand"
          >
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-gold text-xs font-extrabold text-ceylon-deep">
              SP
            </span>
            <span className="font-display text-sm font-bold tracking-tight text-sand sm:text-base">
              {hotelConfig.identity.shortName}
            </span>
          </a>

          <ul className="hidden md:flex items-center gap-6 text-xs font-medium text-sand/85">
            {NAV_ITEMS.map((item) => (
              <li key={item.key}>
                <a
                  href={item.href}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavClick(item.href);
                  }}
                  className="py-1 transition-colors hover:text-gold-light"
                >
                  {t(`nav.${item.key}`)}
                </a>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={toggleLanguage}
              aria-label="Toggle language between English and Sinhala"
              className="rounded-full border border-sand/25 px-3 py-1.5 text-xs font-semibold text-sand transition-colors hover:border-gold hover:text-gold-light"
            >
              {i18n.language === 'si' ? 'EN' : 'සිං'}
            </button>

            <a
              href={hotelConfig.contact.phoneHref}
              aria-label={`Call ${hotelConfig.contact.phoneDisplay}`}
              className="hidden sm:flex h-8 w-8 items-center justify-center rounded-full border border-sand/25 text-sand transition-colors hover:border-gold hover:text-gold-light"
            >
              <Phone className="h-3.5 w-3.5" />
            </a>

            <a
              href={buildWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:inline-flex items-center gap-1.5 rounded-full bg-gold px-4 py-1.5 text-xs font-bold text-ceylon-deep transition-colors hover:bg-gold-light"
            >
              <MessageCircle className="h-3.5 w-3.5" />
              <span>{t('nav.bookNow')}</span>
            </a>

            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label={t('nav.openMenu')}
              className="flex h-8 w-8 items-center justify-center rounded-full border border-sand/25 text-sand md:hidden"
            >
              <Menu className="h-4 w-4" />
            </button>
          </div>
        </nav>
      </header>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-[100] flex flex-col justify-between bg-ceylon-deep px-6 py-7 text-sand md:hidden"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile Navigation"
          >
            <div className="flex items-center justify-between">
              <span className="font-display text-lg font-bold text-sand">
                {hotelConfig.identity.name}
              </span>
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                aria-label={t('nav.closeMenu')}
                className="flex h-10 w-10 items-center justify-center rounded-full border border-sand/25 text-sand"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <ul className="my-auto space-y-5">
              {NAV_ITEMS.map((item, idx) => (
                <motion.li
                  key={item.key}
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    delay: 0.04 + idx * 0.04,
                    duration: 0.35,
                    ease: THEME.motion.framerEase,
                  }}
                >
                  <a
                    href={item.href}
                    onClick={(e) => {
                      e.preventDefault();
                      handleNavClick(item.href);
                    }}
                    className="block font-display text-3xl font-bold text-sand transition-colors hover:text-gold-light"
                  >
                    {t(`nav.${item.key}`)}
                  </a>
                </motion.li>
              ))}
            </ul>

            <div className="space-y-3 border-t border-sand/15 pt-5">
              <a
                href={buildWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="flex w-full items-center justify-center gap-2 rounded-full bg-gold py-3 text-sm font-bold text-ceylon-deep"
              >
                <MessageCircle className="h-4 w-4" />
                <span>{t('hero.bookStay')}</span>
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
