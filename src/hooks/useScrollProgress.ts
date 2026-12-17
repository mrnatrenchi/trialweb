import { useEffect, useRef, useState } from 'react';

interface ScrollProgressState {
  progress: number;
  scrolled: boolean;
  headerHidden: boolean;
  showBackToTop: boolean;
}

export function useScrollProgress(): ScrollProgressState {
  const [state, setState] = useState<ScrollProgressState>({
    progress: 0,
    scrolled: false,
    headerHidden: false,
    showBackToTop: false,
  });
  const lastYRef = useRef<number>(0);

  useEffect(() => {
    let rafId = 0;

    const measure = () => {
      rafId = 0;
      const scrollY = window.scrollY;
      const maxScroll = Math.max(
        1,
        document.documentElement.scrollHeight - window.innerHeight,
      );
      const nextProgress = Math.min(100, Math.max(0, (scrollY / maxScroll) * 100));
      const delta = scrollY - lastYRef.current;

      setState((prev) => {
        let headerHidden = prev.headerHidden;
        if (scrollY <= 120) {
          headerHidden = false;
        } else if (delta > 10) {
          headerHidden = true;
        } else if (delta < -6) {
          headerHidden = false;
        }

        return {
          progress: nextProgress,
          scrolled: scrollY > 14,
          headerHidden,
          showBackToTop: scrollY > 640,
        };
      });

      lastYRef.current = scrollY;
    };

    const schedule = () => {
      if (rafId === 0) {
        rafId = window.requestAnimationFrame(measure);
      }
    };

    lastYRef.current = window.scrollY;
    measure();
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule, { passive: true });

    return () => {
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
      if (rafId !== 0) {
        window.cancelAnimationFrame(rafId);
      }
    };
  }, []);

  return state;
}
