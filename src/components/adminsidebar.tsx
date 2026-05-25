import { useNavigate } from "react-router-dom";

interface AdminSidebarProps {
  active?:     string;
  onNavClick?: (label: string) => void;
}

const styles = `
  @import url('https://fonts.googleapis.com/css2?family=Rajdhani:wght@600;700&family=DM+Sans:wght@400;500;600&display=swap');

  .asb {
    width: 230px; min-width: 230px; height: 100%;
    background: #111620;
    border-right: 1px solid rgba(255,255,255,0.08);
    display: flex; flex-direction: column;
    font-family: 'DM Sans', sans-serif;
  }

  /* Brand */
  .asb-brand { padding: 22px 20px 18px; border-bottom: 1px solid rgba(255,255,255,0.08); }
  .asb-brand-name { font-family: 'Rajdhani', sans-serif; font-size: 1.2rem; font-weight: 700; letter-spacing: .12em; color: #fff; }
  .asb-brand-sub  { font-size: .62rem; font-weight: 600; letter-spacing: .16em; text-transform: uppercase; color: #64748b; margin-top: 3px; }

  /* Nav */
  .asb-nav { flex: 1; padding: 14px 0; overflow-y: auto; }
  .asb-section { font-size: .59rem; font-weight: 700; letter-spacing: .14em; text-transform: uppercase; color: #3d4a5c; padding: 10px 20px 4px; }

  .asb-item {
    display: flex; align-items: center; gap: 11px;
    padding: 11px 20px; cursor: pointer;
    font-size: .8rem; font-weight: 500; letter-spacing: .05em; text-transform: uppercase;
    color: #64748b; border-left: 3px solid transparent;
    transition: all .18s; user-select: none;
  }
  .asb-item:hover { color: #e2e8f0; background: rgba(255,255,255,0.03); }
  .asb-item.active { color: #2563eb; background: rgba(37,99,235,0.14); border-left-color: #2563eb; }
  .asb-item svg { width: 17px; height: 17px; flex-shrink: 0; }

  .asb-badge {
    margin-left: auto; background: rgba(239,68,68,.2); color: #f87171;
    font-size: .6rem; font-weight: 700; padding: 2px 7px; border-radius: 20px;
  }

  /* Footer */
  .asb-footer { padding: 14px 16px; border-top: 1px solid rgba(255,255,255,0.08); }
  .asb-user-row {
    display: flex; align-items: center; gap: 10px;
    padding: 10px 12px; border-radius: 10px;
    background: rgba(255,255,255,0.04); border: 1px solid rgba(255,255,255,0.07);
    margin-bottom: 10px;
  }
  .asb-av {
    width: 32px; height: 32px; border-radius: 50%;
    background: rgba(37,99,235,.2); border: 1px solid rgba(37,99,235,.4);
    display: flex; align-items: center; justify-content: center;
    font-size: .7rem; font-weight: 700; color: #2563eb; flex-shrink: 0;
  }
  .asb-uname { font-size: .82rem; font-weight: 600; color: #e2e8f0; }
  .asb-urole { font-size: .67rem; color: #64748b; }

  .asb-logout {
    width: 100%; padding: 10px; border-radius: 8px;
    border: 1px solid rgba(239,68,68,0.3); background: transparent;
    color: #ef4444; font-size: .8rem; font-weight: 600; font-family: inherit;
    cursor: pointer; display: flex; align-items: center; justify-content: center;
    gap: 8px; letter-spacing: .04em; transition: all .2s;
  }
  .asb-logout:hover { background: rgba(239,68,68,.1); border-color: rgba(239,68,68,.5); }
`;

