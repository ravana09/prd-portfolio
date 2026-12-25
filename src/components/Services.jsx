import { useState } from 'react';
import { services } from '../data/services.js';
import SceneArt from './SceneArt.jsx';
import SectionTitle from './SectionTitle.jsx';

export default function Services() {
  const [open, setOpen] = useState(services[0].id);
  const openWithMouse = (event, id) => {
    if (event.pointerType === 'mouse' && window.innerWidth > 899) setOpen(id);
  };
  return (
    <section className="section" id="services" data-tone="#EFE8DC" data-nav="services">
      <div className="wrap">
        <SectionTitle side="right">What I do</SectionTitle>
        <div className="panels">
          {services.map(({ id, title, text, tools, tint }) => (
            <article key={id} className={`panel ${open === id ? 'open' : ''}`} style={{ '--tint': tint }} onPointerEnter={(event) => openWithMouse(event, id)}>
              <SceneArt service={id} />
              <h3>
                <button type="button" aria-expanded={open === id} aria-controls={`service-${id}`} onClick={() => setOpen(id)}>
                  {title}
                </button>
              </h3>
              <div className="panel-text" id={`service-${id}`}>
                <p>{text}</p>
                <b>{tools}</b>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
