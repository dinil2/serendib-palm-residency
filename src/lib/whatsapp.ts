import { hotelConfig } from '@/config/hotel.config';

export interface BookingInquiryPayload {
  checkIn?: string;
  checkOut?: string;
  guests?: number;
  roomName?: string;
  customMessage?: string;
}

/**
 * Generates a clean WhatsApp deep link (`https://wa.me/...`) pre-filled with
 * booking or enquiry details so hotel owners receive structured messages.
 */
export function buildWhatsAppUrl(payload: BookingInquiryPayload = {}): string {
  const { whatsappNumber } = hotelConfig.contact;
  const hotelName = hotelConfig.identity.name;

  if (payload.customMessage) {
    return `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(payload.customMessage)}`;
  }

  const lines: string[] = [`Ayubowan ${hotelName}! I would like to enquire about availability:`];

  if (payload.roomName) {
    lines.push(`• Room: ${payload.roomName}`);
  }
  if (payload.checkIn) {
    lines.push(`• Check-in: ${payload.checkIn}`);
  }
  if (payload.checkOut) {
    lines.push(`• Check-out: ${payload.checkOut}`);
  }
  if (payload.guests) {
    lines.push(`• Guests: ${payload.guests}`);
  }

  lines.push('• Looking for your best direct-booking rate. Thank you!');

  return `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(lines.join('\n'))}`;
}

export function buildExperienceWhatsAppUrl(experienceTitle: string): string {
  return buildWhatsAppUrl({
    customMessage: `Ayubowan ${hotelConfig.identity.name}! I would like to enquire about arranging the "${experienceTitle}" experience during my stay.`,
  });
}

export function buildOfferWhatsAppUrl(offerTitle: string): string {
  return buildWhatsAppUrl({
    customMessage: `Ayubowan ${hotelConfig.identity.name}! I am interested in the "${offerTitle}" direct offer. Could you please share availability and details?`,
  });
}
