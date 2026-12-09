import { useEffect, useState, useRef, type TouchEvent } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, X, ZoomIn, ZoomOut } from 'lucide-react';
import type { GalleryItem } from '@/types/hotel.types';
import { ImageWithFallback } from './ImageWithFallback';
import { THEME } from '@/config/theme';

interface LightboxProps {
  items: GalleryItem[];
  activeIndex: number | null;
  onClose: () => void;
  onChangeIndex: (index: number) => void;
}

export function Lightbox({ items, activeIndex, onClose, onChangeIndex }: LightboxProps) {
  const [zoomed, setZoomed] = useState(false);
  const touchStartX = useRef<number | null>(null);

  const isOpen = activeIndex !== null && items[activeIndex] !== undefined;
  const current = isOpen && activeIndex !== null ? items[activeIndex] : null;

  useEffect(() => {
    setZoomed(false);
  }, [activeIndex]);

  useEffect(() => {
    if (!isOpen || activeIndex === null) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') onChangeIndex((activeIndex + 1) % items.length);
      if (e.key === 'ArrowLeft') onChangeIndex((activeIndex - 1 + items.length) % items.length);
    };

    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener('keydown', handleKey);
    };
  }, [isOpen, activeIndex, items.length, onClose, onChangeIndex]);

  const handleTouchStart = (e: TouchEvent<HTMLDivElement>) => {
    touchStartX.current = e.touches[0]?.clientX ?? null;
  };

  const handleTouchEnd = (e: TouchEvent<HTMLDivElement>) => {
    if (touchStartX.current === null || activeIndex === null) return;
    const endX = e.changedTouches[0]?.clientX ?? touchStartX.current;
    const delta = endX - touchStartX.current;
    if (Math.abs(delta) > 45) {
      if (delta < 0) onChangeIndex((activeIndex + 1) % items.length);
      else onChangeIndex((activeIndex - 1 + items.length) % items.length);
    }
    touchStartX.current = null;
  };

  return (
    <AnimatePresence>
      {isOpen && current && activeIndex !== null && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
          className="fixed inset-0 z-[95] flex flex-col items-center justify-center bg-ceylon-deep/95 p-4 backdrop-blur-md"
          role="dialog"
          aria-modal="true"
          aria-label={current.caption}
        >
          {/* Top toolbar */}
          <div className="absolute top-4 left-4 right-4 z-20 flex items-center justify-between text-sand">
            <span className="rounded-full bg-ceylon/70 px-3.5 py-1.5 text-xs tracking-widest uppercase">
              {activeIndex + 1} / {items.length}
            </span>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setZoomed((z) => !z)}
                aria-label={zoomed ? 'Zoom out' : 'Zoom in'}
                className="flex h-10 w-10 items-center justify-center rounded-full bg-ceylon/80 text-sand transition-colors hover:bg-gold hover:text-ceylon-deep"
              >
                {zoomed ? <ZoomOut className="h-4 w-4" /> : <ZoomIn className="h-4 w-4" />}
              </button>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close lightbox"
                className="flex h-10 w-10 items-center justify-center rounded-full bg-ceylon/80 text-sand transition-colors hover:bg-gold hover:text-ceylon-deep"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
          </div>

          {/* Navigation arrows */}
          <button
            type="button"
            onClick={() => onChangeIndex((activeIndex - 1 + items.length) % items.length)}
            aria-label="Previous image"
            className="absolute left-3 sm:left-6 z-20 flex h-11 w-11 items-center justify-center rounded-full bg-ceylon/80 text-sand transition-colors hover:bg-gold hover:text-ceylon-deep"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>
          <button
            type="button"
            onClick={() => onChangeIndex((activeIndex + 1) % items.length)}
            aria-label="Next image"
            className="absolute right-3 sm:right-6 z-20 flex h-11 w-11 items-center justify-center rounded-full bg-ceylon/80 text-sand transition-colors hover:bg-gold hover:text-ceylon-deep"
          >
            <ChevronRight className="h-5 w-5" />
          </button>

          {/* Main image */}
          <motion.div
            key={current.id}
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: zoomed ? 1.55 : 1 }}
            exit={{ opacity: 0, scale: 0.96 }}
            transition={{ duration: 0.4, ease: THEME.motion.framerEase }}
            onClick={() => setZoomed((z) => !z)}
            className="relative max-h-[76svh] w-full max-w-5xl cursor-zoom-in overflow-hidden rounded-card"
          >
            <ImageWithFallback
              src={current.src}
              alt={current.alt}
              label={current.caption}
              className="aspect-[16/10] w-full"
              tone="golden"
              sizes="100vw"
            />
          </motion.div>

          <p className="mt-5 max-w-2xl text-center font-serif text-lg text-sand/95">
            {current.caption}
          </p>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
