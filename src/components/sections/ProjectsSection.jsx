import { useState } from "react";
import { ArrowUpRight, ExternalLink } from "lucide-react";
import { PROJECT_CATEGORIES } from "../../config/site.js";
import { PROJECTS } from "../../data/projects.js";
import { GitHubIcon } from "../common/BrandIcons.jsx";
import SectionHeader from "../common/SectionHeader.jsx";
import TiltCard from "../common/TiltCard.jsx";
import MalIntentTelemetry from "../visuals/MalIntentTelemetry.jsx";
import ProjectVisual from "../visuals/ProjectVisual.jsx";

export default function ProjectsSection({ onSelectProject }) {
  const [filter, setFilter] = useState("All");
  const filteredProjects =
    filter === "All" ? PROJECTS : PROJECTS.filter((p) => p.category === filter);

  return (
    <section id="projects" className="section section-alt">
      <div className="container reveal">
        <SectionHeader index="04" eyebrow="WORK" title="Engineering Projects" />

        <div className="filter-bar" role="tablist" aria-label="Filter projects">
          {PROJECT_CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              role="tab"
              aria-selected={filter === cat}
              className={`filter-btn ${filter === cat ? "active" : ""}`}
              onClick={() => setFilter(cat)}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="projects-grid">
          {filteredProjects.map((proj) => {
            const isHeroCard = proj.id === "malintent" && filter === "All";
            return (
              <TiltCard
                key={proj.id}
                as="article"
                intensity={isHeroCard ? 3 : 5}
                className={`project-card ${isHeroCard ? "project-card-featured" : ""}`}
              >
                <div className={isHeroCard ? "featured-split" : ""}>
                  <div>
                    <div className="proj-head-meta">
                      <span className="proj-cat">
                        {proj.index} / {proj.category}
                      </span>
                      <span>
                        {proj.stars > 0 ? `★ ${proj.stars} · ` : ""}
                        {proj.date}
                      </span>
                    </div>
                    <h3>{proj.title}</h3>
                    <p className="proj-sub">{proj.subtitle}</p>
                    <p className="proj-summary">{proj.summary}</p>
                    <div className="tag-row">
                      {proj.stack.slice(0, isHeroCard ? 8 : 6).map((tech) => (
                        <span key={tech} className="tag">
                          {tech}
                        </span>
                      ))}
                    </div>

                    {!isHeroCard && (
                      <>
                        <div className="proj-mini-metrics">
                          {proj.metrics.map((m) => (
                            <div key={m.label} className="mini-metric">
                              <strong>{m.value}</strong>
                              <span>{m.label}</span>
                            </div>
                          ))}
                        </div>
                        <ProjectVisual type={proj.diagramType} />
                      </>
                    )}
                  </div>

                  {isHeroCard && (
                    <div>
                      <div className="proj-mini-metrics" style={{ marginTop: 0 }}>
                        {proj.metrics.map((m) => (
                          <div key={m.label} className="mini-metric">
                            <strong>{m.value}</strong>
                            <span>{m.label}</span>
                          </div>
                        ))}
                      </div>
                      <MalIntentTelemetry />
                    </div>
                  )}
                </div>

                <div className="proj-actions">
                  <button
                    type="button"
                    className="btn btn-primary btn-sm"
                    onClick={() => onSelectProject(proj)}
                  >
                    Architecture &amp; Details
                  </button>
                  {proj.liveUrl && (
                    <a
                      href={proj.liveUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="btn btn-outline btn-sm"
                    >
                      <ExternalLink size={13} />
                      Launch Deployment
                    </a>
                  )}
                  <a href={proj.githubUrl} target="_blank" rel="noreferrer" className="text-link">
                    <GitHubIcon size={15} /> View Repository <ArrowUpRight size={14} />
                  </a>
                </div>
              </TiltCard>
            );
          })}
        </div>
      </div>
    </section>
  );
}
