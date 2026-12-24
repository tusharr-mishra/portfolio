export default function FocusCube3D() {
  const faces = [
    { cls: "front", label: "AI Security", sub: "LLM Firewalls" },
    { cls: "back", label: "Deep Learning", sub: "Transformers" },
    { cls: "right", label: "Systems", sub: "Concurrency" },
    { cls: "left", label: "Full-Stack", sub: "Production" },
    { cls: "top", label: "Research", sub: "Empirical" },
    { cls: "bottom", label: "Cloud & ML", sub: "Scalable" },
  ];

  return (
    <div className="cube-showcase" aria-label="Interactive 3D gyroscopic engineering domains visualization">
      <div className="cube-stage">
        {/* Counter-rotating 3D orbital gyroscope rings */}
        <div className="orbit orbit-1" aria-hidden="true">
          <span className="orbit-node" />
        </div>
        <div className="orbit orbit-2" aria-hidden="true">
          <span className="orbit-node" />
        </div>
        <div className="orbit orbit-3" aria-hidden="true">
          <span className="orbit-node" />
        </div>

        {/* Center rotating 3D glass cube with inner pulsing core */}
        <div className="cube-3d">
          <div className="cube-core" aria-hidden="true" />
          {faces.map((f) => (
            <div key={f.cls} className={`cube-face cube-${f.cls}`}>
              <span className="cube-label">{f.label}</span>
              <span className="cube-sub">{f.sub}</span>
            </div>
          ))}
        </div>
      </div>
      <div className="cube-ring" aria-hidden="true" />
      <p className="cube-caption">Core Engineering Pillars · Hover to Pause</p>
    </div>
  );
}
