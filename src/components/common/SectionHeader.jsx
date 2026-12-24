export default function SectionHeader({ index, eyebrow, title, subtitle }) {
  return (
    <div className="section-head">
      <div>
        <p className="eyebrow">
          <span className="eyebrow-num">{index}</span>
          {eyebrow}
        </p>
        <h2 className="section-title">{title}</h2>
      </div>
      {subtitle && <p className="section-sub">{subtitle}</p>}
    </div>
  );
}
