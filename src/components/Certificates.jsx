import { learning } from '../data/career.js';
import SectionTitle from './SectionTitle.jsx';

export default function Certificates() {
  return (
    <section className="section" id="certificates" data-tone="#EFE8DC" data-nav="experience">
      <div className="wrap">
        <SectionTitle side="centre">Certificates</SectionTitle>
        <ul className="learning">
          {learning.map(({ title, from, status }) => (
            <li key={title}>
              <h3>{title}</h3>
              <p>{from}</p>
              <b>{status}</b>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
