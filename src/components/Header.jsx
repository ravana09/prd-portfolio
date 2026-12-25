import { usePageScroll } from '../hooks/usePageScroll.js';

const links = [
  { nav: 'home', label: 'Home', href: '/', phone: true },
  { nav: 'about', label: 'About', href: '/#about', desktop: true },
  { nav: 'services', label: 'Services', href: '/#services', desktop: true },
  { nav: 'projects', label: 'Projects', href: '/#projects' },
  { nav: 'skills', label: 'Skills', href: '/#skills' },
  { nav: 'experience', label: 'Experience', href: '/#experience' },
  { nav: 'contact', label: 'Contact', href: '#contact' },
];

export default function Header({ route }) {
  const active = usePageScroll(route.page === 'home' ? 'home' : route.page === 'resume' ? '' : 'projects');
  return (
    <header>
      <div className="wrap">
        <a className="logo" href="/" aria-label="PRD, home">
          PRD
        </a>
        <nav aria-label="Main">
          {links.map(({ nav, label, href, phone, desktop }) => (
            <a key={nav} href={href} className={phone ? 'phone-only' : desktop ? 'desktop-only' : undefined} aria-current={active === nav ? 'true' : undefined}>
              {label}
            </a>
          ))}
        </nav>
        <a className="resume-link" href="/resume" aria-current={route.page === 'resume' ? 'page' : undefined}>
          Resume
        </a>
      </div>
      <div className="progress" />
    </header>
  );
}
