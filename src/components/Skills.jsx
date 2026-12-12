import { skills } from "../data/skills";
import SkillChip from "./SkillChip";
import SectionHeader from "./SectionHeader";
import "./Skills.css";

export default function Skills() {
  return (
    <section id="skills" className="section">
      <SectionHeader number="01" title="Tech Stack" />
      <p className="skills-hint">Hover over a skill to see where I used it.</p>
      <div className="skills-grid">
        {skills.map((group) => (
          <div className={`card skill-card${group.wide ? " wide" : ""}`} key={group.label}>
            <h3>{group.label}</h3>
            <div className="chips">
              {group.items.map((skill) => (
                <SkillChip key={skill.name} skill={skill} />
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
