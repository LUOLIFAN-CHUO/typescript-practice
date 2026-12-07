import { useEffect, useRef, useState } from 'react';

/**
 * One-shot reveal. Spread `ref` and `data-reveal` onto an element: it starts
 * as "pending" (its hidden start state lives in CSS) and becomes "done" the
 * first time `threshold` of it is on screen. Without IntersectionObserver the
 * element is shown straight away.
 */
export function useRevealOnce<T extends Element>(threshold: number) {
  const ref = useRef<T>(null);
  const [revealed, setRevealed] = useState(() => typeof IntersectionObserver === 'undefined');

  useEffect(() => {
    const element = ref.current;
    if (revealed || !element) return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) setRevealed(true);
      },
      { threshold },
    );
    observer.observe(element);
    return () => observer.disconnect();
  }, [revealed, threshold]);

  return { ref, 'data-reveal': revealed ? 'done' : 'pending' } as const;
}
