import { useState, type FormEvent } from 'react';
import { useTranslation } from 'react-i18next';
import { Calendar, MessageCircle, Users, BedDouble } from 'lucide-react';
import { hotelConfig } from '@/config/hotel.config';
import { addDaysIsoDate, diffNights, getTodayIsoDate } from '@/lib/format';
import { buildWhatsAppUrl } from '@/lib/whatsapp';
import { Button } from '@/components/ui/Button';

export function BookingBar() {
  const { t } = useTranslation();
  const today = getTodayIsoDate();

  const [checkIn, setCheckIn] = useState<string>(addDaysIsoDate(today, 2));
  const [checkOut, setCheckOut] = useState<string>(addDaysIsoDate(today, 4));
  const [guests, setGuests] = useState<number>(2);
  const [roomName, setRoomName] = useState<string>('');
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (diffNights(checkIn, checkOut) < 1) {
      setError(t('booking.errorDates'));
      return;
    }
    setError(null);
    const url = buildWhatsAppUrl({
      checkIn,
      checkOut,
      guests,
      roomName: roomName || t('booking.anyRoom'),
    });
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  return (
    <section
      id="booking-bar"
      aria-label="Check Room Availability"
      className="relative z-30 mx-auto -mt-14 max-w-6xl px-4 sm:-mt-16 sm:px-6"
    >
      <div className="rounded-panel border border-gold/30 bg-sand p-4 shadow-elevated sm:p-6">
        <form onSubmit={handleSubmit} noValidate>
          <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-12 lg:items-end">
            {/* Check-in */}
            <div className="lg:col-span-3">
              <label
                htmlFor="booking-checkin"
                className="mb-1.5 flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-ceylon/80"
              >
                <Calendar className="h-3.5 w-3.5 text-gold-dark" />
                <span>{t('booking.checkIn')}</span>
              </label>
              <input
                id="booking-checkin"
                type="date"
                min={today}
                value={checkIn}
                onChange={(e) => {
                  const nextIn = e.target.value;
                  setCheckIn(nextIn);
                  if (diffNights(nextIn, checkOut) < 1) {
                    setCheckOut(addDaysIsoDate(nextIn, 1));
                  }
                  setError(null);
                }}
                className="w-full rounded-xl border border-ceylon/18 bg-sand-warm px-3.5 py-2.5 text-sm font-medium text-charcoal focus:border-gold focus:outline-none"
              />
            </div>

            {/* Check-out */}
            <div className="lg:col-span-3">
              <label
                htmlFor="booking-checkout"
                className="mb-1.5 flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-ceylon/80"
              >
                <Calendar className="h-3.5 w-3.5 text-gold-dark" />
                <span>{t('booking.checkOut')}</span>
              </label>
              <input
                id="booking-checkout"
                type="date"
                min={addDaysIsoDate(checkIn, 1)}
                value={checkOut}
                onChange={(e) => {
                  setCheckOut(e.target.value);
                  setError(null);
                }}
                className="w-full rounded-xl border border-ceylon/18 bg-sand-warm px-3.5 py-2.5 text-sm font-medium text-charcoal focus:border-gold focus:outline-none"
              />
            </div>

            {/* Guests */}
            <div className="lg:col-span-2">
              <label
                htmlFor="booking-guests"
                className="mb-1.5 flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-ceylon/80"
              >
                <Users className="h-3.5 w-3.5 text-gold-dark" />
                <span>{t('booking.guests')}</span>
              </label>
              <select
                id="booking-guests"
                value={guests}
                onChange={(e) => setGuests(Number(e.target.value))}
                className="w-full rounded-xl border border-ceylon/18 bg-sand-warm px-3.5 py-2.5 text-sm font-medium text-charcoal focus:border-gold focus:outline-none"
              >
                {[1, 2, 3, 4, 5, 6].map((n) => (
                  <option key={n} value={n}>
                    {n} {n === 1 ? t('booking.guestSingular') : t('booking.guestPlural')}
                  </option>
                ))}
              </select>
            </div>

            {/* Room type */}
            <div className="lg:col-span-2">
              <label
                htmlFor="booking-room"
                className="mb-1.5 flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-ceylon/80"
              >
                <BedDouble className="h-3.5 w-3.5 text-gold-dark" />
                <span>{t('booking.roomType')}</span>
              </label>
              <select
                id="booking-room"
                value={roomName}
                onChange={(e) => setRoomName(e.target.value)}
                className="w-full rounded-xl border border-ceylon/18 bg-sand-warm px-3.5 py-2.5 text-sm font-medium text-charcoal focus:border-gold focus:outline-none"
              >
                <option value="">{t('booking.anyRoom')}</option>
                {hotelConfig.rooms.map((room) => (
                  <option key={room.id} value={room.name}>
                    {room.name}
                  </option>
                ))}
              </select>
            </div>

            {/* Submit */}
            <div className="lg:col-span-2">
              <Button type="submit" variant="ceylon" className="w-full py-2.5">
                <MessageCircle className="h-4 w-4 text-gold-light" />
                <span>{t('booking.checkAvailability')}</span>
              </Button>
            </div>
          </div>

          <div className="mt-3 flex flex-wrap items-center justify-between gap-2 text-xs">
            {error ? (
              <p role="alert" className="font-medium text-cinnamon">
                {error}
              </p>
            ) : (
              <p className="text-charcoal-muted">{t('booking.whatsappHint')}</p>
            )}
            <p className="font-medium text-ceylon">
              {diffNights(checkIn, checkOut) > 0
                ? `${diffNights(checkIn, checkOut)} ${diffNights(checkIn, checkOut) === 1 ? 'night' : 'nights'} selected`
                : null}
            </p>
          </div>
        </form>
      </div>
    </section>
  );
}
