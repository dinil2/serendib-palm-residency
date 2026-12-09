import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

/**
 * Runs GSAP animations safely inside `gsap.context()` scoped to a container ref
 * and guarantees cleanup with `ctx.revert()` on unmount or dependency change.
 */
export function useGsapContext(
  setup: (context: gsap.Context) => void,
  deps: readonly unknown[] = []
) {
  const scopeRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!scopeRef.current) return;
    const ctx = gsap.context(setup, scopeRef.current);
    return () => {
      ctx.revert();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);

  return scopeRef;
}
