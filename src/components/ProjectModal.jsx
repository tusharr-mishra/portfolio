import { useEffect } from "react";
import { X, ArrowUpRight, ExternalLink } from "lucide-react";
import { GitHubIcon } from "./common/BrandIcons.jsx";
import ArchitectureDiagram from "./ArchitectureDiagram.jsx";

export default function ProjectModal({ project, onClose }) {
  useEffect(() => {
    if (!project) return;
    const onKeyDown = (e) => {
      if (e.key === "Escape") onClose();
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="proj-modal-title"
      onClick={onClose}
    >
      <div className="modal-panel" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <div>
            <p className="eyebrow">
              <span className="eyebrow-num">{project.index}</span>
              CASE STUDY · {project.category.toUpperCase()} · {project.date}
            </p>
            <h2 id="proj-modal-title" className="modal-title">
              {project.title} — <span className="italic">{project.subtitle}</span>
            </h2>
          </div>
          <button
            type="button"
            className="icon-btn"
            onClick={onClose}
            aria-label="Close project details"
          >
            <X size={18} />
          </button>
        </div>

        <div className="modal-body">
          <div className="modal-metrics-row">
            {project.metrics.map((m) => (
              <div key={m.label} className="metric-box">
                <span className="metric-value">{m.value}</span>
                <span className="metric-label">{m.label}</span>
              </div>
            ))}
          </div>

          <div className="modal-section">
            <h3>Problem &amp; Engineering Context</h3>
            <p>{project.motivation}</p>
          </div>

          <div className="modal-section">
            <h3>System Architecture</h3>
            <div className="diagram-frame">
              <ArchitectureDiagram type={project.diagramType} />
            </div>
          </div>

          <div className="modal-section">
            <h3>Measured Impact (XYZ Summary)</h3>
            <ul className="editorial-list">
              {project.highlights.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>

          <div className="modal-section">
            <h3>Execution Pipeline</h3>
            <div className="workflow-strip">
              {project.workflow.map((step, i) => (
                <div key={step} className="workflow-step">
                  <span className="workflow-num">0{i + 1}</span>
                  <span>{step}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="modal-section">
            <h3>Technology Stack</h3>
            <div className="tag-row">
              {project.stack.map((tech) => (
                <span key={tech} className="tag">
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </div>

        <div className="modal-footer">
          <span className="muted-note">{project.status}</span>
          <div className="btn-group">
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noreferrer"
                className="btn btn-primary"
              >
                <ExternalLink size={15} />
                Live Deployment
              </a>
            )}
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noreferrer"
              className={`btn ${project.liveUrl ? "btn-outline" : "btn-primary"}`}
            >
              <GitHubIcon size={15} />
              View Repository
              <ArrowUpRight size={14} />
            </a>
            <button type="button" className="btn btn-outline" onClick={onClose}>
              Close
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
