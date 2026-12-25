import { useEffect, useRef, useState } from 'react';
import { jobs } from '../data/career.js';
import SectionTitle from './SectionTitle.jsx';

export default function Experience() {
  const [active, setActive] = useState(0);
  const list = useRef(null);

  useEffect(() => {
    const items = [...list.current.children];
    const observer = new IntersectionObserver((entries) => entries.forEach((entry) => entry.isIntersecting && setActive(items.indexOf(entry.target))), {
      rootMargin: '-50% 0px -49% 0px',
    });
    items.forEach((item) => observer.observe(item));
    return () => observer.disconnect();
  }, []);

  return (
    <section className="section" id="experience" data-tone="#FBF8F3" data-nav="experience">
      <div className="wrap">
        <SectionTitle side="right">Experience</SectionTitle>
        <p className="lede under-title right">From health inspector to full stack developer.</p>
        <div className="trip">
          <div className="year" aria-hidden="true">
            202
            <span className="reel" style={{ '--digit': jobs[active].year % 10 }}>
              {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map((digit) => (
                <i key={digit}>{digit}</i>
              ))}
            </span>
          </div>
          <ol ref={list}>
            {jobs.map(({ title, place, period, text }, i) => (
              <li key={title} className={i === active ? 'now' : undefined}>
                <p className="period">{period}</p>
                <h3>{title}</h3>
                <p>
                  <b>{place}</b>
                </p>
                {text && <p>{text}</p>}
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
