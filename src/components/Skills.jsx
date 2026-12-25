import { useCallback, useLayoutEffect, useRef, useState } from 'react';
import { projects } from '../data/projects.js';
import { skillGroups, skillUsage } from '../data/skills.js';
import SectionTitle from './SectionTitle.jsx';

/** Pick a skill and a line runs to every project that used it. */
export default function Skills() {
  const [picked, setPicked] = useState('Node.js');
  const [paths, setPaths] = useState([]);
  const board = useRef(null);
  const uses = skillUsage[picked];

  const measure = useCallback(() => {
    const area = board.current.getBoundingClientRect();
    const from = board.current.querySelector('[aria-pressed="true"]').getBoundingClientRect();
    const edge = board.current.querySelector('dl').getBoundingClientRect().right - area.x + 10;
    const startX = from.x - area.x + from.width / 2;
    const base = from.bottom - area.y + 4;
    setPaths(
      [...board.current.querySelectorAll('.used')].map((target) => {
        const box = target.getBoundingClientRect();
        const x = box.x - area.x;
        const y = box.y - area.y + box.height / 2;
        const middle = edge + (x - edge) * 0.5;
        return `M${startX} ${base - 4}V${base}H${edge - 14}C${middle} ${base},${middle} ${y},${x} ${y}`;
      }),
    );
  }, []);

  useLayoutEffect(measure, [picked, measure]);
  useLayoutEffect(() => {
    const observer = new ResizeObserver(measure);
    observer.observe(board.current);
    return () => observer.disconnect();
  }, [measure]);

  return (
    <section className="section" id="skills" data-tone="#E8ECE3" data-nav="skills">
      <div className="wrap">
        <SectionTitle>Skills</SectionTitle>
        <p className="lede under-title">Pick a skill and follow the wire to where I used it.</p>
        <div className="board" ref={board}>
          <dl>
            {Object.entries(skillGroups).map(([group, skills]) => (
              <div key={group}>
                <dt>{group}</dt>
                <dd>
                  {skills.map((skill) =>
                    skillUsage[skill] ? (
                      <button key={skill} type="button" aria-pressed={skill === picked} onClick={() => setPicked(skill)}>
                        {skill}
                      </button>
                    ) : (
                      <span key={skill}>{skill}</span>
                    ),
                  )}
                </dd>
              </div>
            ))}
          </dl>
          <ul aria-live="polite" aria-label={`Projects that used ${picked}`}>
            {projects.map(({ slug, short }) => (
              <li key={slug} className={uses[slug] ? 'used' : undefined}>
                <b>{short}</b>
                <span>{uses[slug]}</span>
              </li>
            ))}
          </ul>
          <svg aria-hidden="true">
            {paths.map((d, i) => (
              <path key={`${picked}-${i}`} d={d} pathLength="1" />
            ))}
          </svg>
        </div>
      </div>
    </section>
  );
}
