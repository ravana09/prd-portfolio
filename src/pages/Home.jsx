import About from '../components/About.jsx';
import Certificates from '../components/Certificates.jsx';
import Experience from '../components/Experience.jsx';
import Hero from '../components/Hero.jsx';
import ProjectDeck from '../components/ProjectDeck.jsx';
import SectionTitle from '../components/SectionTitle.jsx';
import Services from '../components/Services.jsx';
import Skills from '../components/Skills.jsx';
import TechStrip from '../components/TechStrip.jsx';
import Websites from '../components/Websites.jsx';
import { projects } from '../data/projects.js';

export default function Home() {
  return (
    <>
      <Hero />
      <TechStrip />
      <About />
      <Services />
      <section id="projects" data-tone="#FBF8F3" data-nav="projects">
        <div className="wrap deck-head">
          <SectionTitle side="centre">Projects</SectionTitle>
          <p className="lede under-title centre">Client screens stay private, so each drawing shows how the system works.</p>
        </div>
        <ProjectDeck projects={projects.slice(0, 3)} />
        <p className="see-all">
          <a className="button" href="/projects">
            See all {projects.length} projects
          </a>
        </p>
      </section>
      <Skills />
      <Experience />
      <Certificates />
      <Websites />
    </>
  );
}
