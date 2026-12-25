import { useEffect, useRef } from 'react';
import { prefersCalm } from '../hooks/useReveal.js';

/** Canvas portrait in the style "dots", "code" or "lines" ("photo" draws nothing). */
export default function PortraitCanvas({ mode, ink }) {
  const canvas = useRef(null);
  const portrait = useRef(null);
  const wanted = useRef(mode);

  useEffect(() => {
    let cancelled = false;
    import('../lib/portraitRenderer.js').then(({ createPortrait }) => {
      if (cancelled) return;
      portrait.current = createPortrait(canvas.current, { mode: 'photo', ink, calm: prefersCalm() });
      portrait.current.setMode(wanted.current);
    });
    return () => {
      cancelled = true;
      portrait.current?.destroy();
      portrait.current = null;
    };
  }, [ink]);

  useEffect(() => {
    wanted.current = mode;
    portrait.current?.setMode(mode);
  }, [mode]);

  return <canvas ref={canvas} aria-hidden="true" />;
}
