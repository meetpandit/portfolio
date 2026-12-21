import { useRef, useState } from "react";
import "./SkillChip.css";

// A skill chip that shows where the skill was used when hovered or focused.
export default function SkillChip({ skill }) {
  const hasUses = skill.uses.length > 0;
  const tipRef = useRef(null);
  const [shift, setShift] = useState(0);

  // Keep the hover card inside the screen, whatever the chip's position.
  const placeTip = () => {
    const tip = tipRef.current;
    if (!tip) return;
    // Measure the unshifted position by removing the current shift, so the
    // result never depends on stale DOM state.
    const rect = tip.getBoundingClientRect();
    const left = rect.left - shift;
    const right = rect.right - shift;
    const margin = 12;
    let next = 0;
    if (left < margin) next = margin - left;
    else if (right > window.innerWidth - margin) next = window.innerWidth - margin - right;
    setShift(next);
  };

  return (
    <span
      className={`skill-chip${hasUses ? " has-uses" : ""}`}
      tabIndex={hasUses ? 0 : undefined}
      onMouseEnter={hasUses ? placeTip : undefined}
      onFocus={hasUses ? placeTip : undefined}
    >
      {skill.name}
      {hasUses && (
        <span
          className="skill-tip"
          role="tooltip"
          ref={tipRef}
          style={{ "--shift": `${shift}px` }}
        >
          <strong className="tip-title">{skill.name}</strong>
          {skill.uses.map((use) => (
            <span className="tip-use" key={use.project}>
              <span className="tip-project">{use.project}</span>
              <span className="tip-text">{use.text}</span>
            </span>
          ))}
        </span>
      )}
    </span>
  );
}
