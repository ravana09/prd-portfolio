import { useEffect, useState } from 'react';
import { site } from '../data/site.js';
import { useReveal } from '../hooks/useReveal.js';
import SectionTitle from './SectionTitle.jsx';

function CountUp({ value, label }) {
  const [ref, state] = useReveal();
  const [shown, setShown] = useState(value);

  useEffect(() => {
    if (state !== 'in') return undefined;
    const start = performance.now();
    let frame = 0;
    const step = (now) => {
      const progress = Math.min(1, (now - start) / 1400);
      setShown(Math.round(value * (1 - (1 - progress) ** 3)));
      if (progress < 1) frame = requestAnimationFrame(step);
    };
    frame = requestAnimationFrame(step);
    return () => cancelAnimationFrame(frame);
  }, [state, value]);

  return (
    <div ref={ref}>
      <dt>{label}</dt>
      <dd>{shown}</dd>
    </div>
  );
}

export default function About() {
  const words = site.about.split(' ');
  return (
    <section className="section" id="about" data-tone="#FBF8F3" data-nav="about">
      <div className="wrap">
        <SectionTitle>About me</SectionTitle>
        <div className="statement">
          <p style={{ '--count': words.length }}>
            {words.map((word, i) => (
              <span key={i} style={{ '--i': i }}>
                {word}{' '}
              </span>
            ))}
          </p>
          <svg className="venn" viewBox="0 0 600 560" role="img" aria-label="Interface, APIs and data overlap to make full stack">
            <circle className="a" cx="205" cy="195" r="182" fill="#E8BBA5" />
            <circle className="b" cx="395" cy="195" r="182" fill="#C6D0BA" />
            <circle className="c" cx="300" cy="358" r="182" fill="#EBDFC4" />
            <g fontSize="31" fontWeight="700" textAnchor="middle">
              <text className="a" x="132" y="165">
                Interface
              </text>
              <text className="b" x="470" y="165">
                APIs
              </text>
              <text className="c" x="300" y="470">
                Data
              </text>
              <text className="middle serif" x="300" y="262" fontSize="34">
                Full stack
              </text>
            </g>
          </svg>
        </div>
        <dl className="numbers">
          {site.numbers.map((item) => (
            <CountUp key={item.label} {...item} />
          ))}
        </dl>
      </div>
    </section>
  );
}
