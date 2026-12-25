import { useEffect, useRef, useState } from 'react';

/** Reports whether the element is on, or close to, the screen. Used to load and pause drawings. */
export function useNear(rootMargin = '400px') {
  const ref = useRef(null);
  const [near, setNear] = useState(false);
  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => setNear(entry.isIntersecting), { rootMargin });
    observer.observe(ref.current);
    return () => observer.disconnect();
  }, [rootMargin]);
  return [ref, near];
}
