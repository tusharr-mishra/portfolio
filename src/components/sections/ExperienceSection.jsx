import { EXPERIENCE } from "../../data/profile.js";
import SectionHeader from "../common/SectionHeader.jsx";
import TiltCard from "../common/TiltCard.jsx";

export default function ExperienceSection() {
  return (
    <section id="experience" className="section">
      <div className="container reveal">
        <SectionHeader index="05" eyebrow="CAREER" title="Experience" />

        {EXPERIENCE.map((exp) => (
          <TiltCard key={exp.organization} as="article" className="exp-card" intensity={3}>
            <div className="exp-top">
              <h3>{exp.role}</h3>
              <span className="edu-period">{exp.period}</span>
            </div>
            <p className="exp-org">
              {exp.organization} · {exp.location}
            </p>
            <ul className="editorial-list">
              {exp.points.map((pt) => (
                <li key={pt}>{pt}</li>
              ))}
            </ul>
            <div className="tag-row">
              {exp.stack.map((tech) => (
                <span key={tech} className="tag">
                  {tech}
                </span>
              ))}
            </div>
          </TiltCard>
        ))}
      </div>
    </section>
  );
}
