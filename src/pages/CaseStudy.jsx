import { TechList } from '../components/ProjectDeck.jsx';
import SceneArt from '../components/SceneArt.jsx';
import TokenDemo from '../components/TokenDemo.jsx';
import { projects } from '../data/projects.js';

export default function CaseStudy({ project }) {
  const index = projects.indexOf(project);
  const next = projects[(index + 1) % projects.length];
  return (
    <article data-tone="#FBF8F3" data-nav="projects">
      <div className={`case-top ${index % 2 ? 'flip' : ''}`} style={{ '--tint': project.tint }}>
        <div className="case-text">
          <a className="link" href="/projects">
            All projects
          </a>
          <h1>{project.name}</h1>
          <p className="lede">{project.line}</p>
          <TechList items={project.tech} />
        </div>
        <div className="card-art">
          <SceneArt scene={project.scene} />
        </div>
      </div>
      <div className="section wrap two">
        <section>
          <h2>The problem</h2>
          <p className="lede">{project.problem}</p>
        </section>
        <section>
          <h2>The solution</h2>
          <p className="lede">{project.solution}</p>
        </section>
      </div>
      <div className="split">
        <section>
          <h2>The whole project</h2>
          <ul>
            {project.wholeProject.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </section>
        <section>
          <h2>My contribution</h2>
          <ul>
            {project.myWork.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </section>
      </div>
      <section className="section wrap decisions">
        <h2>{project.tokenDemo ? 'Decisions and fixes' : 'How it was built'}</h2>
        {project.decisions.map(({ title, text }) => (
          <div key={title}>
            <h3>{title}</h3>
            <p>{text}</p>
          </div>
        ))}
      </section>
      {project.tokenDemo && (
        <section className="section sand">
          <div className="wrap two middle">
            <div>
              <h2>Try refresh token rotation</h2>
              <p className="lede">
                Each refresh token works once. Using it gives you a new one and retires the old one. This is a simplified demo of the idea.
              </p>
            </div>
            <TokenDemo />
          </div>
        </section>
      )}
      <a className="next" href={`/projects/${next.slug}`}>
        <span className="wrap">
          <b>Next project</b>
          <span className="next-name">{next.name}</span>
        </span>
      </a>
    </article>
  );
}
