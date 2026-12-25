import { useEffect, useState } from 'react';
import { useNear } from '../hooks/useNear.js';
import { prefersCalm } from '../hooks/useReveal.js';

/** One animated project or service drawing. Its code loads when the drawing is close to the screen. */
export default function SceneArt({ scene, service, className = '' }) {
  const [ref, near] = useNear();
  const [markup, setMarkup] = useState('');

  useEffect(() => {
    if (!near || markup) return;
    import('../lib/scenes.js').then(({ scenes, serviceArt }) => setMarkup(scene ? scenes[scene]() : serviceArt[service]));
  }, [near, markup, scene, service]);

  useEffect(() => {
    if (markup && prefersCalm()) ref.current.querySelector('svg')?.pauseAnimations?.();
  }, [markup, ref]);

  return <div ref={ref} className={`art ${near ? '' : 'resting'} ${className}`} dangerouslySetInnerHTML={{ __html: markup }} />;
}
