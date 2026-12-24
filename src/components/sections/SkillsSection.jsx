import { SKILLS } from "../../data/skills.js";
import SectionHeader from "../common/SectionHeader.jsx";
import TiltCard from "../common/TiltCard.jsx";

export default function SkillsSection() {
  return (
    <section id="skills" className="section section-alt">
      <div className="container reveal">
        <SectionHeader index="06" eyebrow="STACK" title="Technical Skills" />

        <div className="skills-grid">
          {SKILLS.map((group) => (
            <TiltCard
              key={group.category}
              as="article"
              intensity={4}
              className={`skill-card ${group.category === "ML / AI & Deep Learning" ? "wide" : ""}`}
            >
              <h3>{group.category}</h3>
              <p className="skill-desc">{group.description}</p>
              <div className="skills-icon-row">
                {group.items.map((item) => (
                  <span
                    key={item.name}
                    className={`skill-pill ${item.showLabel ? "with-label" : "icon-only"}`}
                    title={item.name}
                    aria-label={item.name}
                  >
                    <img
                      src={`https://cdn.simpleicons.org/${item.slug}`}
                      alt={item.name}
                      width={item.showLabel ? 20 : 28}
                      height={item.showLabel ? 20 : 28}
                      className={`skill-icon ${item.invert ? "icon-invert" : ""}`}
                      loading="lazy"
                    />
                    {item.showLabel && <span>{item.name}</span>}
                  </span>
                ))}
              </div>
            </TiltCard>
          ))}
        </div>
      </div>
    </section>
  );
}
