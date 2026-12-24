import { ArrowUpRight, ExternalLink, BookOpen } from "lucide-react";
import { PROFILE } from "../../data/profile.js";
import { RESEARCH } from "../../data/research.js";
import { GitHubIcon } from "../common/BrandIcons.jsx";
import SectionHeader from "../common/SectionHeader.jsx";
import TiltCard from "../common/TiltCard.jsx";

export default function ResearchSection() {
  return (
    <section id="research" className="section">
      <div className="container reveal">
        <SectionHeader
          index="03"
          eyebrow="PUBLICATIONS & STUDIES"
          title="Research & Publications"
        />

        <div className="research-grid">
          {RESEARCH.map((paper, idx) => (
            <TiltCard
              key={paper.index}
              as="article"
              intensity={3}
              className={`research-card ${idx === 0 ? "featured-paper" : ""}`}
            >
              <div>
                <div className="research-meta">
                  <span className="research-status">
                    {paper.index} · {paper.status}
                  </span>
                  <span>{paper.date}</span>
                </div>
                <h3>{paper.title}</h3>
                <p className="research-venue">{paper.venue}</p>
                <p className="research-abstract">{paper.abstract}</p>

                {paper.equation && (
                  <div className="equation-box" aria-label="Model formulation">
                    {paper.equation}
                  </div>
                )}

                <ul className="editorial-list">
                  {paper.findings.map((finding) => (
                    <li key={finding}>{finding}</li>
                  ))}
                </ul>
              </div>

              <div className="research-foot">
                <div className="tag-row">
                  {paper.keywords.map((kw) => (
                    <span key={kw} className="tag">
                      {kw}
                    </span>
                  ))}
                </div>
                <div className="btn-group">
                  {paper.liveUrl && (
                    <a
                      href={paper.liveUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="btn btn-outline btn-sm"
                    >
                      <ExternalLink size={13} />
                      Launch Deployment
                    </a>
                  )}
                  <a href={paper.link} target="_blank" rel="noreferrer" className="text-link">
                    <GitHubIcon size={14} /> View Repository <ArrowUpRight size={14} />
                  </a>
                </div>
              </div>
            </TiltCard>
          ))}
        </div>

        <div className="articles-callout">
          <div className="articles-callout-left">
            <BookOpen size={18} className="articles-icon" />
            <div>
              <strong>Technical Articles on LinkedIn</strong>
              <span>Long-form notes on AI security, machine learning, and software engineering.</span>
            </div>
          </div>
          <a
            href={PROFILE.links.linkedinArticles}
            target="_blank"
            rel="noreferrer"
            className="btn btn-outline btn-sm"
          >
            Read Articles <ArrowUpRight size={14} />
          </a>
        </div>
      </div>
    </section>
  );
}
