import { useEffect, useRef } from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useReducedMotion } from './useReducedMotion';
import { useMediaQuery } from './useMediaQuery';

gsap.registerPlugin(ScrollTrigger);

let activeLenis: Lenis | null = null;

/**
 * Smoothly scrolls to a CSS selector or Y offset using Lenis when active,
 * falling back to native smooth scrolling when reduced motion is preferred.
 */
export function scrollToTarget(target: string | number, offset = -84): void {
  if (activeLenis) {
    activeLenis.scrollTo(target, { offset, duration: 0.9 });
    return;
  }
  if (typeof target === 'number') {
    window.scrollTo({ top: target, behavior: 'smooth' });
    return;
  }
  const el = document.querySelector(target);
  if (el) {
    const top = el.getBoundingClientRect().top + window.scrollY + offset;
    window.scrollTo({ top, behavior: 'smooth' });
  }
}

/**
 * Initializes responsive Lenis smooth scrolling synced with GSAP ScrollTrigger.
 * Uses native touch scrolling on mobile/touch devices and snappy lerp on desktop
 * so scrolling never feels heavy or stuck.
 */
export function useLenis(): void {
  const reducedMotion = useReducedMotion();
  const isTouch = useMediaQuery('(pointer: coarse)');
  const lenisRef = useRef<Lenis | null>(null);

  useEffect(() => {
    if (reducedMotion || isTouch) {
      activeLenis = null;
      return;
    }

    const lenis = new Lenis({
      lerp: 0.14,
      smoothWheel: true,
      wheelMultiplier: 1.15,
      syncTouch: false,
    });

    lenisRef.current = lenis;
    activeLenis = lenis;

    lenis.on('scroll', ScrollTrigger.update);

    const tick = (time: number) => {
      lenis.raf(time * 1000);
    };

    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    // Refresh ScrollTrigger once layout & fonts settle
    const refreshTimer = window.setTimeout(() => {
      ScrollTrigger.refresh();
    }, 400);

    return () => {
      window.clearTimeout(refreshTimer);
      gsap.ticker.remove(tick);
      lenis.destroy();
      lenisRef.current = null;
      activeLenis = null;
    };
  }, [reducedMotion, isTouch]);
}
