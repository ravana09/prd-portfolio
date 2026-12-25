import { stripSkills } from '../data/skills.js';

export default function TechStrip() {
  return (
    <div className="strip" aria-hidden="true">
      <div>
        {[...stripSkills, ...stripSkills].map((skill, i) => (
          <span key={i}>{skill}</span>
        ))}
      </div>
    </div>
  );
}
