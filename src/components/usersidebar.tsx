import { useNavigate } from "react-router-dom";

interface UserSidebarProps {
  active?:     string;
  onNavClick?: (label: string) => void;
}

const styles = `
  @import url('https://fonts.googleapis.com/css2?family=Rajdhani:wght@700&family=DM+Sans:wght@400;500;600&display=swap');

  .usb {
    background: #0d1320;
    border-bottom: 1px solid rgba(255,255,255,0.08);
    height: 52px; padding: 0 24px;
    display: flex; align-items: center; justify-content: space-between;
    flex-shrink: 0;
    font-family: 'DM Sans', sans-serif;
  }

  /* Brand */
  .usb-brand {
    font-family: 'Rajdhani', sans-serif;
    font-size: 1.1rem; font-weight: 700;
    letter-spacing: .12em; color: #fff; cursor: pointer;
    flex-shrink: 0;
  }

  /* Links */
  .usb-links { display: flex; align-items: center; }
  .usb-link {
    padding: 8px 18px 6px; font-size: .84rem; font-weight: 500;
    color: #6b7a99; cursor: pointer; border: none; background: none;
    font-family: 'DM Sans', sans-serif;
    border-bottom: 2px solid transparent;
    transition: color .2s; white-space: nowrap;
  }
  .usb-link:hover { color: #e8edf5; }
  .usb-link.active { color: #3b82f6; border-bottom-color: #3b82f6; }

  /* Right side */
  .usb-right { display: flex; align-items: center; gap: 12px; }

  /* Alert bell */
  .usb-bell {
    position: relative; cursor: pointer;
    width: 34px; height: 34px; border-radius: 8px;
    background: rgba(255,255,255,0.04);
    border: 1px solid rgba(255,255,255,0.08);
    display: flex; align-items: center; justify-content: center;
    color: #6b7a99; transition: all .2s;
  }
  .usb-bell:hover { color: #e8edf5; border-color: rgba(255,255,255,0.14); }
  .usb-bell-dot {
    position: absolute; top: 6px; right: 6px;
    width: 7px; height: 7px; border-radius: 50%;
    background: #ef4444;
    border: 1.5px solid #0d1320;
  }

  /* Profile */
  .usb-profile { display: flex; align-items: center; gap: 9px; cursor: pointer; }
  .usb-avatar {
    width: 34px; height: 34px; border-radius: 50%;
    background: rgba(59,130,246,.18);
    border: 1.5px solid #3b82f6;
    display: flex; align-items: center; justify-content: center;
    font-size: .72rem; font-weight: 700; color: #3b82f6;
  }
  .usb-pname { font-size: .84rem; font-weight: 500; color: #e8edf5; }

  /* Back to home */
  .usb-home {
    padding: 6px 12px; border-radius: 7px;
    border: 1px solid rgba(255,255,255,0.1);
    background: transparent; color: #6b7a99;
    font-size: .76rem; font-weight: 500; font-family: inherit;
    cursor: pointer; transition: all .2s;
  }
  .usb-home:hover { color: #e8edf5; border-color: rgba(255,255,255,0.2); }
`;

const NAV_ITEMS = ["Dashboard", "Safety Tips", "Emergency Contacts", "Resources"];

export default function UserSidebar({ active = "Dashboard", onNavClick }: UserSidebarProps) {
  const navigate = useNavigate();

  return (
    <>
      <style>{styles}</style>
      <nav className="usb">
        {/* Brand */}
        <span className="usb-brand" onClick={() => navigate("/")}>CRISISNET</span>

        {/* Nav links */}
        <div className="usb-links">
          {NAV_ITEMS.map(item => (
            <button
              key={item}
              className={`usb-link${active === item ? " active" : ""}`}
              onClick={() => onNavClick?.(item)}
            >
              {item}
            </button>
          ))}
        </div>

        {/* Right */}
        <div className="usb-right">
          {/* Alert bell */}
          <div className="usb-bell">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 22c1.1 0 2-.9 2-2h-4c0 1.1.9 2 2 2zm6-6v-5c0-3.07-1.63-5.64-4.5-6.32V4c0-.83-.67-1.5-1.5-1.5s-1.5.67-1.5 1.5v.68C7.64 5.36 6 7.92 6 11v5l-2 2v1h16v-1l-2-2z"/>
            </svg>
            <div className="usb-bell-dot" />
          </div>

          {/* Back to role select */}
          <button className="usb-home" onClick={() => navigate("/")}>← Home</button>

          {/* Profile */}
          <div className="usb-profile">
            <div className="usb-avatar">US</div>
            <span className="usb-pname">User Profile</span>
          </div>
        </div>
      </nav>
    </>
  );
}