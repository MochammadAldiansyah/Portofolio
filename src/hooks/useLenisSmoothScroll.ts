import { useEffect } from 'react';
import Lenis from 'lenis';
import 'lenis/dist/lenis.css';

let globalLenisInstance: Lenis | null = null;

export function stopLenisScroll(): void {
  if (globalLenisInstance) {
    globalLenisInstance.stop();
  }
}

export function startLenisScroll(): void {
  if (globalLenisInstance) {
    globalLenisInstance.start();
  }
}

export function useLenisSmoothScroll(respectReducedMotion = false): void {
  useEffect(() => {
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)');
    let lenis: Lenis | null = null;
    let animId = 0;

    const stop = () => {
      cancelAnimationFrame(animId);
      if (lenis) {
        lenis.destroy();
        if (globalLenisInstance === lenis) globalLenisInstance = null;
        lenis = null;
      }
    };

    const sync = () => {
      stop();
      if (respectReducedMotion && preference.matches) return;

      lenis = new Lenis({
        duration: 1.2,
        easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        orientation: 'vertical',
        gestureOrientation: 'vertical',
        smoothWheel: true,
        wheelMultiplier: 1.0,
        touchMultiplier: 1.5
      });
      globalLenisInstance = lenis;

      const raf = (time: number) => {
        lenis?.raf(time);
        animId = requestAnimationFrame(raf);
      };
      animId = requestAnimationFrame(raf);
    };

    sync();
    if (respectReducedMotion) preference.addEventListener('change', sync);
    return () => {
      if (respectReducedMotion) preference.removeEventListener('change', sync);
      stop();
    };
  }, [respectReducedMotion]);
}
