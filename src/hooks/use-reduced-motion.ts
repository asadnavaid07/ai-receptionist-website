import { useEffect, useState } from "react";

/**
 * Hook to check if user prefers reduced motion
 * Returns true if user has enabled "reduce motion" accessibility setting
 */
export function useReducedMotion(): boolean {
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    setPrefersReducedMotion(mediaQuery.matches);

    const listener = (e: MediaQueryListEvent) => {
      setPrefersReducedMotion(e.matches);
    };

    mediaQuery.addEventListener("change", listener);
    return () => mediaQuery.removeEventListener("change", listener);
  }, []);

  return prefersReducedMotion;
}

/**
 * Hook to detect if device is mobile
 * Returns true on mobile devices to disable heavy animations
 */
export function useIsMobile(): boolean {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(max-width: 768px)");
    setIsMobile(mediaQuery.matches);

    const listener = (e: MediaQueryListEvent) => {
      setIsMobile(e.matches);
    };

    mediaQuery.addEventListener("change", listener);
    return () => mediaQuery.removeEventListener("change", listener);
  }, []);

  return isMobile;
}

/**
 * Hook that combines both reduced motion and mobile detection
 * Returns true if animations should be disabled
 */
export function useShouldReduceAnimations(): boolean {
  const prefersReducedMotion = useReducedMotion();
  const isMobile = useIsMobile();
  return prefersReducedMotion || isMobile;
}
