import { useEffect, type RefObject } from 'react';

/**
 * While the hero scrolls away, the photograph drifts down and the featured
 * project card drifts up a little, mapped directly to scroll progress.
 */
export function useHeroParallax(
  hero: RefObject<HTMLElement>,
  art: RefObject<HTMLElement>,
  card: RefObject<HTMLElement>,
) {
  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
    let frame = 0;

    const update = () => {
      frame = 0;
      const section = hero.current;
      if (!section || !art.current || !card.current) return;
      const progress = Math.min(1, Math.max(0, -section.getBoundingClientRect().top / section.offsetHeight));
      art.current.style.translate = reduced.matches ? 'none' : `0 ${progress * 28}px`;
      card.current.style.translate = reduced.matches ? 'none' : `0 ${progress * -14}px`;
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
    reduced.addEventListener('change', schedule);
    update();
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
      reduced.removeEventListener('change', schedule);
    };
  }, [hero, art, card]);
}
