import Contact from './components/Contact.jsx';
import Footer from './components/Footer.jsx';
import Header from './components/Header.jsx';
import CaseStudy from './pages/CaseStudy.jsx';
import Home from './pages/Home.jsx';
import NotFound from './pages/NotFound.jsx';
import Projects from './pages/Projects.jsx';
import Resume from './pages/Resume.jsx';

const pages = { home: Home, projects: Projects, case: CaseStudy, resume: Resume, notFound: NotFound };

export default function App({ route }) {
  const Page = pages[route.page];
  return (
    <>
      <a className="skip" href="#main">
        Skip to content
      </a>
      <Header route={route} />
      <main id="main" tabIndex={-1}>
        <Page project={route.project} />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
