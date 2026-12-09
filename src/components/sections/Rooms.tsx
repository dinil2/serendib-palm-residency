import { useState, type MouseEvent } from 'react';
import { useTranslation } from 'react-i18next';
import { AnimatePresence, motion } from 'framer-motion';
import { BedDouble, Check, Maximize2, MessageCircle, Mountain, Users } from 'lucide-react';
import { hotelConfig } from '@/config/hotel.config';
import { formatLkr } from '@/lib/format';
import { buildWhatsAppUrl } from '@/lib/whatsapp';
import { useMediaQuery } from '@/hooks/useMediaQuery';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { ImageWithFallback } from '@/components/ui/ImageWithFallback';
import { Modal } from '@/components/ui/Modal';
import type { RoomType } from '@/types/hotel.types';
import { THEME } from '@/config/theme';

/**
 * Beat 3 (The Peak): Interactive 3D Depth Room Stage.
 * Clean, modern two-column showcase: pick any of the 5 room types on the left,
 * inspect the full-bleed depth-tilted room stage on the right, and book directly on WhatsApp.
 */
export function Rooms() {
  const { t } = useTranslation();
  const isDesktop = useMediaQuery('(pointer: fine) and (min-width: 1024px)');
  const reducedMotion = useReducedMotion();

  const rooms = hotelConfig.rooms;
  const [activeId, setActiveId] = useState<string>(rooms[2]?.id ?? rooms[0]?.id ?? 'standard');
  const [photoIdx, setPhotoIdx] = useState(0);
  const [detailRoom, setDetailRoom] = useState<RoomType | null>(null);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });

  const activeRoom = rooms.find((r) => r.id === activeId) ?? rooms[0];

  const handleSelectRoom = (id: string) => {
    setActiveId(id);
    setPhotoIdx(0);
  };

  const handleStageMove = (e: MouseEvent<HTMLDivElement>) => {
    if (!isDesktop || reducedMotion) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ rx: -ny * 6, ry: nx * 6 });
  };

  if (!activeRoom) return null;

  return (
    <section id="rooms" className="bg-mist/50 py-20 lg:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold-dark">
              {t('rooms.eyebrow')}
            </p>
            <h2 className="mt-2 font-display text-display-section font-bold text-ceylon">
              {t('rooms.heading')}
            </h2>
          </div>
          <p className="max-w-sm text-sm text-charcoal-muted">
            Direct LKR rates include daily Sri Lankan breakfast, taxes, and 24/7 hot water.
          </p>
        </div>

        {/* Interactive Split Stage */}
        <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-start">
          {/* Room selector list */}
          <div
            className="no-scrollbar flex gap-2.5 overflow-x-auto pb-2 lg:col-span-5 lg:flex-col lg:overflow-visible lg:pb-0"
            role="tablist"
            aria-label="Select room type"
          >
            {rooms.map((room) => {
              const selected = room.id === activeRoom.id;
              return (
                <button
                  key={room.id}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => handleSelectRoom(room.id)}
                  className={`shrink-0 rounded-2xl border px-4 py-3.5 text-left transition-all duration-300 lg:w-full lg:px-5 lg:py-4 ${
                    selected
                      ? 'border-ceylon bg-ceylon text-sand shadow-elevated'
                      : 'border-ceylon/12 bg-sand text-ceylon hover:border-gold'
                  }`}
                >
                  <div className="flex items-center justify-between gap-4">
                    <div>
                      <p className="font-display text-base font-bold sm:text-lg">{room.name}</p>
                      <p
                        className={`mt-0.5 text-xs ${
                          selected ? 'text-sand/75' : 'text-charcoal-muted'
                        }`}
                      >
                        {room.bedType} · {room.sizeSqm} m²
                      </p>
                    </div>
                    <div className="text-right shrink-0">
                      <span
                        className={`block font-display text-sm font-bold sm:text-base ${
                          selected ? 'text-gold-light' : 'text-ceylon'
                        }`}
                      >
                        {formatLkr(room.priceLkr)}
                      </span>
                      <span
                        className={`block text-[10px] ${
                          selected ? 'text-sand/65' : 'text-charcoal-muted'
                        }`}
                      >
                        {t('rooms.perNight')}
                      </span>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Right: 3D Depth-Tilted Room Showcase Card */}
          <div className="lg:col-span-7">
            <div
              onMouseMove={handleStageMove}
              onMouseLeave={() => setTilt({ rx: 0, ry: 0 })}
              style={{
                transform:
                  isDesktop && !reducedMotion
                    ? `perspective(1200px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`
                    : undefined,
                transition: 'transform 0.35s cubic-bezier(0.22, 1, 0.36, 1)',
              }}
              className="overflow-hidden rounded-panel border border-ceylon/12 bg-sand shadow-elevated"
            >
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-ceylon-deep">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={`${activeRoom.id}-${photoIdx}`}
                    initial={{ opacity: 0, scale: 1.03 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.4, ease: THEME.motion.framerEase }}
                    className="h-full w-full"
                  >
                    <ImageWithFallback
                      src={activeRoom.images[photoIdx] ?? activeRoom.images[0] ?? ''}
                      alt={activeRoom.name}
                      tone="golden"
                      className="h-full w-full"
                      sizes="(max-width: 1024px) 100vw, 60vw"
                    />
                  </motion.div>
                </AnimatePresence>

                {activeRoom.badge && (
                  <span className="absolute left-4 top-4 rounded-full bg-ceylon-deep/85 px-3 py-1 text-xs font-semibold text-gold-light backdrop-blur-md">
                    {activeRoom.badge}
                  </span>
                )}

                {/* Clean angle switcher dots */}
                <div className="absolute bottom-3 left-4 flex gap-2">
                  {activeRoom.images.map((img, i) => (
                    <button
                      key={img}
                      type="button"
                      onClick={() => setPhotoIdx(i)}
                      aria-label={`View photo ${i + 1}`}
                      className={`h-2 rounded-full transition-all ${
                        i === photoIdx ? 'w-7 bg-gold-light' : 'w-2 bg-sand/55 hover:bg-sand'
                      }`}
                    />
                  ))}
                </div>
              </div>

              <div className="p-5 sm:p-7">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="font-display text-2xl font-bold text-ceylon">
                    {activeRoom.name}
                  </h3>
                  <span className="font-display text-xl font-bold text-ceylon">
                    {formatLkr(activeRoom.priceLkr)}{' '}
                    <span className="text-xs font-normal text-charcoal-muted">
                      {t('rooms.perNight')}
                    </span>
                  </span>
                </div>

                <p className="mt-2.5 text-sm leading-relaxed text-charcoal-muted">
                  {activeRoom.description}
                </p>

                <div className="mt-5 grid grid-cols-2 gap-2.5 border-y border-ceylon/10 py-3.5 text-xs font-medium text-ceylon sm:grid-cols-4">
                  <span className="flex items-center gap-1.5">
                    <Maximize2 className="h-3.5 w-3.5 text-gold-dark" />
                    {activeRoom.sizeSqm} m²
                  </span>
                  <span className="flex items-center gap-1.5">
                    <Users className="h-3.5 w-3.5 text-gold-dark" />
                    {t('rooms.maxGuests', { count: activeRoom.maxGuests })}
                  </span>
                  <span className="flex items-center gap-1.5">
                    <BedDouble className="h-3.5 w-3.5 text-gold-dark" />
                    {activeRoom.bedType}
                  </span>
                  <span className="flex items-center gap-1.5">
                    <Mountain className="h-3.5 w-3.5 text-gold-dark" />
                    {activeRoom.view}
                  </span>
                </div>

                <div className="mt-5 flex flex-col gap-2.5 sm:flex-row">
                  <a
                    href={buildWhatsAppUrl({ roomName: activeRoom.name })}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex flex-1 items-center justify-center gap-2 rounded-full bg-ceylon px-5 py-3 text-sm font-semibold text-sand transition-colors hover:bg-ceylon-light"
                  >
                    <MessageCircle className="h-4 w-4 text-gold-light" />
                    <span>{t('rooms.bookThisRoom')}</span>
                  </a>
                  <button
                    type="button"
                    onClick={() => setDetailRoom(activeRoom)}
                    className="rounded-full border border-ceylon/20 px-5 py-3 text-sm font-semibold text-ceylon transition-colors hover:bg-mist"
                  >
                    {t('rooms.viewDetails')}
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Clean Room Details Modal */}
      <Modal
        isOpen={detailRoom !== null}
        onClose={() => setDetailRoom(null)}
        title={detailRoom?.name ?? 'Room Details'}
        maxWidthClass="max-w-3xl"
      >
        {detailRoom && (
          <div className="p-6 pt-2 sm:p-8">
            <h3 className="font-display text-2xl font-bold text-ceylon sm:text-3xl">
              {detailRoom.name}
            </h3>
            <p className="mt-2 text-sm text-charcoal-muted">{detailRoom.description}</p>

            <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2">
              <div>
                <h4 className="font-display text-sm font-bold uppercase tracking-wider text-ceylon">
                  {t('rooms.features')}
                </h4>
                <ul className="mt-3 space-y-2 text-sm text-charcoal-muted">
                  {detailRoom.features.map((f) => (
                    <li key={f} className="flex items-start gap-2">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-gold-dark" />
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="rounded-2xl bg-ceylon p-5 text-sand">
                <h4 className="font-display text-sm font-bold uppercase tracking-wider text-gold-light">
                  {t('rooms.inclusions')}
                </h4>
                <ul className="mt-3 space-y-2 text-sm text-sand/90">
                  {detailRoom.inclusions.map((inc) => (
                    <li key={inc} className="flex items-start gap-2">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-gold-light" />
                      <span>{inc}</span>
                    </li>
                  ))}
                </ul>
                <a
                  href={buildWhatsAppUrl({ roomName: detailRoom.name })}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-5 flex w-full items-center justify-center gap-2 rounded-full bg-gold py-3 text-sm font-bold text-ceylon-deep transition-colors hover:bg-gold-light"
                >
                  <MessageCircle className="h-4 w-4" />
                  <span>{t('rooms.bookThisRoom')}</span>
                </a>
              </div>
            </div>
          </div>
        )}
      </Modal>
    </section>
  );
}
