import "./Chip.css";

export default function Chip({ children, small = false }) {
  return <span className={`chip${small ? " chip-small" : ""}`}>{children}</span>;
}
