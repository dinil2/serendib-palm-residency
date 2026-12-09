import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { useMediaQuery } from '@/hooks/useMediaQuery';
import { useReducedMotion } from '@/hooks/useReducedMotion';

/**
 * Desktop-only custom cursor (dot + trailing ring) powered by gsap.quickTo.
 * Ring expands on interactive elements and displays "View" over gallery/room images.
 */
export function CustomCursor() {
  const isDesktop = useMediaQuery('(pointer: fine) and (min-width: 1024px)');
  const reducedMotion = useReducedMotion();
  const dotRef = useRef<HTMLDivElement | null>(null);
  const ringRef = useRef<HTMLDivElement | null>(null);
  const [cursorMode, setCursorMode] = useState<'default' | 'pointer' | 'view'>('default');
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (!isDesktop || reducedMotion) {
      document.body.classList.remove('custom-cursor-active');
      return;
    }

    document.body.classList.add('custom-cursor-active');
    const dot = dotRef.current;
    const ring = ringRef.current;
    if (!dot || !ring) return;

    const moveDotX = gsap.quickTo(dot, 'x', { duration: 0.14, ease: 'power3.out' });
    const moveDotY = gsap.quickTo(dot, 'y', { duration: 0.14, ease: 'power3.out' });
    const moveRingX = gsap.quickTo(ring, 'x', { duration: 0.35, ease: 'power3.out' });
    const moveRingY = gsap.quickTo(ring, 'y', { duration: 0.35, ease: 'power3.out' });

    const onMove = (e: MouseEvent) => {
      setVisible(true);
      moveDotX(e.clientX);
      moveDotY(e.clientY);
      moveRingX(e.clientX);
      moveRingY(e.clientY);

      const target = e.target as HTMLElement | null;
      const viewTarget = target?.closest('[data-cursor="view"]');
      if (viewTarget) {
        setCursorMode('view');
        return;
      }
      const interactive = target?.closest('a, button, input, select, textarea, [data-cursor="pointer"]');
      if (interactive) {
        setCursorMode('pointer');
        return;
      }
      setCursorMode('default');
    };

    const onLeave = () => setVisible(false);

    window.addEventListener('mousemove', onMove, { passive: true });
    document.addEventListener('mouseleave', onLeave);

    return () => {
      document.body.classList.remove('custom-cursor-active');
      window.removeEventListener('mousemove', onMove);
      document.removeEventListener('mouseleave', onLeave);
    };
  }, [isDesktop, reducedMotion]);

  if (!isDesktop || reducedMotion) return null;

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-[110]">
      <div
        ref={dotRef}
        className={`fixed left-0 top-0 -ml-1 -mt-1 h-2 w-2 rounded-full bg-gold transition-opacity duration-200 ${
          visible && cursorMode !== 'view' ? 'opacity-100' : 'opacity-0'
        }`}
      />
      <div
        ref={ringRef}
        className={`fixed left-0 top-0 flex items-center justify-center rounded-full border transition-all duration-300 ease-luxury ${
          visible ? 'opacity-100' : 'opacity-0'
        } ${
          cursorMode === 'view'
            ? '-ml-9 -mt-9 h-[72px] w-[72px] border-gold bg-ceylon-deep/85 text-[11px] font-semibold uppercase tracking-[0.18em] text-gold-light backdrop-blur-sm'
            : cursorMode === 'pointer'
              ? '-ml-6 -mt-6 h-12 w-12 border-gold bg-gold/12'
              : '-ml-4 -mt-4 h-8 w-8 border-gold/65'
        }`}
      >
        {cursorMode === 'view' ? 'View' : null}
      </div>
    </div>
  );
}
