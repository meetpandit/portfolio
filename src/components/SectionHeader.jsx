import "./SectionHeader.css";

export default function SectionHeader({ number, title }) {
  return (
    <div className="section-header">
      <span className="section-number">{number}</span>
      <h2>{title}</h2>
    </div>
  );
}
