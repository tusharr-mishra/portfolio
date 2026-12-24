import { LEADERSHIP, CERTIFICATIONS } from "../../data/skills.js";
import SectionHeader from "../common/SectionHeader.jsx";
import TiltCard from "../common/TiltCard.jsx";

export default function LeadershipSection() {
  return (
    <section id="leadership" className="section">
      <div className="container reveal">
        <SectionHeader
          index="07"
          eyebrow="LEADERSHIP & CREDENTIALS"
          title="Roles & Certifications"
        />

        <div className="two-col-grid">
          <div className="timeline">
            {LEADERSHIP.map((item) => (
              <article key={item.title} className="timeline-item">
                <div className="timeline-head">
                  <h3>{item.title}</h3>
                  <span className="timeline-period">{item.period}</span>
                </div>
                <p className="timeline-org">{item.org}</p>
                <p className="timeline-detail">{item.detail}</p>
                {item.breakdown && (
                  <div className="lc-bars">
                    {item.breakdown.map((b) => (
                      <span key={b.label} className="lc-chip">
                        <strong>{b.count}</strong> {b.label}
                      </span>
                    ))}
                  </div>
                )}
              </article>
            ))}
          </div>

          <div>
            <p className="eyebrow" style={{ marginBottom: "1rem" }}>
              LICENSES &amp; CERTIFICATIONS
            </p>
            {CERTIFICATIONS.map((c) => (
              <TiltCard key={c.title} as="article" className="cert-card" intensity={5}>
                <h4>{c.title}</h4>
                <p className="cert-issuer">{c.issuer}</p>
                <p className="cert-id">{c.credential}</p>
              </TiltCard>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
