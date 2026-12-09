import { useEffect, useState } from 'react';
import { useReducedMotion } from './useReducedMotion';
import { useMediaQuery } from './useMediaQuery';

export interface ParallaxOffset {
  x: number; // normalized -1 to 1
  y: number; // normalized -1 to 1
}

/**
 * Tracks subtle normalized pointer movement on desktop.
 * Automatically disabled on touch devices and when prefers-reduced-motion is enabled.
 */
export function useMouseParallax(enabled = true): ParallaxOffset {
  const reducedMotion = useReducedMotion();
  const isDesktop = useMediaQuery('(pointer: fine) and (min-width: 1024px)');
  const [offset, setOffset] = useState<ParallaxOffset>({ x: 0, y: 0 });

  useEffect(() => {
    if (!enabled || reducedMotion || !isDesktop) {
      setOffset({ x: 0, y: 0 });
      return;
    }

    let frameId = 0;
    const handleMove = (event: MouseEvent) => {
      const nx = (event.clientX / window.innerWidth) * 2 - 1;
      const ny = (event.clientY / window.innerHeight) * 2 - 1;
      cancelAnimationFrame(frameId);
      frameId = requestAnimationFrame(() => {
        setOffset({ x: nx, y: ny });
      });
    };

    window.addEventListener('mousemove', handleMove, { passive: true });
    return () => {
      cancelAnimationFrame(frameId);
      window.removeEventListener('mousemove', handleMove);
    };
  }, [enabled, reducedMotion, isDesktop]);

  return offset;
}