const NAV = [
  {
    label: "Dashboard", badge: null,
    icon: <svg viewBox="0 0 24 24" fill="currentColor"><path d="M3 13h8V3H3v10zm0 8h8v-6H3v6zm10 0h8V11h-8v10zm0-18v6h8V3h-8z"/></svg>
  },
  {
    label: "Requests", badge: "44",
    icon: <svg viewBox="0 0 24 24" fill="currentColor"><path d="M20 2H4c-1.1 0-2 .9-2 2v18l4-4h14c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2zm-7 9h-2V5h2v6zm0 4h-2v-2h2v2z"/></svg>
  },
  {
    label: "Analytics", badge: null,
    icon: <svg viewBox="0 0 24 24" fill="currentColor"><path d="M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zM9 17H7v-7h2v7zm4 0h-2V7h2v10zm4 0h-2v-4h2v4z"/></svg>
  },
  {
    label: "Reports", badge: null,
    icon: <svg viewBox="0 0 24 24" fill="currentColor"><path d="M14 2H6c-1.1 0-2 .9-2 2v16c0 1.1.89 2 2 2h12c1.1 0 2-.9 2-2V8l-6-6zm2 16H8v-2h8v2zm0-4H8v-2h8v2zm-3-5V3.5L18.5 9H13z"/></svg>
  },
];

const SYSTEM = [
  {
    label: "Settings", badge: null,
    icon: <svg viewBox="0 0 24 24" fill="currentColor"><path d="M19.14 12.94c.04-.3.06-.61.06-.94s-.02-.64-.07-.94l2.03-1.58c.18-.14.23-.41.12-.61l-1.92-3.32c-.12-.22-.37-.29-.59-.22l-2.39.96c-.5-.38-1.03-.7-1.62-.94l-.36-2.54c-.04-.24-.24-.41-.48-.41h-3.84c-.24 0-.43.17-.47.41l-.36 2.54c-.59.24-1.13.57-1.62.94l-2.39-.96c-.22-.08-.47 0-.59.22L2.74 8.87c-.12.21-.08.47.12.61l2.03 1.58c-.05.3-.09.63-.09.94s.02.64.07.94l-2.03 1.58c-.18.14-.23.41-.12.61l1.92 3.32c.12.22.37.29.59.22l2.39-.96c.5.38 1.03.7 1.62.94l.36 2.54c.05.24.24.41.48.41h3.84c.24 0 .44-.17.47-.41l.36-2.54c.59-.24 1.13-.56 1.62-.94l2.39.96c.22.08.47 0 .59-.22l1.92-3.32c.12-.22.07-.47-.12-.61l-2.01-1.58zM12 15.6c-1.98 0-3.6-1.62-3.6-3.6s1.62-3.6 3.6-3.6 3.6 1.62 3.6 3.6-1.62 3.6-3.6 3.6z"/></svg>
  },
];

export default function AdminSidebar({ active = "Dashboard", onNavClick }: AdminSidebarProps) {
  const navigate = useNavigate();
  return (
    <>
      <style>{styles}</style>
      <aside className="asb">
        <div className="asb-brand">
          <div className="asb-brand-name">CRISISNET</div>
          <div className="asb-brand-sub">Operations Command</div>
        </div>

        <nav className="asb-nav">
          <div className="asb-section">Main Menu</div>
          {NAV.map(n => (
            <div key={n.label} className={`asb-item${active === n.label ? " active" : ""}`}
              onClick={() => onNavClick?.(n.label)}>
              {n.icon}{n.label}
              {n.badge && <span className="asb-badge">{n.badge}</span>}
            </div>
          ))}
          <div className="asb-section">System</div>
          {SYSTEM.map(n => (
            <div key={n.label} className={`asb-item${active === n.label ? " active" : ""}`}
              onClick={() => onNavClick?.(n.label)}>
              {n.icon}{n.label}
            </div>
          ))}
        </nav>

        <div className="asb-footer">
          <div className="asb-user-row">
            <div className="asb-av">AD</div>
            <div>
              <div className="asb-uname">Admin</div>
              <div className="asb-urole">Operator</div>
            </div>
          </div>
          <button className="asb-logout" onClick={() => navigate("/admin-login")}>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
              <path d="M17 7l-1.41 1.41L18.17 11H8v2h10.17l-2.58 2.58L17 17l5-5zM4 5h8V3H4c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h8v-2H4V5z"/>
            </svg>
            Logout
          </button>
        </div>
      </aside>
    </>
  );
}