import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUp } from 'lucide-react';
import { scrollToTarget } from '@/hooks/useLenis';

export function BackToTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 650);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.button
          type="button"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 12 }}
          transition={{ duration: 0.28 }}
          onClick={() => scrollToTarget(0, 0)}
          aria-label="Back to top"
          data-cursor="pointer"
          className="fixed bottom-20 right-4 md:bottom-20 md:right-6 z-[68] flex h-11 w-11 items-center justify-center rounded-full border border-gold/40 bg-ceylon-deep/90 text-gold-light shadow-soft backdrop-blur-md transition-colors hover:bg-gold hover:text-ceylon-deep"
        >
          <ArrowUp className="h-4 w-4" />
        </motion.button>
      )}
    </AnimatePresence>
  );
}
