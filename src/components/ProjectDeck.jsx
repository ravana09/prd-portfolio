import SceneArt from './SceneArt.jsx';

const layouts = ['at-left', 'at-right', 'at-centre'];

/** Full-width project cards that slide over each other. The layout takes turns: left, right, centre. */
export default function ProjectDeck({ projects }) {
  const scope = projects.map((_, i) => `--card-${i}`).join(', ');
  return (
    <div className="deck" style={{ timelineScope: scope }}>
      {projects.map((project, i) => (
        <article
          key={project.slug}
          className={`card ${layouts[i % 3]}`}
          style={{ '--tint': project.tint, viewTimelineName: `--card-${i}`, animationTimeline: i < projects.length - 1 ? `--card-${i + 1}` : undefined }}
        >
          <div className="card-text">
            <h3>{project.name}</h3>
            <p className="lede">{project.line}</p>
            <TechList items={project.tech} />
            <div className="mine">
              <b>What I built</b>
              <p>{project.contribution}</p>
              <a className="link" href={`/projects/${project.slug}`} aria-label={`Open case study: ${project.name}`}>
                Open case study
              </a>
            </div>
          </div>
          <div className="card-art">
            <SceneArt scene={project.scene} />
          </div>
        </article>
      ))}
    </div>
  );
}

export function TechList({ items }) {
  return (
    <ul className="tech" aria-label="Technologies">
      {items.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  );
}
