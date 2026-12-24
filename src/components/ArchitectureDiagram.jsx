export default function ArchitectureDiagram({ type }) {
  const font = "'Times New Roman', Times, serif";

  if (type === "malintent") {
    const layers = [
      { label: "Regex Engine", sub: "Deterministic rules" },
      { label: "DeBERTa-86M", sub: "Fine-tuned classifier" },
      { label: "FAISS Search", sub: "Semantic similarity" },
    ];
    return (
      <svg viewBox="0 0 760 226" className="arch-svg" role="img" aria-label="MalIntent five-stage LLM firewall architecture">
        <defs>
          <marker id="arrow-purple" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
            <path d="M0,1 L7,4 L0,7 Z" fill="#a855f7" />
          </marker>
        </defs>
        <text x="20" y="24" fill="#a3a3ad" fontSize="11.5" fontFamily={font} letterSpacing="1.2">
          FIG. 1 — MALINTENT FIVE-STAGE DEFENSE-IN-DEPTH PIPELINE (&lt; 100 MS ENFORCEMENT)
        </text>
        {[
          { x: 20, w: 120, t: "Stage 1", s: "Input Detection" },
          { x: 170, w: 120, t: "Stage 2", s: "Context Aware" },
          { x: 320, w: 120, t: "Stage 3", s: "Permissions" },
          { x: 470, w: 120, t: "Stage 4", s: "Secure Exec" },
          { x: 620, w: 120, t: "Stage 5", s: "Output Valid." },
        ].map((n, i) => (
          <g key={n.t}>
            <rect x={n.x} y={48} width={n.w} height={60} rx="3" fill="#12101a" stroke="rgba(168,85,247,0.48)" strokeWidth="1.2" />
            <text x={n.x + n.w / 2} y={72} textAnchor="middle" fill="#c084fc" fontSize="11.5" fontFamily={font} fontWeight="bold">
              {n.t}
            </text>
            <text x={n.x + n.w / 2} y={92} textAnchor="middle" fill="#f5f5f5" fontSize="12" fontFamily={font}>
              {n.s}
            </text>
            {i < 4 && (
              <line x1={n.x + n.w} y1={78} x2={n.x + n.w + 28} y2={78} stroke="#a855f7" strokeWidth="1.2" markerEnd="url(#arrow-purple)" />
            )}
          </g>
        ))}

        <line x1="80" y1="108" x2="80" y2="130" stroke="#71717a" strokeDasharray="3 3" />
        <rect x="20" y="132" width="420" height="74" rx="3" fill="#0b0910" stroke="rgba(255,255,255,0.16)" strokeWidth="1" strokeDasharray="4 3" />
        <text x="34" y="150" fill="#a3a3ad" fontSize="10.5" fontFamily={font} letterSpacing="0.8">
          STAGE 1 DETECTION ENSEMBLE (ABLATION-ISOLATED LAYERS)
        </text>
        {layers.map((l, i) => (
          <g key={l.label}>
            <rect x={34 + i * 134} y={158} width="122" height="38" rx="2" fill="#161221" stroke="rgba(168,85,247,0.34)" />
            <text x={95 + i * 134} y={175} textAnchor="middle" fill="#f5f5f5" fontSize="11.5" fontFamily={font} fontWeight="bold">
              {l.label}
            </text>
            <text x={95 + i * 134} y={189} textAnchor="middle" fill="#a3a3ad" fontSize="10" fontFamily={font}>
              {l.sub}
            </text>
          </g>
        ))}

        <rect x="470" y="132" width="270" height="74" rx="3" fill="#12101a" stroke="rgba(168,85,247,0.48)" />
        <text x="605" y="156" textAnchor="middle" fill="#c084fc" fontSize="11.5" fontFamily={font} fontWeight="bold" letterSpacing="0.8">
          DELIVERY SURFACES
        </text>
        <text x="605" y="176" textAnchor="middle" fill="#f5f5f5" fontSize="12" fontFamily={font}>
          FastAPI · React Dashboard · Python SDK
        </text>
        <text x="605" y="194" textAnchor="middle" fill="#a3a3ad" fontSize="10.5" fontFamily={font}>
          Chrome Extension (ChatGPT, Claude, Gemini, Groq)
        </text>
      </svg>
    );
  }

  const flows = {
    athithibandhu: {
      caption: "FIG. 2 — ATHITHIBANDHU BOOKING & OPTIMISTIC CONCURRENCY ARCHITECTURE",
      nodes: [
        ["React Client", "Map search & filters"],
        ["Auth Guard", "JWT + RBAC check"],
        ["Pricing Engine", "Region & currency"],
        ["Booking Lock", "Optimistic version"],
        ["MongoDB", "Atomic commit"],
      ],
    },
    parksphere: {
      caption: "FIG. 3 — PARKSPHERE ROLE-BASED RESERVATION & BILLING FLOW",
      nodes: [
        ["3 Role Portals", "Customer / Op / Admin"],
        ["Express API", "Node.js REST layer"],
        ["Bay Allocator", "Conflict resolution"],
        ["Auto Billing", "Consistent invoice"],
        ["MongoDB", "Live state ledger"],
      ],
    },
    sih: {
      caption: "FIG. 4 — SIH 2025 MULTIMODAL OFFLINE RAG & SAFETY ARCHITECTURE",
      nodes: [
        ["Local Corpus", "Multimodal docs"],
        ["Embeddings", "Offline vectors"],
        ["Local RAG", "Zero-cloud query"],
        ["Safety Ledger", "Blockchain log"],
        ["Field UI", "Incident response"],
      ],
    },
  };

  const flow = flows[type] || flows.athithibandhu;

  return (
    <svg viewBox="0 0 760 154" className="arch-svg" role="img" aria-label={flow.caption}>
      <defs>
        <marker id="arrow-purple-sm" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
          <path d="M0,1 L7,4 L0,7 Z" fill="#a855f7" />
        </marker>
      </defs>
      <text x="20" y="26" fill="#a3a3ad" fontSize="11.5" fontFamily={font} letterSpacing="1.1">
        {flow.caption}
      </text>
      {flow.nodes.map(([title, sub], i) => {
        const x = 20 + i * 148;
        return (
          <g key={title}>
            <rect x={x} y={50} width={128} height={70} rx="3" fill="#12101a" stroke="rgba(168,85,247,0.48)" strokeWidth="1.2" />
            <text x={x + 64} y={78} textAnchor="middle" fill="#c084fc" fontSize="12.5" fontFamily={font} fontWeight="bold">
              {title}
            </text>
            <text x={x + 64} y={100} textAnchor="middle" fill="#d4d4d8" fontSize="11" fontFamily={font}>
              {sub}
            </text>
            {i < flow.nodes.length - 1 && (
              <line x1={x + 128} y1={85} x2={x + 146} y2={85} stroke="#a855f7" strokeWidth="1.2" markerEnd="url(#arrow-purple-sm)" />
            )}
          </g>
        );
      })}
    </svg>
  );
}
