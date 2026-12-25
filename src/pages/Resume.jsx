import { learning } from '../data/career.js';
import { resume } from '../data/resume.js';
import { site } from '../data/site.js';

export default function Resume() {
  return (
    <div className="wrap" data-tone="#FBF8F3">
      <article className="resume">
        <h1>{site.name}</h1>
        <p className="lede">{resume.headline}</p>
        <p className="resume-links">
          <a href={`mailto:${site.email}`}>{site.email}</a>
          <a href={site.linkedin}>{site.linkedin.replace('https://www.', '')}</a>
          {site.github && <a href={site.github}>{site.github.replace('https://', '')}</a>}
        </p>
        <a className="button no-print" href={site.resumeFile} download>
          Download PDF
        </a>
        <h2>Summary</h2>
        <p>{resume.summary}</p>
        <h2>Experience</h2>
        {resume.experience.map(({ title, period, points }) => (
          <section key={title}>
            <h3>{title}</h3>
            <p className="period">{period}</p>
            {points.length > 0 && (
              <ul>
                {points.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
            )}
          </section>
        ))}
        <h2>Projects</h2>
        {resume.projects.map(([name, text]) => (
          <section key={name}>
            <h3>{name}</h3>
            <p>{text}</p>
          </section>
        ))}
        <h2>Skills</h2>
        <dl>
          {resume.skills.map(([group, list]) => (
            <div key={group}>
              <dt>{group}</dt>
              <dd>{list}</dd>
            </div>
          ))}
        </dl>
        <h2>Education and certificates</h2>
        <ul>
          {learning.map(({ title, from, status }) => (
            <li key={title}>
              {title}, {from} ({status.toLowerCase()})
            </li>
          ))}
        </ul>
        <h2>Languages</h2>
        <p>{resume.languages}</p>
      </article>
    </div>
  );
}
