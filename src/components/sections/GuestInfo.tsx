import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import {
  Accessibility,
  Clock,
  Compass,
  FileText,
  HelpCircle,
  PhoneCall,
  Train,
} from 'lucide-react';
import { hotelConfig } from '@/config/hotel.config';
import { formatLkr } from '@/lib/format';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { Accordion } from '@/components/ui/Accordion';

type InfoTab =
  | 'checkin'
  | 'policies'
  | 'accessibility'
  | 'gettingHere'
  | 'tips'
  | 'faq'
  | 'emergency';

export function GuestInfo() {
  const { t } = useTranslation();
  const [activeTab, setActiveTab] = useState<InfoTab>('checkin');
  const { guestInfo } = hotelConfig;

  const tabs: { id: InfoTab; label: string; icon: React.ComponentType<{ className?: string }> }[] = [
    { id: 'checkin', label: t('guestInfo.tabs.checkin'), icon: Clock },
    { id: 'policies', label: t('guestInfo.tabs.policies'), icon: FileText },
    { id: 'accessibility', label: t('guestInfo.tabs.accessibility'), icon: Accessibility },
    { id: 'gettingHere', label: t('guestInfo.tabs.gettingHere'), icon: Train },
    { id: 'tips', label: t('guestInfo.tabs.tips'), icon: Compass },
    { id: 'faq', label: t('guestInfo.tabs.faq'), icon: HelpCircle },
    { id: 'emergency', label: t('guestInfo.tabs.emergency'), icon: PhoneCall },
  ];

  return (
    <section id="guest-info" className="bg-sand py-16 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <SectionHeading
          eyebrow={t('guestInfo.eyebrow')}
          heading={t('guestInfo.heading')}
          subheading={t('guestInfo.subheading')}
        />

        {/* Scrollable horizontal tab bar on mobile, wrapped pills on desktop */}
        <div
          className="no-scrollbar mt-8 flex gap-2 overflow-x-auto pb-2 lg:flex-wrap lg:overflow-visible"
          role="tablist"
          aria-label="Guest information categories"
        >
          {tabs.map((tab) => {
            const IconComp = tab.icon;
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setActiveTab(tab.id)}
                data-cursor="pointer"
                className={`inline-flex shrink-0 items-center gap-2 rounded-full px-4 py-2.5 text-xs font-semibold tracking-wide transition-all ${
                  active
                    ? 'bg-ceylon text-sand shadow-soft'
                    : 'border border-ceylon/15 bg-mist/60 text-ceylon hover:border-gold'
                }`}
              >
                <IconComp className={`h-3.5 w-3.5 ${active ? 'text-gold-light' : 'text-gold-dark'}`} />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* Active Tab Panel */}
        <div className="mt-7">
          {activeTab === 'checkin' && (
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
              {[
                { title: 'Standard Check-In', body: guestInfo.checkInOut.checkIn },
                { title: 'Standard Check-Out', body: guestInfo.checkInOut.checkOut },
                { title: 'Early Check-In', body: guestInfo.checkInOut.earlyCheckIn },
                { title: 'Late Check-Out', body: guestInfo.checkInOut.lateCheckOut },
                { title: 'ID & Passport Requirement', body: guestInfo.checkInOut.idRequirement },
              ].map((card) => (
                <div
                  key={card.title}
                  className="rounded-card border border-ceylon/12 bg-sand-warm/75 p-5"
                >
                  <h3 className="font-serif text-xl font-medium text-ceylon">{card.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-charcoal-muted">{card.body}</p>
                </div>
              ))}
            </div>
          )}

          {activeTab === 'policies' && (
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
              {[
                { title: 'Cancellation Policy', body: guestInfo.policies.cancellation },
                { title: 'Children & Extra Beds', body: guestInfo.policies.childrenAndBeds },
                { title: 'Payment Methods', body: guestInfo.policies.payments },
                { title: 'Taxes & Service Charge', body: guestInfo.policies.taxesAndService },
                { title: 'Smoking Policy', body: guestInfo.policies.smoking },
                { title: 'Pet Policy', body: guestInfo.policies.pets },
              ].map((card) => (
                <div
                  key={card.title}
                  className="rounded-card border border-ceylon/12 bg-sand-warm/75 p-5"
                >
                  <h3 className="font-serif text-xl font-medium text-ceylon">{card.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-charcoal-muted">{card.body}</p>
                </div>
              ))}
            </div>
          )}

          {activeTab === 'accessibility' && (
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              {[
                { title: 'On-Site Parking & Drivers', body: guestInfo.accessibility.parking },
                { title: 'Passenger Lift', body: guestInfo.accessibility.lift },
                { title: 'Ground-Floor Rooms', body: guestInfo.accessibility.groundFloor },
                { title: 'Wheelchair Access', body: guestInfo.accessibility.wheelchair },
              ].map((card) => (
                <div
                  key={card.title}
                  className="rounded-card border border-ceylon/12 bg-sand-warm/75 p-5"
                >
                  <h3 className="font-serif text-xl font-medium text-ceylon">{card.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-charcoal-muted">{card.body}</p>
                </div>
              ))}
            </div>
          )}

          {activeTab === 'gettingHere' && (
            <div className="space-y-6">
              <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                {[
                  { title: 'From Bandaranaike Airport (CMB)', body: guestInfo.gettingHere.fromAirport },
                  { title: 'From Kandy Railway Station', body: guestInfo.gettingHere.fromRailway },
                  { title: 'From Kandy Bus Stand', body: guestInfo.gettingHere.fromBusStand },
                  { title: 'Tuk-Tuks, PickMe & Uber', body: guestInfo.gettingHere.localTransportTips },
                ].map((card) => (
                  <div
                    key={card.title}
                    className="rounded-card border border-ceylon/12 bg-sand-warm/75 p-5"
                  >
                    <h3 className="font-serif text-xl font-medium text-ceylon">{card.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-charcoal-muted">{card.body}</p>
                  </div>
                ))}
              </div>

              {/* Airport & City Transfer Rate Table */}
              <div className="overflow-x-auto rounded-card border border-ceylon/15 bg-sand-warm/80">
                <div className="border-b border-ceylon/10 px-5 py-4">
                  <h3 className="font-serif text-2xl font-medium text-ceylon">
                    Fixed-Rate Hotel Airport & Transfer Tariffs (LKR)
                  </h3>
                  <p className="text-xs text-charcoal-muted">
                    Includes A/C vehicle, highway tolls, fuel, and English-speaking driver.
                  </p>
                </div>
                <table className="w-full min-w-[560px] text-left text-sm">
                  <thead>
                    <tr className="border-b border-ceylon/10 bg-mist/60 text-xs uppercase tracking-[0.14em] text-ceylon">
                      <th className="px-5 py-3">Route</th>
                      <th className="px-5 py-3">Approx. Time</th>
                      <th className="px-5 py-3">A/C Sedan (1–3 pax)</th>
                      <th className="px-5 py-3">A/C Van (4–7 pax)</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-ceylon/10">
                    {guestInfo.gettingHere.transferRates.map((rate) => (
                      <tr key={rate.route} className="hover:bg-mist/35">
                        <td className="px-5 py-3.5 font-medium text-ceylon">{rate.route}</td>
                        <td className="px-5 py-3.5 text-charcoal-muted">{rate.duration}</td>
                        <td className="px-5 py-3.5 font-semibold text-ceylon">
                          {formatLkr(rate.carLkr)}
                        </td>
                        <td className="px-5 py-3.5 font-semibold text-ceylon">
                          {formatLkr(rate.vanLkr)}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {activeTab === 'tips' && (
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              {[
                { title: 'Best Time to Visit Kandy', body: guestInfo.travelTips.bestTime },
                { title: 'Local Customs & Temple Dress Code', body: guestInfo.travelTips.localCustoms },
                { title: 'SIM Cards & Currency', body: guestInfo.travelTips.simAndCurrency },
                { title: 'Hill-Country Weather & Packing', body: guestInfo.travelTips.weatherAndPacking },
              ].map((card) => (
                <div
                  key={card.title}
                  className="rounded-card border border-ceylon/12 bg-sand-warm/75 p-5"
                >
                  <h3 className="font-serif text-xl font-medium text-ceylon">{card.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-charcoal-muted">{card.body}</p>
                </div>
              ))}
            </div>
          )}

          {activeTab === 'faq' && <Accordion items={guestInfo.faqs} defaultOpenId="faq-1" />}

          {activeTab === 'emergency' && (
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
              {guestInfo.emergencyContacts.map((contact) => (
                <a
                  key={contact.label}
                  href={`tel:${contact.number.replace(/\s+/g, '')}`}
                  data-cursor="pointer"
                  className="rounded-card border border-ceylon/15 bg-sand-warm/80 p-5 transition-colors hover:border-gold"
                >
                  <p className="text-xs font-semibold uppercase tracking-[0.14em] text-gold-dark">
                    {contact.label}
                  </p>
                  <p className="mt-2 font-serif text-2xl font-semibold text-ceylon">
                    {contact.number}
                  </p>
                  <p className="mt-1.5 text-xs leading-relaxed text-charcoal-muted">
                    {contact.note}
                  </p>
                </a>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
