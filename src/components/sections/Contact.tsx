import { useState, type FormEvent } from 'react';
import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import { CheckCircle2, Clock, Mail, MessageCircle, Phone, Send } from 'lucide-react';
import { hotelConfig } from '@/config/hotel.config';
import { buildWhatsAppUrl } from '@/lib/whatsapp';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { Button } from '@/components/ui/Button';
import { THEME } from '@/config/theme';

interface FormState {
  name: string;
  email: string;
  phone: string;
  checkIn: string;
  checkOut: string;
  message: string;
  botField: string;
}

const INITIAL_FORM: FormState = {
  name: '',
  email: '',
  phone: '',
  checkIn: '',
  checkOut: '',
  message: '',
  botField: '',
};

export function Contact() {
  const { t } = useTranslation();
  const { contact } = hotelConfig;

  const [form, setForm] = useState<FormState>(INITIAL_FORM);
  const [errors, setErrors] = useState<Partial<Record<keyof FormState, string>>>({});
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const validate = (): boolean => {
    const nextErrors: Partial<Record<keyof FormState, string>> = {};
    if (!form.name.trim()) nextErrors.name = 'Please enter your name.';
    if (!form.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (!form.message.trim() || form.message.trim().length < 8) {
      nextErrors.message = 'Please include a short message (at least 8 characters).';
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!validate()) return;
    setSubmitting(true);

    const payload = new URLSearchParams({
      'form-name': 'hotel-enquiry',
      'bot-field': form.botField,
      name: form.name,
      email: form.email,
      phone: form.phone,
      checkIn: form.checkIn,
      checkOut: form.checkOut,
      message: form.message,
    });

    try {
      await fetch('/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: payload.toString(),
      });
    } catch {
      // In local Vite dev mode, Netlify endpoint isn't active — still show clean demo confirmation
    } finally {
      setSubmitting(false);
      setSubmitted(true);
    }
  };

  return (
    <section id="contact" className="bg-sand py-16 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          {/* Left column: Direct Front Desk contact cards */}
          <div className="lg:col-span-5">
            <SectionHeading
              eyebrow={t('contact.eyebrow')}
              heading={t('contact.heading')}
              subheading={t('contact.subheading')}
            />

            <div className="mt-8 space-y-3.5">
              <a
                href={contact.phoneHref}
                data-cursor="pointer"
                className="flex items-center gap-4 rounded-card border border-ceylon/12 bg-sand-warm/80 p-4 transition-colors hover:border-gold"
              >
                <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-ceylon text-gold-light">
                  <Phone className="h-5 w-5" />
                </span>
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-charcoal-muted">
                    Direct Telephone
                  </p>
                  <p className="font-serif text-xl font-semibold text-ceylon">
                    {contact.phoneDisplay}
                  </p>
                </div>
              </a>

              <a
                href={buildWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                data-cursor="pointer"
                className="flex items-center gap-4 rounded-card border border-gold/40 bg-ceylon p-4 text-sand transition-colors hover:bg-ceylon-light"
              >
                <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gold text-ceylon-deep">
                  <MessageCircle className="h-5 w-5" />
                </span>
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-gold-light">
                    Fastest Reply · WhatsApp Reservations
                  </p>
                  <p className="font-serif text-xl font-semibold text-sand">
                    Chat Directly with Front Desk
                  </p>
                </div>
              </a>

              <a
                href={`mailto:${contact.email}`}
                data-cursor="pointer"
                className="flex items-center gap-4 rounded-card border border-ceylon/12 bg-sand-warm/80 p-4 transition-colors hover:border-gold"
              >
                <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-ceylon text-gold-light">
                  <Mail className="h-5 w-5" />
                </span>
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-charcoal-muted">
                    Email Reservations
                  </p>
                  <p className="text-sm font-semibold text-ceylon">{contact.email}</p>
                </div>
              </a>

              <div className="flex items-center gap-4 rounded-card border border-ceylon/12 bg-mist/60 p-4">
                <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-sand text-gold-dark">
                  <Clock className="h-5 w-5" />
                </span>
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-charcoal-muted">
                    Front Desk Hours
                  </p>
                  <p className="text-sm font-semibold text-ceylon">{contact.frontDeskHours}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right column: Netlify Forms Enquiry Form */}
          <div className="lg:col-span-7">
            <div className="rounded-panel border border-ceylon/12 bg-sand-warm/85 p-6 shadow-elevated sm:p-8">
              {submitted ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.5, ease: THEME.motion.framerEase }}
                  className="flex flex-col items-center py-10 text-center"
                >
                  <span className="flex h-16 w-16 items-center justify-center rounded-full bg-ceylon text-gold-light shadow-gold">
                    <CheckCircle2 className="h-8 w-8" />
                  </span>
                  <h3 className="mt-5 font-serif text-3xl font-medium text-ceylon">
                    {t('contact.successTitle')}
                  </h3>
                  <p className="mt-3 max-w-md text-sm leading-relaxed text-charcoal-muted">
                    {t('contact.successBody')}
                  </p>
                  <div className="mt-7 flex flex-wrap justify-center gap-3">
                    <Button
                      variant="ceylon"
                      onClick={() => {
                        setForm(INITIAL_FORM);
                        setSubmitted(false);
                      }}
                    >
                      {t('contact.sendAnother')}
                    </Button>
                    <Button
                      href={buildWhatsAppUrl()}
                      target="_blank"
                      rel="noopener noreferrer"
                      variant="gold"
                    >
                      <MessageCircle className="h-4 w-4" />
                      <span>WhatsApp Now</span>
                    </Button>
                  </div>
                </motion.div>
              ) : (
                <form
                  name="hotel-enquiry"
                  method="POST"
                  data-netlify="true"
                  netlify-honeypot="bot-field"
                  onSubmit={handleSubmit}
                  noValidate
                  className="space-y-4"
                >
                  <input type="hidden" name="form-name" value="hotel-enquiry" />
                  <p className="hidden">
                    <label>
                      Don’t fill this out if you’re human:{' '}
                      <input
                        name="bot-field"
                        value={form.botField}
                        onChange={(e) => setForm({ ...form, botField: e.target.value })}
                      />
                    </label>
                  </p>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.14em] text-ceylon"
                      >
                        {t('contact.name')} *
                      </label>
                      <input
                        id="contact-name"
                        name="name"
                        type="text"
                        required
                        value={form.name}
                        onChange={(e) => setForm({ ...form, name: e.target.value })}
                        placeholder="e.g. Nimal Perera"
                        className="w-full rounded-xl border border-ceylon/18 bg-sand px-4 py-2.5 text-sm text-charcoal focus:border-gold focus:outline-none"
                      />
                      {errors.name && (
                        <p className="mt-1 text-xs text-cinnamon">{errors.name}</p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="contact-email"
                        className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.14em] text-ceylon"
                      >
                        {t('contact.email')} *
                      </label>
                      <input
                        id="contact-email"
                        name="email"
                        type="email"
                        required
                        value={form.email}
                        onChange={(e) => setForm({ ...form, email: e.target.value })}
                        placeholder="you@example.com"
                        className="w-full rounded-xl border border-ceylon/18 bg-sand px-4 py-2.5 text-sm text-charcoal focus:border-gold focus:outline-none"
                      />
                      {errors.email && (
                        <p className="mt-1 text-xs text-cinnamon">{errors.email}</p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                    <div>
                      <label
                        htmlFor="contact-phone"
                        className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.14em] text-ceylon"
                      >
                        {t('contact.phone')}
                      </label>
                      <input
                        id="contact-phone"
                        name="phone"
                        type="tel"
                        value={form.phone}
                        onChange={(e) => setForm({ ...form, phone: e.target.value })}
                        placeholder="+94 77 ..."
                        className="w-full rounded-xl border border-ceylon/18 bg-sand px-4 py-2.5 text-sm text-charcoal focus:border-gold focus:outline-none"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="contact-checkin"
                        className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.14em] text-ceylon"
                      >
                        {t('contact.checkIn')}
                      </label>
                      <input
                        id="contact-checkin"
                        name="checkIn"
                        type="date"
                        value={form.checkIn}
                        onChange={(e) => setForm({ ...form, checkIn: e.target.value })}
                        className="w-full rounded-xl border border-ceylon/18 bg-sand px-4 py-2.5 text-sm text-charcoal focus:border-gold focus:outline-none"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="contact-checkout"
                        className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.14em] text-ceylon"
                      >
                        {t('contact.checkOut')}
                      </label>
                      <input
                        id="contact-checkout"
                        name="checkOut"
                        type="date"
                        value={form.checkOut}
                        onChange={(e) => setForm({ ...form, checkOut: e.target.value })}
                        className="w-full rounded-xl border border-ceylon/18 bg-sand px-4 py-2.5 text-sm text-charcoal focus:border-gold focus:outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.14em] text-ceylon"
                    >
                      {t('contact.message')} *
                    </label>
                    <textarea
                      id="contact-message"
                      name="message"
                      rows={4}
                      required
                      value={form.message}
                      onChange={(e) => setForm({ ...form, message: e.target.value })}
                      placeholder="Tell us your dates, number of guests, room preference, or airport pickup needs..."
                      className="w-full rounded-xl border border-ceylon/18 bg-sand px-4 py-3 text-sm text-charcoal focus:border-gold focus:outline-none"
                    />
                    {errors.message && (
                      <p className="mt-1 text-xs text-cinnamon">{errors.message}</p>
                    )}
                  </div>

                  <Button
                    type="submit"
                    variant="ceylon"
                    size="lg"
                    disabled={submitting}
                    className="w-full sm:w-auto"
                  >
                    <Send className="h-4 w-4 text-gold-light" />
                    <span>{submitting ? t('contact.sending') : t('contact.submit')}</span>
                  </Button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
