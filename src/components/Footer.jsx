import { projects } from '../data/projects.js';

export default function Footer() {
  return (
    <footer>
      <div className="wrap">
        <nav aria-label="All projects">
          {projects.map(({ slug, name }) => (
            <a key={slug} href={`/projects/${slug}`}>
              {name}
            </a>
          ))}
        </nav>
        <p>Pradeep S, Full Stack Developer</p>
        <p>Coimbatore, open to relocating to Bangalore</p>
      </div>
    </footer>
  );
}
