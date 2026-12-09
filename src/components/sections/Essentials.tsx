import { useState, type FormEvent } from 'react';
import { useTranslation } from 'react-i18next';
import {
  CheckCircle2,
  Mail,
  MapPin,
  MessageCircle,
  Navigation,
  Phone,
  Send,
} from 'lucide-react';
import { hotelConfig } from '@/config/hotel.config';
import { formatLkr } from '@/lib/format';
import { buildWhatsAppUrl } from '@/lib/whatsapp';
import { Accordion } from '@/components/ui/Accordion';

/**
 * Beat 6: Scannable Guest Essentials, Location Map, and Resolving Direct Booking Close.
 */
export function Essentials() {
  const { t } = useTranslation();
  const { guestInfo, contact, offers } = hotelConfig;

  const [mapActive, setMapActive] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [botField, setBotField] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) return;
    try {
      await fetch('/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: new URLSearchParams({
          'form-name': 'hotel-enquiry',
          'bot-field': botField,
          name,
          email,
          message,
        }).toString(),
      });
    } catch {
      // Dev fallback
    } finally {
      setSubmitted(true);
    }
  };

  return (
    <>
      {/* Essentials + Transfer Rates + Map */}
      <section id="essentials" className="bg-mist/45 py-20 lg:py-28">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <h2 className="font-display text-display-section font-bold text-ceylon">
            {t('guestInfo.heading')}
          </h2>

          <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12">
            {/* Left: Compact FAQ Accordion */}
            <div className="lg:col-span-7">
              <Accordion items={guestInfo.faqs.slice(0, 6)} defaultOpenId="faq-1" />

              {/* Compact Airport Transfer Rates */}
              <div className="mt-6 overflow-x-auto rounded-2xl border border-ceylon/12 bg-sand">
                <div className="border-b border-ceylon/10 px-5 py-3.5">
                  <h3 className="font-display text-base font-bold text-ceylon">
                    Fixed-Rate Airport &amp; Station Transfers (LKR)
                  </h3>
                </div>
                <table className="w-full min-w-[460px] text-left text-xs sm:text-sm">
                  <thead>
                    <tr className="border-b border-ceylon/10 bg-mist/40 text-[11px] uppercase tracking-wider text-ceylon">
                      <th className="px-4 py-2.5">Route</th>
                      <th className="px-4 py-2.5">A/C Car</th>
                      <th className="px-4 py-2.5">A/C Van</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-ceylon/10">
                    {guestInfo.gettingHere.transferRates.slice(0, 4).map((rate) => (
                      <tr key={rate.route}>
                        <td className="px-4 py-2.5 font-medium text-ceylon">{rate.route}</td>
                        <td className="px-4 py-2.5 font-semibold text-ceylon">
                          {formatLkr(rate.carLkr)}
                        </td>
                        <td className="px-4 py-2.5 font-semibold text-ceylon">
                          {formatLkr(rate.vanLkr)}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Right: Address + Click-to-zoom Google Map */}
            <div className="flex flex-col gap-4 lg:col-span-5">
              <div className="rounded-2xl border border-ceylon/12 bg-sand p-5">
                <div className="flex items-start gap-3">
                  <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-gold-dark" />
                  <div>
                    <p className="font-display text-base font-bold text-ceylon">
                      {hotelConfig.identity.name}
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-charcoal-muted">
                      {contact.fullAddress}
                    </p>
                    <p className="mt-2 text-xs text-ceylon">{contact.tukTukLandmark}</p>
                  </div>
                </div>
                <a
                  href={contact.googleMapsDirectionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 flex w-full items-center justify-center gap-2 rounded-full bg-ceylon py-2.5 text-xs font-semibold text-sand transition-colors hover:bg-ceylon-light"
                >
                  <Navigation className="h-3.5 w-3.5 text-gold-light" />
                  <span>{t('location.getDirections')}</span>
                </a>
              </div>

              <div
                onMouseLeave={() => setMapActive(false)}
                className="relative flex-1 min-h-[280px] overflow-hidden rounded-2xl border border-ceylon/15 bg-ceylon-deep shadow-soft"
              >
                <iframe
                  title={`Map to ${hotelConfig.identity.name}`}
                  src={contact.mapEmbedUrl}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className={`h-full min-h-[280px] w-full border-0 ${
                    mapActive ? 'pointer-events-auto' : 'pointer-events-none'
                  }`}
                />
                {!mapActive && (
                  <button
                    type="button"
                    onClick={() => setMapActive(true)}
                    className="absolute inset-0 flex items-end justify-end p-3"
                    aria-label="Enable interactive map"
                  >
                    <span className="rounded-full bg-ceylon-deep/90 px-3 py-1.5 text-xs font-medium text-sand backdrop-blur-md">
                      Click map to zoom &amp; pan
                    </span>
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Resolving Close: Book Direct 10% Off + Clean Netlify Form */}
      <section id="contact" className="bg-ceylon py-20 text-sand lg:py-28">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <span className="inline-block rounded-full bg-gold/20 px-3.5 py-1 text-xs font-semibold text-gold-light">
                Direct Booking Offer
              </span>
              <h2 className="mt-4 font-display text-display-section font-bold text-sand">
                {offers.directBannerTitle}
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-sand/80 sm:text-base">
                {offers.directBannerSubtitle}
              </p>

              <div className="mt-7 flex flex-wrap gap-3">
                <a
                  href={buildWhatsAppUrl({
                    customMessage: `Ayubowan ${hotelConfig.identity.name}! I would like to book direct and claim the 10% discount.`,
                  })}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-gold px-6 py-3.5 text-sm font-bold text-ceylon-deep transition-colors hover:bg-gold-light"
                >
                  <MessageCircle className="h-4 w-4" />
                  <span>{t('offers.directCta')}</span>
                </a>
                <a
                  href={contact.phoneHref}
                  className="inline-flex items-center gap-2 rounded-full border border-sand/25 px-5 py-3.5 text-sm font-semibold text-sand transition-colors hover:bg-sand/10"
                >
                  <Phone className="h-4 w-4 text-gold-light" />
                  <span>{contact.phoneDisplay}</span>
                </a>
              </div>

              <p className="mt-5 flex items-center gap-2 text-xs text-sand/70">
                <Mail className="h-3.5 w-3.5 text-gold-light" />
                <span>{contact.email} · {contact.frontDeskHours}</span>
              </p>
            </div>

            {/* Clean Netlify Enquiry Form */}
            <div className="lg:col-span-6">
              <div className="rounded-panel border border-sand/15 bg-ceylon-deep/75 p-6 sm:p-8">
                {submitted ? (
                  <div className="py-8 text-center">
                    <CheckCircle2 className="mx-auto h-12 w-12 text-gold-light" />
                    <h3 className="mt-4 font-display text-2xl font-bold text-sand">
                      {t('contact.successTitle')}
                    </h3>
                    <p className="mt-2 text-sm text-sand/80">{t('contact.successBody')}</p>
                    <button
                      type="button"
                      onClick={() => {
                        setName('');
                        setEmail('');
                        setMessage('');
                        setSubmitted(false);
                      }}
                      className="mt-6 rounded-full bg-gold px-5 py-2.5 text-xs font-bold text-ceylon-deep"
                    >
                      {t('contact.sendAnother')}
                    </button>
                  </div>
                ) : (
                  <form
                    name="hotel-enquiry"
                    method="POST"
                    data-netlify="true"
                    netlify-honeypot="bot-field"
                    onSubmit={handleSubmit}
                    className="space-y-4"
                  >
                    <input type="hidden" name="form-name" value="hotel-enquiry" />
                    <input
                      type="text"
                      name="bot-field"
                      value={botField}
                      onChange={(e) => setBotField(e.target.value)}
                      className="hidden"
                      tabIndex={-1}
                      autoComplete="off"
                    />

                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                      <input
                        name="name"
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder={t('contact.name')}
                        className="w-full rounded-xl border border-sand/20 bg-ceylon px-4 py-3 text-sm text-sand placeholder:text-sand/50 focus:border-gold focus:outline-none"
                      />
                      <input
                        name="email"
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder={t('contact.email')}
                        className="w-full rounded-xl border border-sand/20 bg-ceylon px-4 py-3 text-sm text-sand placeholder:text-sand/50 focus:border-gold focus:outline-none"
                      />
                    </div>
                    <textarea
                      name="message"
                      rows={3}
                      required
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Dates, number of guests, room preference, or airport pickup..."
                      className="w-full rounded-xl border border-sand/20 bg-ceylon px-4 py-3 text-sm text-sand placeholder:text-sand/50 focus:border-gold focus:outline-none"
                    />
                    <button
                      type="submit"
                      className="flex w-full items-center justify-center gap-2 rounded-full bg-gold py-3 text-sm font-bold text-ceylon-deep transition-colors hover:bg-gold-light"
                    >
                      <Send className="h-4 w-4" />
                      <span>{t('contact.submit')}</span>
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
