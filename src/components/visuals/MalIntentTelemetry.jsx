export default function MalIntentTelemetry() {
  const layers = [
    { name: "Layer A · Regex Pattern Engine", pct: 95, tone: "#ef4444" },
    { name: "Layer B · DeBERTa PromptGuard-86M", pct: 99, tone: "#dc2626" },
    { name: "Layer C · FAISS Semantic Search", pct: 92, tone: "#f59e0b" },
    { name: "Layer D · Policy & Permission Guard", pct: 96, tone: "#e11d2e" },
    { name: "Layer E · Output & PII Validation", pct: 97, tone: "#b91c1c" },
  ];

  return (
    <div className="telemetry-panel" aria-label="MalIntent five-layer firewall telemetry overview">
      <div className="telemetry-top">
        <span className="telemetry-title">FIVE-LAYER DEFENSE TELEMETRY</span>
        <span className="telemetry-badge">&lt; 100 ms</span>
      </div>

      <div className="telemetry-body">
        <div className="radar-wrap">
          <svg viewBox="0 0 220 200" className="radar-svg" role="img" aria-label="Threat signature profile radar">
            {[0.25, 0.5, 0.75, 1].map((r) => {
              const pts = [0, 1, 2, 3, 4, 5].map((i) => {
                const a = (Math.PI / 3) * i - Math.PI / 2;
                const rad = 64 * r;
                return `${110 + rad * Math.cos(a)},${102 + rad * Math.sin(a)}`;
              });
              return (
                <polygon
                  key={r}
                  points={pts.join(" ")}
                  fill="none"
                  stroke="rgba(255,255,255,0.12)"
                  strokeWidth="1"
                />
              );
            })}
            {[0, 1, 2, 3, 4, 5].map((i) => {
              const a = (Math.PI / 3) * i - Math.PI / 2;
              return (
                <line
                  key={i}
                  x1="110"
                  y1="102"
                  x2={110 + 64 * Math.cos(a)}
                  y2={102 + 64 * Math.sin(a)}
                  stroke="rgba(255,255,255,0.09)"
                  strokeWidth="1"
                />
              );
            })}
            <polygon
              points="110,44 162,74 152,130 110,152 62,134 58,76"
              fill="rgba(168, 85, 247, 0.28)"
              stroke="#a855f7"
              strokeWidth="1.8"
            />
            {[
              [110, 26, "Complexity"],
              [184, 72, "Freq."],
              [174, 146, "Impact"],
              [110, 180, "Evasion"],
              [42, 146, "Persist."],
              [34, 72, "Payload"],
            ].map(([x, y, label]) => (
              <text
                key={label}
                x={x}
                y={y}
                fill="#d4d4d8"
                fontSize="10.5"
                textAnchor="middle"
                fontFamily="Times New Roman, Times, serif"
              >
                {label}
              </text>
            ))}
          </svg>
        </div>

        <div className="layer-bars">
          {layers.map((layer) => (
            <div key={layer.name} className="layer-bar-item">
              <div className="layer-bar-meta">
                <span>{layer.name}</span>
                <span className="layer-pct">{layer.pct}%</span>
              </div>
              <div className="layer-track">
                <div
                  className="layer-fill"
                  style={{ width: `${layer.pct}%`, background: layer.tone }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
