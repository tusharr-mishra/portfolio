import { useRef, useState } from "react";

export default function TiltCard({ children, className = "", intensity = 6, as: Tag = "div", ...props }) {
  const cardRef = useRef(null);
  const [style, setStyle] = useState({});
  const [glare, setGlare] = useState({ x: 50, y: 50, opacity: 0 });

  const handleMove = (e) => {
    const el = cardRef.current;
    if (!el || window.matchMedia("(pointer: coarse)").matches) return;

    const rect = el.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;

    const rx = (0.5 - py) * intensity;
    const ry = (px - 0.5) * intensity;

    setStyle({
      transform: `perspective(1000px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg) translateZ(6px)`,
      transition: "transform 0.12s ease-out",
    });
    setGlare({ x: px * 100, y: py * 100, opacity: 1 });
  };

  const handleLeave = () => {
    setStyle({
      transform: "perspective(1000px) rotateX(0deg) rotateY(0deg) translateZ(0px)",
      transition: "transform 0.45s cubic-bezier(0.22, 1, 0.36, 1)",
    });
    setGlare((g) => ({ ...g, opacity: 0 }));
  };

  return (
    <Tag
      ref={cardRef}
      className={`tilt-card ${className}`}
      style={style}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      {...props}
    >
      <div
        className="tilt-glare"
        aria-hidden="true"
        style={{
          opacity: glare.opacity,
          background: `radial-gradient(360px circle at ${glare.x}% ${glare.y}%, rgba(168, 85, 247, 0.16), transparent 65%)`,
        }}
      />
      <div className="tilt-content">{children}</div>
    </Tag>
  );
}
