import { useState } from "react";
import { FileText } from "lucide-react";
import { HERO_PHOTOS } from "../../config/site.js";
import { PROFILE } from "../../data/profile.js";
import TiltCard from "../common/TiltCard.jsx";

export default function HeroSection({ onOpenResume }) {
  const [photoIdx, setPhotoIdx] = useState(0);

  return (
    <section className="hero">
      <div className="hero-orb" aria-hidden="true" />
      <div className="hero-grid-bg" aria-hidden="true" />

      <div className="container">
        <div className="hero-layout">
          <div>
            <h1 className="hero-name">
              {PROFILE.firstName} <span className="accent-word">{PROFILE.lastName}</span>
            </h1>
            <p className="hero-tagline">{PROFILE.headline}</p>
            <p className="hero-summary">{PROFILE.heroSummary}</p>

            <div className="btn-group">
              <a href="#projects" className="btn btn-primary">
                Explore Projects
              </a>
              <button type="button" className="btn btn-outline" onClick={onOpenResume}>
                <FileText size={16} />
                Resume
              </button>
              <a href="#contact" className="btn btn-outline">
                Get in Touch
              </a>
            </div>
          </div>

          <TiltCard className="portrait-card" intensity={7}>
            <div className="portrait-frame">
              <img src={HERO_PHOTOS[photoIdx]} alt={PROFILE.name} className="portrait-img" />
            </div>
            <div className="photo-dots" role="tablist" aria-label="Switch portrait photograph">
              {HERO_PHOTOS.map((_, idx) => (
                <button
                  key={idx}
                  type="button"
                  role="tab"
                  aria-selected={photoIdx === idx}
                  aria-label={`View photo ${idx + 1}`}
                  className={`photo-dot ${photoIdx === idx ? "active" : ""}`}
                  onClick={() => setPhotoIdx(idx)}
                />
              ))}
            </div>
          </TiltCard>
        </div>

        <div className="metrics-strip">
          {PROFILE.metrics.map((m) => (
            <TiltCard key={m.label} className="metric-card-3d" intensity={6}>
              <span className="metric-num">{m.value}</span>
              <span className="metric-label">{m.label}</span>
              <span className="metric-note">{m.note}</span>
            </TiltCard>
          ))}
        </div>
      </div>
    </section>
  );
}
