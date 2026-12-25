import { useEffect, useRef, useState } from 'react';

export const prefersCalm = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/**
 * Plays an entrance once, when the element scrolls into view.
 * Anything already on screen when React starts is left alone, so text never disappears.
 * state: "still" (no entrance), "wait" (below the screen), "in" (playing or done)
 */
export function useReveal(rootMargin = '0px 0px -12% 0px') {
  const ref = useRef(null);
  const [state, setState] = useState('still');

  useEffect(() => {
    const element = ref.current;
    if (prefersCalm() || element.getBoundingClientRect().top < window.innerHeight) return undefined;
    setState('wait');
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        setState('in');
        observer.disconnect();
      },
      { rootMargin },
    );
    observer.observe(element);
    return () => observer.disconnect();
  }, [rootMargin]);

  return [ref, state];
}
