import { PROFILE } from "../../data/profile.js";
import SectionHeader from "../common/SectionHeader.jsx";
import FocusCube3D from "../visuals/FocusCube3D.jsx";

export default function AboutSection() {
  return (
    <section id="about" className="section">
      <div className="container reveal">
        <SectionHeader index="01" eyebrow="OVERVIEW" title="About" />

        <div className="about-layout">
          <div className="about-prose">
            {PROFILE.aboutParagraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}

            <div className="lang-strip" aria-label="Spoken languages">
              <span className="lang-strip-label">Languages:</span>
              {PROFILE.spokenLanguages.map((item) => (
                <span key={item.language} className="tag">
                  <strong>{item.language}</strong> · {item.level}
                </span>
              ))}
            </div>
          </div>
          <FocusCube3D />
        </div>
      </div>
    </section>
  );
}
