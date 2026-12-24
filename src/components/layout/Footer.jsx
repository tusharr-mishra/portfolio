import { ArrowUp } from "lucide-react";
import { PROFILE } from "../../data/profile.js";

export default function Footer({ scrolled, toast }) {
  return (
    <>
      <footer className="footer">
        <div
          className="container footer-inner"
          style={{ justifyContent: "center", textAlign: "center" }}
        >
          <span>
            <strong>{PROFILE.name}</strong> — Building secure AI systems &amp; scalable software.
          </span>
        </div>
      </footer>

      <button
        type="button"
        className={`back-to-top ${scrolled ? "visible" : ""}`}
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        aria-label="Back to top"
      >
        <ArrowUp size={18} />
      </button>

      <div className={`toast ${toast ? "show" : ""}`} role="status" aria-live="polite">
        {toast}
      </div>
    </>
  );
}
