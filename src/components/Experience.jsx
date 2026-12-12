import { experience } from "../data/experience";
import SectionHeader from "./SectionHeader";
import "./Experience.css";

export default function Experience() {
  return (
    <section id="experience" className="section">
      <SectionHeader number="03" title="Experience" />
      <ol className="timeline">
        {experience.map((job) => (
          <li className="timeline-item" key={job.role + job.period}>
            <div className="timeline-top">
              <h3>{job.role}</h3>
              <span className="period">{job.period}</span>
            </div>
            <p className="company">{job.company}</p>
            <p className="job-desc">{job.description}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}
