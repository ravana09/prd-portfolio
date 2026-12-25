import ProjectDeck from '../components/ProjectDeck.jsx';
import SectionTitle from '../components/SectionTitle.jsx';
import { projects } from '../data/projects.js';

export default function Projects() {
  return (
    <section data-tone="#FBF8F3" data-nav="projects">
      <div className="wrap deck-head">
        <SectionTitle as="h1" side="centre">
          Projects
        </SectionTitle>
        <p className="lede under-title centre">Client screens stay private, so each drawing shows how the system works.</p>
      </div>
      <ProjectDeck projects={projects} />
    </section>
  );
}
