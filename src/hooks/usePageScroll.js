import { useEffect, useState } from 'react';

/**
 * One scroll listener for the whole page. It eases the page colour from section to section
 * (data-tone) and returns the name of the menu item for the section on screen (data-nav).
 */
export function usePageScroll(initial) {
  const [active, setActive] = useState(initial);

  useEffect(() => {
    const sections = [...document.querySelectorAll('[data-tone]')];
    let frame = 0;
    const read = () => {
      frame = 0;
      const line = window.innerHeight * 0.55;
      const current = sections.findLast((section) => section.getBoundingClientRect().top < line) ?? sections[0];
      if (!current) return;
      document.body.style.setProperty('--tone', current.dataset.tone);
      setActive(current.dataset.nav ?? '');
    };
    const schedule = () => {
      frame ||= requestAnimationFrame(read);
    };
    document.documentElement.classList.add('toned');
    read();
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
    window.addEventListener('tonechange', schedule);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
      window.removeEventListener('tonechange', schedule);
    };
  }, []);

  return active;
}
