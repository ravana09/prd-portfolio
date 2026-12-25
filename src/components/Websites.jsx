import { site } from '../data/site.js';
import Picture from './Picture.jsx';
import SectionTitle from './SectionTitle.jsx';

export default function Websites() {
  return (
    <section className="websites" id="websites" data-tone="#DFE5D8" data-nav="projects">
      <div className="rail">
        <div className="hold">
          <div className="wrap">
            <SectionTitle>Websites</SectionTitle>
          </div>
          <div className="track" tabIndex={0} role="group" aria-label="Website previews">
            {site.websites.map(({ id, name, url, text }) => (
              <a key={id} href={url} target="_blank" rel="noopener">
                <div className="shot">
                  <Picture
                    name={id}
                    widths={[640, 1120]}
                    width="1120"
                    height="700"
                    sizes="(max-width: 800px) 84vw, 760px"
                    alt={`${name} home page`}
                    loading="lazy"
                  />
                </div>
                <h3>{name}</h3>
                <p>{text}</p>
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
