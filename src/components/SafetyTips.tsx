import { useState } from "react";

interface TipItem {
  id:    string;
  label: string;
  icon:  React.ReactNode;
  description: string;
}

const styles = `
  .st-wrap {
    background: #182030;
    border: 1px solid rgba(255,255,255,0.09);
    border-radius: 14px;
    padding: 18px 20px;
  }
  .st-head {
    display: flex;
    align-items: center;
    gap: 10px;
    font-size: 1.1rem;
    font-weight: 700;
    letter-spacing: .04em;
    color: #e8edf5;
    margin-bottom: 16px;
  }
  .st-grid {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 10px;
  }
  .st-cell {
    background: #1e2a3c;
    border: 1px solid rgba(255,255,255,0.09);
    border-radius: 10px;
    padding: 16px 10px;
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 9px;
    cursor: pointer;
    transition: all .2s;
    position: relative;
  }
  .st-cell:hover {
    border-color: rgba(59,130,246,.4);
    background: rgba(59,130,246,.06);
    transform: translateY(-2px);
  }
  .st-cell.active {
    border-color: rgba(59,130,246,.6);
    background: rgba(59,130,246,.1);
  }
  .st-cell svg { color: #e8edf5; }
  .st-label { font-size: .8rem; font-weight: 500; color: #e8edf5; }

  /* Tooltip */
  .st-tooltip {
    position: absolute;
    bottom: calc(100% + 8px);
    left: 50%;
    transform: translateX(-50%);
    background: #0f1623;
    border: 1px solid rgba(255,255,255,0.14);
    border-radius: 8px;
    padding: 9px 13px;
    font-size: .75rem;
    color: #e8edf5;
    white-space: nowrap;
    z-index: 20;
    pointer-events: none;
    box-shadow: 0 8px 24px rgba(0,0,0,.4);
  }
  .st-tooltip::after {
    content: '';
    position: absolute;
    top: 100%;
    left: 50%;
    transform: translateX(-50%);
    border: 5px solid transparent;
    border-top-color: rgba(255,255,255,0.14);
  }
`;

/* SVG Icons — outline style matching screenshot */
const ShelterIcon = () => (
  <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <path d="M3 9.5L12 3l9 6.5V20a1 1 0 01-1 1H4a1 1 0 01-1-1V9.5z"/>
    <path d="M9 21V12h6v9"/>
  </svg>
);
const SuppliesIcon = () => (
  <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <path d="M12 2C8.5 2 6 5.5 6 9c0 4.5 6 13 6 13s6-8.5 6-13c0-3.5-2.5-7-6-7z"/>
    <circle cx="12" cy="9" r="2.5"/>
  </svg>
);
const FirstAidIcon = () => (
  <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <rect x="3" y="3" width="18" height="18" rx="3"/>
    <path d="M12 8v8M8 12h8"/>
  </svg>
);
const EvacuateIcon = () => (
  <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="4" r="2"/>
    <path d="M8 21l2.5-6L9 13l3-4 3 4-1.5 2L16 21"/>
    <path d="M6 10h3M15 10h3"/>
  </svg>
);
const ShieldIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="#94a3b8">
    <path d="M12 1L3 5v6c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V5l-9-4z"/>
  </svg>
);

const TIPS: TipItem[] = [
  { id: "shelter",  label: "Shelter",   icon: <ShelterIcon />,   description: "Find the nearest designated shelter immediately." },
  { id: "supplies", label: "Supplies",  icon: <SuppliesIcon />,  description: "Locate emergency food and water distribution points." },
  { id: "firstaid", label: "First Aid", icon: <FirstAidIcon />,  description: "Access first-aid kits at all marked safe zones." },
  { id: "evacuate", label: "Evacuate",  icon: <EvacuateIcon />,  description: "Follow marked evacuation routes to safety." },
];

export default function SafetyTips() {
  const [hovered, setHovered] = useState<string | null>(null);
  const [active,  setActive]  = useState<string | null>(null);

  return (
    <>
      <style>{styles}</style>
      <div className="st-wrap">
        <div className="st-head">
          <ShieldIcon />
          Safety Tips
        </div>
        <div className="st-grid">
          {TIPS.map(tip => (
            <div
              key={tip.id}
              className={`st-cell${active === tip.id ? " active" : ""}`}
              onMouseEnter={() => setHovered(tip.id)}
              onMouseLeave={() => setHovered(null)}
              onClick={() => setActive(a => a === tip.id ? null : tip.id)}
            >
              {hovered === tip.id && (
                <div className="st-tooltip">{tip.description}</div>
              )}
              {tip.icon}
              <span className="st-label">{tip.label}</span>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}