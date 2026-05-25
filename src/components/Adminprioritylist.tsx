import { useState } from "react";

export interface PriorityItem {
  id: string;
  badge: "urgent" | "high" | "medium";
  title: string;
  location: string;
}

interface AdminPriorityListProps {
  items?: PriorityItem[];
  onSubmitRequest?: () => void;
}

const DEFAULT_ITEMS: PriorityItem[] = [
  { id: "REQ-9942", badge: "urgent", title: "Medical Evacuation Required",  location: "Sector 4, Downtown" },
  { id: "REQ-9941", badge: "urgent", title: "Structural Collapse Risk",      location: "Bridge A, North Highway" },
  { id: "REQ-9938", badge: "high",   title: "Supply Shortage",               location: "Shelter B, West End" },
  { id: "REQ-9935", badge: "high",   title: "Power Grid Failure",            location: "Substation 3" },
];

const styles = `
  .apl-wrap {
    background: #161c27;
    border: 1px solid rgba(255,255,255,0.08);
    border-radius: 12px;
    display: flex;
    flex-direction: column;
    overflow: hidden;
    height: 100%;
  }
  .apl-head {
    padding: 14px 16px;
    border-bottom: 1px solid rgba(255,255,255,0.08);
    display: flex;
    align-items: center;
    justify-content: space-between;
    flex-shrink: 0;
  }
  .apl-head-left { display: flex; align-items: center; gap: 8px; }
  .apl-title {
    font-size: 1rem; font-weight: 700; letter-spacing: .04em; color: #e2e8f0;
  }
  .apl-viewall {
    font-size: .74rem; color: #2563eb;
    background: none; border: none; cursor: pointer; font-family: inherit;
  }
  .apl-viewall:hover { text-decoration: underline; }

  .apl-list {
    flex: 1; overflow-y: auto;
    padding: 10px 10px; display: flex; flex-direction: column; gap: 8px;
  }
  .apl-list::-webkit-scrollbar { width: 3px; }
  .apl-list::-webkit-scrollbar-thumb { background: rgba(255,255,255,0.1); border-radius: 3px; }

  .apl-item {
    background: #1a2130;
    border: 1px solid rgba(255,255,255,0.07);
    border-radius: 10px; padding: 11px 13px;
    cursor: pointer;
    transition: border-color .2s, background .2s;
  }
  .apl-item:hover { border-color: rgba(255,255,255,0.13); background: #1e2a3a; }

  .apl-item-top {
    display: flex; align-items: center; justify-content: space-between;
    margin-bottom: 5px;
  }
  .apl-id { font-size: .68rem; font-weight: 700; letter-spacing: .07em; color: #64748b; }

  .apl-badge {
    font-size: .6rem; font-weight: 700;
    letter-spacing: .08em; text-transform: uppercase;
    padding: 2px 7px; border-radius: 4px;
  }
  .apl-badge.urgent { background: rgba(220,38,38,.2);  color: #f87171; }
  .apl-badge.high   { background: rgba(217,119,6,.2);  color: #fbbf24; }
  .apl-badge.medium { background: rgba(37,99,235,.2);  color: #60a5fa; }

  .apl-item-title { font-size: .86rem; font-weight: 500; color: #e2e8f0; margin-bottom: 5px; }

  .apl-item-loc {
    display: flex; align-items: center; gap: 4px;
    font-size: .72rem; color: #64748b;
  }

  .apl-submit {
    margin: 10px;
    padding: 12px;
    border-radius: 9px;
    border: 1px dashed rgba(255,255,255,0.14);
    background: transparent; color: #64748b;
    font-family: inherit; font-size: .82rem; font-weight: 500;
    cursor: pointer;
    display: flex; align-items: center; justify-content: center; gap: 6px;
    transition: all .2s;
    flex-shrink: 0;
  }
  .apl-submit:hover {
    border-color: #2563eb; color: #2563eb;
    background: rgba(37,99,235,.1);
  }
`;

const PinIcon = () => (
  <svg width="11" height="11" viewBox="0 0 24 24" fill="currentColor">
    <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"/>
  </svg>
);

export default function AdminPriorityList({ items = DEFAULT_ITEMS, onSubmitRequest }: AdminPriorityListProps) {
  const [selected, setSelected] = useState<string | null>(null);

  return (
    <>
      <style>{styles}</style>
      <div className="apl-wrap">

        <div className="apl-head">
          <div className="apl-head-left">
            <span>🔔</span>
            <span className="apl-title">Priority List</span>
          </div>
          <button className="apl-viewall">View All</button>
        </div>

        <div className="apl-list">
          {items.map(item => (
            <div
              key={item.id}
              className="apl-item"
              onClick={() => setSelected(s => s === item.id ? null : item.id)}
              style={selected === item.id ? { borderColor: "#2563eb" } : {}}
            >
              <div className="apl-item-top">
                <span className="apl-id">{item.id}</span>
                <span className={`apl-badge ${item.badge}`}>{item.badge.toUpperCase()}</span>
              </div>
              <div className="apl-item-title">{item.title}</div>
              <div className="apl-item-loc">
                <PinIcon /> {item.location}
              </div>
            </div>
          ))}
        </div>

        <button className="apl-submit" onClick={onSubmitRequest}>
          ＋ &nbsp;Submit Request
        </button>

      </div>
    </>
  );
}