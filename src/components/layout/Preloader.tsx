import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { hotelConfig } from '@/config/hotel.config';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { THEME } from '@/config/theme';

const SESSION_KEY = 'serendib-preloader-seen';

interface PreloaderProps {
  onComplete: () => void;
}

/**
 * 2.2-second editorial preloader: SVG palm & lotus emblem draws itself on Deep Ceylon Green,
 * then splits vertically and lifts away to reveal the hero. Skipped on repeat visits in a session.
 */
export function Preloader({ onComplete }: PreloaderProps) {
  const reducedMotion = useReducedMotion();
  const [visible, setVisible] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    try {
      return window.sessionStorage.getItem(SESSION_KEY) !== '1';
    } catch {
      return false;
    }
  });
  const [splitting, setSplitting] = useState(false);

  useEffect(() => {
    if (!visible || reducedMotion) {
      setVisible(false);
      onComplete();
      return;
    }

    const splitTimer = window.setTimeout(() => {
      setSplitting(true);
    }, 1500);

    const doneTimer = window.setTimeout(() => {
      try {
        window.sessionStorage.setItem(SESSION_KEY, '1');
      } catch {
        // Ignore storage errors
      }
      setVisible(false);
      onComplete();
    }, 2350);

    return () => {
      window.clearTimeout(splitTimer);
      window.clearTimeout(doneTimer);
    };
  }, [visible, reducedMotion, onComplete]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="preloader"
          className="fixed inset-0 z-[120] overflow-hidden pointer-events-auto"
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          aria-hidden="true"
        >
          {/* Top split curtain */}
          <motion.div
            animate={splitting ? { y: '-100%' } : { y: '0%' }}
            transition={{ duration: 0.85, ease: THEME.motion.framerEase }}
            className="absolute inset-x-0 top-0 h-1/2 bg-ceylon-deep"
          />
          {/* Bottom split curtain */}
          <motion.div
            animate={splitting ? { y: '100%' } : { y: '0%' }}
            transition={{ duration: 0.85, ease: THEME.motion.framerEase }}
            className="absolute inset-x-0 bottom-0 h-1/2 bg-ceylon-deep"
          />

          {/* Centered SVG logo-mark stroke draw */}
          <motion.div
            animate={splitting ? { opacity: 0, scale: 0.96 } : { opacity: 1, scale: 1 }}
            transition={{ duration: 0.45, ease: THEME.motion.framerEase }}
            className="relative z-10 flex h-full flex-col items-center justify-center px-6 text-center"
          >
            <svg
              width="78"
              height="78"
              viewBox="0 0 80 80"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="mb-5"
            >
              <motion.circle
                cx="40"
                cy="40"
                r="34"
                stroke={THEME.colors.gold}
                strokeWidth="1.2"
                initial={{ pathLength: 0, opacity: 0.4 }}
                animate={{ pathLength: 1, opacity: 1 }}
                transition={{ duration: 1.15, ease: THEME.motion.framerEase }}
              />
              <motion.path
                d="M40 16C34 28 33 39 40 52C47 39 46 28 40 16Z"
                stroke={THEME.colors.goldLight}
                strokeWidth="1.4"
                strokeLinejoin="round"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 1.1, delay: 0.15, ease: THEME.motion.framerEase }}
              />
              <motion.path
                d="M40 52C31 46 24 38 20 29C29 33 35 40 40 52Z"
                stroke={THEME.colors.gold}
                strokeWidth="1.3"
                strokeLinejoin="round"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 1.0, delay: 0.25, ease: THEME.motion.framerEase }}
              />
              <motion.path
                d="M40 52C49 46 56 38 60 29C51 33 45 40 40 52Z"
                stroke={THEME.colors.gold}
                strokeWidth="1.3"
                strokeLinejoin="round"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 1.0, delay: 0.25, ease: THEME.motion.framerEase }}
              />
              <motion.path
                d="M22 59H58"
                stroke={THEME.colors.goldLight}
                strokeWidth="1.2"
                strokeLinecap="round"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 0.8, delay: 0.45, ease: THEME.motion.framerEase }}
              />
            </svg>

            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.35, ease: THEME.motion.framerEase }}
              className="font-serif text-2xl sm:text-3xl tracking-wide text-sand"
            >
              {hotelConfig.identity.name}
            </motion.p>
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.75 }}
              transition={{ duration: 0.6, delay: 0.55 }}
              className="mt-1.5 text-[11px] uppercase tracking-[0.28em] text-gold-light"
            >
              {hotelConfig.identity.city} · {hotelConfig.identity.country}
            </motion.p>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
