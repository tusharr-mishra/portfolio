import { PROFILE } from "../../data/profile.js";
import SectionHeader from "../common/SectionHeader.jsx";
import TiltCard from "../common/TiltCard.jsx";

export default function EducationSection() {
  return (
    <section id="education" className="section section-alt">
      <div className="container reveal">
        <SectionHeader index="02" eyebrow="ACADEMICS" title="Education" />

        <div className="edu-grid">
          {PROFILE.education.map((edu) => (
            <TiltCard key={edu.institution} as="article" className="edu-card" intensity={4}>
              <div className="edu-top">
                <h3>{edu.institution}</h3>
                <span className="edu-period">{edu.period}</span>
              </div>
              <p className="edu-degree">{edu.degree}</p>

              <div className="edu-badges">
                <span className="edu-badge grade">{edu.grade}</span>
                <span className="edu-badge">{edu.honors}</span>
              </div>

              <ul className="editorial-list" style={{ marginBottom: 0 }}>
                {edu.highlights.map((h) => (
                  <li key={h}>{h}</li>
                ))}
              </ul>
            </TiltCard>
          ))}
        </div>

        <div className="coursework-panel">
          <p className="coursework-title">Core Computer Science Coursework</p>
          <div className="cw-grid">
            {PROFILE.courseworkGroups.map((group) => (
              <TiltCard key={group.title} className="cw-card" intensity={5}>
                <div className="cw-head">
                  <span className="cw-idx">{group.index}</span>
                  <h4>{group.title}</h4>
                </div>
                <ul className="cw-list">
                  {group.subjects.map((subj) => (
                    <li key={subj}>{subj}</li>
                  ))}
                </ul>
              </TiltCard>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
