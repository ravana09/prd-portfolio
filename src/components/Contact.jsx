import { useEffect, useState } from 'react';
import { site } from '../data/site.js';
import { useNear } from '../hooks/useNear.js';
import ContactForm from './ContactForm.jsx';
import PortraitCanvas from './PortraitCanvas.jsx';
import SectionTitle from './SectionTitle.jsx';

function LocalTime() {
  const [time, setTime] = useState('');
  useEffect(() => {
    const format = new Intl.DateTimeFormat('en-IN', { timeZone: 'Asia/Kolkata', hour: 'numeric', minute: '2-digit' });
    const update = () => setTime(format.format(new Date()));
    update();
    const timer = setInterval(update, 15000);
    return () => clearInterval(timer);
  }, []);
  return <p className="time">{time ? `It's ${time} in ${site.city}` : `Based in ${site.city}`}</p>;
}

export default function Contact() {
  const [figure, near] = useNear('300px');
  const [seen, setSeen] = useState(false);
  const [copied, setCopied] = useState('Copy email');

  useEffect(() => {
    if (near) setSeen(true);
  }, [near]);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(site.email);
      setCopied('Copied');
      setTimeout(() => setCopied('Copy email'), 2500);
    } catch {
      setCopied('Select it above');
    }
  };

  return (
    <section className="section contact" id="contact" aria-label="Contact" data-tone="#F0D9CB" data-nav="contact">
      <div className="wrap">
        <SectionTitle side="centre">{"Let's talk"}</SectionTitle>
        <div className="contact-grid">
          <div>
            <a className="email" href={`mailto:${site.email}`}>
              {site.email}
            </a>
            <div className="row">
              <button className="button" type="button" onClick={copy} aria-live="polite">
                {copied}
              </button>
              <a className="button outline" href={site.linkedin} target="_blank" rel="noopener">
                LinkedIn
              </a>
              {site.github && (
                <a className="button outline" href={site.github} target="_blank" rel="noopener">
                  GitHub
                </a>
              )}
              <a className="button outline" href={site.resumeFile} download>
                Resume PDF
              </a>
            </div>
            <LocalTime />
            <div className="contact-figure" ref={figure}>
              {seen && <PortraitCanvas mode="lines" ink="#A9573B" />}
            </div>
          </div>
          <ContactForm />
        </div>
      </div>
    </section>
  );
}
