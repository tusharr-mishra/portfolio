import { useEffect } from "react";
import { X, Download, ExternalLink } from "lucide-react";

/**
 * Displays Tushar Mishra's original uploaded PDF resume served from /resume.pdf
 * with direct Download and Open in New Tab actions.
 */
export default function ResumeModal({ open, onClose }) {
  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e) => {
      if (e.key === "Escape") onClose();
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="modal-backdrop resume-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label="Resume Preview"
      onClick={onClose}
    >
      <div className="resume-modal-shell" onClick={(e) => e.stopPropagation()}>
        <div className="resume-toolbar no-print">
          <span className="eyebrow">RESUME · OFFICIAL PDF</span>
          <div className="btn-group">
            <a
              href="/resume.pdf"
              target="_blank"
              rel="noreferrer"
              className="btn btn-outline btn-sm"
            >
              <ExternalLink size={14} />
              Open PDF
            </a>
            <a
              href="/resume.pdf"
              download="Tushar_Mishra_Resume.pdf"
              className="btn btn-primary btn-sm"
            >
              <Download size={14} />
              Download PDF
            </a>
            <button
              type="button"
              className="icon-btn"
              onClick={onClose}
              aria-label="Close resume preview"
            >
              <X size={18} />
            </button>
          </div>
        </div>

        <div
          style={{
            width: "100%",
            height: "78vh",
            minHeight: "520px",
            background: "#0a0810",
            borderRadius: "8px",
            overflow: "hidden",
            border: "1px solid rgba(168, 85, 247, 0.35)",
          }}
        >
          <iframe
            src="/resume.pdf#view=FitH"
            title="Tushar Mishra Resume"
            style={{ width: "100%", height: "100%", border: "none" }}
          />
        </div>
      </div>
    </div>
  );
}
