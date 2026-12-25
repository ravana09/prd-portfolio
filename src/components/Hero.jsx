import { useEffect, useRef, useState } from 'react';
import { site } from '../data/site.js';
import { prefersCalm } from '../hooks/useReveal.js';
import Picture from './Picture.jsx';
import PortraitCanvas from './PortraitCanvas.jsx';

const modes = [
  { id: 'photo', label: 'Photo', tone: '#F0D9CB' },
  { id: 'dots', label: 'Dots', tone: '#F3E6CF' },
  { id: 'code', label: 'Code', tone: '#EFE8DC' },
  { id: 'lines', label: 'Lines', tone: '#DFE5D8' },
];
const STEP_MS = 5200;

export default function Hero() {
  const [index, setIndex] = useState(0);
  const [previous, setPrevious] = useState(0);
  const [auto, setAuto] = useState(false);
  const [used, setUsed] = useState(false);
  const section = useRef(null);
  const mode = modes[index];

  const show = (next) => {
    setUsed(true);
    setPrevious(index);
    setIndex(next);
  };

  // The styles only start changing once the page has settled, and never on data saver or reduced motion.
  useEffect(() => {
    if (prefersCalm() || navigator.connection?.saveData) return undefined;
    const timer = setTimeout(() => setAuto(true), 2500);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (!auto) return undefined;
    const timer = setInterval(() => {
      const onScreen = section.current.getBoundingClientRect().bottom > 100;
      if (onScreen && !document.hidden) show((index + 1) % modes.length);
    }, STEP_MS);
    return () => clearInterval(timer);
  }, [auto, index]);

  useEffect(() => {
    window.dispatchEvent(new Event('tonechange'));
  }, [index]);

  return (
    <section
      ref={section}
      className={`hero ${mode.id} ${auto ? 'auto' : ''}`}
      id="home"
      data-tone={mode.tone}
      data-nav="home"
      style={{ '--from': modes[previous].tone, '--to': mode.tone }}
    >
      <h1>
        <span className="serif">Building Digital Experiences.</span> <span className="sans">Engineering Scalable Solutions.</span>
      </h1>
      <div className="stage">
        <div className="spread" key={mode.id} />
        <div className="figure">
          <Picture
            name="pradeep"
            widths={[480, 800, 1600]}
            width="1600"
            height="1600"
            sizes="(max-width: 800px) 76vw, 86vh"
            alt="Portrait of Pradeep S in a white shirt"
            fetchPriority="high"
          />
          {used && <PortraitCanvas mode={mode.id} ink="#5B6752" />}
        </div>
        <p className="name" aria-hidden="true">
          {[...'PRADEEP'].map((letter, i) => (
            <span key={i} style={{ '--i': i }}>
              {letter}
            </span>
          ))}
        </p>
      </div>
      <div className="badge" role="img" aria-label="2+ years of experience">
        <svg viewBox="0 0 200 200" aria-hidden="true">
          <g className="spin">
            <path id="ring" d="M26 100a74 74 0 1 1 148 0a74 74 0 1 1 -148 0" fill="none" />
            <text fontSize="21" fontWeight="600">
              <textPath href="#ring" textLength="455">
                Years of experience ◆ Full stack developer ◆{' '}
              </textPath>
            </text>
          </g>
          <text className="serif" x="100" y="122" textAnchor="middle" fontSize="66">
            2+
          </text>
        </svg>
      </div>
      <div className="intro">
        <p>{site.intro}</p>
        <a className="button" href="#projects">
          Explore My Work
        </a>
        <div className="intro-links">
          <a className="link" href={site.resumeFile} download>
            Download Resume
          </a>
          <a className="link" href="#contact">
            Let&apos;s Connect
          </a>
        </div>
      </div>
      <div className="hero-foot">
        <p>Coimbatore, India</p>
        <p className="status">Available for new opportunities</p>
        <div className="modes" role="group" aria-label="Portrait style">
          {modes.map(({ id, label }, i) => (
            <button
              key={id}
              type="button"
              aria-pressed={i === index}
              onClick={() => {
                setAuto(false);
                show(i);
              }}
            >
              {label}
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
