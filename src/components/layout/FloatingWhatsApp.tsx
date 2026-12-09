import { MessageCircle } from 'lucide-react';
import { buildWhatsAppUrl } from '@/lib/whatsapp';

/**
 * Desktop-only floating WhatsApp button with subtle pulse and pre-filled enquiry link.
 */
export function FloatingWhatsApp() {
  return (
    <a
      href={buildWhatsAppUrl()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with us on WhatsApp"
      data-cursor="pointer"
      className="group fixed bottom-6 right-6 z-[70] hidden md:flex items-center gap-2.5 rounded-full bg-ceylon px-4 py-3 text-sand shadow-elevated border border-gold/40 transition-all duration-300 hover:bg-gold hover:text-ceylon-deep"
    >
      <span className="relative flex h-3 w-3">
        <span className="animate-pulse-soft absolute inline-flex h-full w-full rounded-full bg-gold-light" />
        <span className="relative inline-flex h-3 w-3 rounded-full bg-gold" />
      </span>
      <MessageCircle className="h-5 w-5" />
      <span className="text-xs font-semibold tracking-wide">WhatsApp</span>
    </a>
  );
}
