import { useState } from 'react';
import { Sparkles, X } from 'lucide-react';
import { hotelConfig } from '@/config/hotel.config';

export function DemoRibbon() {
  const [dismissed, setDismissed] = useState(false);

  if (!hotelConfig.demoMode.enabled || dismissed) return null;

  return (
    <div className="relative z-[70] bg-ceylon-deep text-sand border-b border-gold/25 px-4 py-2 text-center text-xs">
      <div className="mx-auto flex max-w-6xl items-center justify-center gap-2 pr-7">
        <Sparkles className="h-3.5 w-3.5 shrink-0 text-gold-light" aria-hidden="true" />
        <span className="truncate sm:whitespace-normal">
          {hotelConfig.demoMode.ribbonMessage}
        </span>
      </div>
      <button
        type="button"
        onClick={() => setDismissed(true)}
        aria-label="Dismiss demo notice"
        className="absolute right-2 top-1/2 -translate-y-1/2 rounded-full p-1 text-sand/70 transition-colors hover:bg-sand/10 hover:text-sand"
      >
        <X className="h-3.5 w-3.5" />
      </button>
    </div>
  );
}
