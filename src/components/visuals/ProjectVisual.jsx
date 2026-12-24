export default function ProjectVisual({ type }) {
  const font = "'Times New Roman', Times, serif";

  if (type === "sih") {
    return (
      <div className="proj-visual-box" aria-label="Offline Multimodal RAG architecture visual">
        <div className="pv-head">
          <span>OFFLINE RAG &amp; LEDGER PIPELINE</span>
          <span className="pv-pill">Zero-Cloud Mode</span>
        </div>
        <svg viewBox="0 0 420 120" className="pv-svg" role="img" aria-label="Offline RAG flow">
          {[
            [8, "Docs & Media"],
            [112, "Embeddings"],
            [216, "Local Index"],
            [320, "Safety Ledger"],
          ].map(([x, label], i) => (
            <g key={label}>
              <rect x={x} y={24} width={88} height={54} rx="6" fill="#110e19" stroke="rgba(168,85,247,0.48)" strokeWidth="1.2" />
              <text x={x + 44} y={48} textAnchor="middle" fill="#a855f7" fontSize="9.5" fontWeight="bold" fontFamily={font}>
                0{i + 1}
              </text>
              <text x={x + 44} y={64} textAnchor="middle" fill="#f4f4f5" fontSize="10.5" fontFamily={font}>
                {label}
              </text>
              {i < 3 && (
                <line x1={x + 88} y1={51} x2={x + 104} y2={51} stroke="#a855f7" strokeWidth="1.4" />
              )}
            </g>
          ))}
          <rect x="8" y="92" width="400" height="16" rx="4" fill="rgba(255,255,255,0.05)" />
          <rect x="8" y="92" width="335" height="16" rx="4" fill="url(#ragGrad)" />
          <defs>
            <linearGradient id="ragGrad" x1="0" x2="1">
              <stop offset="0%" stopColor="#4c1d95" />
              <stop offset="100%" stopColor="#a855f7" />
            </linearGradient>
          </defs>
          <text x="16" y="103.5" fill="#fff" fontSize="8.8" fontFamily={font}>
            Local Vector Retrieval · Cryptographic Incident Verification · 36 Stars
          </text>
        </svg>
      </div>
    );
  }

  if (type === "athithibandhu") {
    return (
      <div className="proj-visual-box" aria-label="AthithiBandhu optimistic concurrency booking diagram">
        <div className="pv-head">
          <span>OPTIMISTIC CONCURRENCY GUARD</span>
          <span className="pv-pill">JWT + RBAC</span>
        </div>
        <svg viewBox="0 0 420 120" className="pv-svg" role="img" aria-label="Conflict-free booking diagram">
          <rect x="10" y="14" width="122" height="36" rx="5" fill="#110e19" stroke="rgba(168,85,247,0.48)" />
          <text x="71" y="30" textAnchor="middle" fill="#f4f4f5" fontSize="10" fontWeight="bold" fontFamily={font}>Request A (v=4)</text>
          <text x="71" y="42" textAnchor="middle" fill="#a1a1aa" fontSize="8.8" fontFamily={font}>Checkout Attempt</text>

          <rect x="10" y="68" width="122" height="36" rx="5" fill="#110e19" stroke="rgba(255,255,255,0.22)" />
          <text x="71" y="84" textAnchor="middle" fill="#f4f4f5" fontSize="10" fontWeight="bold" fontFamily={font}>Request B (v=4)</text>
          <text x="71" y="96" textAnchor="middle" fill="#a1a1aa" fontSize="8.8" fontFamily={font}>Simultaneous Call</text>

          <rect x="166" y="32" width="108" height="54" rx="6" fill="rgba(124,58,237,0.18)" stroke="#a855f7" strokeWidth="1.4" />
          <text x="220" y="55" textAnchor="middle" fill="#c084fc" fontSize="10" fontWeight="bold" fontFamily={font}>VERSION LOCK</text>
          <text x="220" y="71" textAnchor="middle" fill="#f4f4f5" fontSize="9.2" fontFamily={font}>Atomic Check</text>

          <rect x="306" y="14" width="104" height="36" rx="5" fill="rgba(34,197,94,0.14)" stroke="#22c55e" />
          <text x="358" y="35" textAnchor="middle" fill="#86efac" fontSize="10" fontWeight="bold" fontFamily={font}>Committed (v=5)</text>

          <rect x="306" y="68" width="104" height="36" rx="5" fill="rgba(239,68,68,0.16)" stroke="#ef4444" />
          <text x="358" y="89" textAnchor="middle" fill="#fca5a5" fontSize="10" fontWeight="bold" fontFamily={font}>Conflict Blocked</text>

          <line x1="132" y1="32" x2="166" y2="52" stroke="#a855f7" strokeWidth="1.2" />
          <line x1="132" y1="86" x2="166" y2="66" stroke="#a1a1aa" strokeWidth="1.2" strokeDasharray="3 2" />
          <line x1="274" y1="50" x2="306" y2="32" stroke="#22c55e" strokeWidth="1.2" />
          <line x1="274" y1="68" x2="306" y2="86" stroke="#ef4444" strokeWidth="1.2" />
        </svg>
      </div>
    );
  }

  // ParkSphere live bay availability matrix (semantic traffic-light colors)
  const bays = [
    1, 1, 0, 1, 2, 0, 1, 1,
    0, 1, 1, 0, 1, 1, 2, 0,
    1, 0, 1, 1, 0, 1, 0, 1,
  ];
  const colorFor = (s) => (s === 0 ? "#22c55e" : s === 2 ? "#f59e0b" : "#dc2626");

  return (
    <div className="proj-visual-box" aria-label="ParkSphere real-time bay occupancy matrix">
      <div className="pv-head">
        <span>REAL-TIME BAY OCCUPANCY MATRIX</span>
        <span className="pv-pill">3 Role Portals</span>
      </div>
      <div className="bay-grid" aria-hidden="true">
        {bays.map((status, idx) => (
          <div
            key={idx}
            className="bay-cell"
            style={{
              background:
                status === 0
                  ? "rgba(34,197,94,0.18)"
                  : status === 2
                    ? "rgba(245,158,11,0.2)"
                    : "rgba(220,38,38,0.26)",
              borderColor: colorFor(status),
            }}
          >
            <span>P{idx + 1}</span>
          </div>
        ))}
      </div>
      <div className="bay-legend">
        <span><i style={{ background: "#22c55e" }} /> Available</span>
        <span><i style={{ background: "#f59e0b" }} /> Reserved</span>
        <span><i style={{ background: "#dc2626" }} /> Occupied</span>
      </div>
    </div>
  );
}
