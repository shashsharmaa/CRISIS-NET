import { useState } from "react";
import { useNavigate } from "react-router-dom"; 
const styles = `
  @import url('https://fonts.googleapis.com/css2?family=Rajdhani:wght@500;600;700&family=Inter:wght@300;400;500&display=swap');

  * { margin: 0; padding: 0; box-sizing: border-box; }

  :root {
    --bg-deep: #0d1117;
    --bg-card: #161b22;
    --bg-card-hover: #1c2330;
    --border: rgba(255,255,255,0.07);
    --border-hover: rgba(255,255,255,0.14);
    --text-primary: #e6edf3;
    --text-muted: #8b949e;
    --accent-blue: #2563eb;
    --accent-blue-glow: rgba(37,99,235,0.35);
    --accent-red: #dc2626;
    --accent-red-glow: rgba(220,38,38,0.3);
    --icon-bg: #21262d;
  }

  .crisisnet-root {
    min-height: 100vh;
    background-color: var(--bg-deep);
    background-image:
      radial-gradient(ellipse 80% 50% at 50% -20%, rgba(37,99,235,0.12), transparent),
      radial-gradient(ellipse 60% 40% at 80% 80%, rgba(15,20,30,0.8), transparent);
    font-family: 'Inter', sans-serif;
    color: var(--text-primary);
    display: flex;
    flex-direction: column;
    position: relative;
    overflow: hidden;
  }

  /* Subtle grid overlay */
  .crisisnet-root::before {
    content: '';
    position: fixed;
    inset: 0;
    background-image:
      linear-gradient(rgba(255,255,255,0.015) 1px, transparent 1px),
      linear-gradient(90deg, rgba(255,255,255,0.015) 1px, transparent 1px);
    background-size: 60px 60px;
    pointer-events: none;
    z-index: 0;
  }

  /* ── Header ── */
  .header {
    position: relative;
    z-index: 1;
    display: flex;
    flex-direction: column;
    align-items: center;
    padding: 52px 24px 0;
    animation: fadeDown 0.6s ease both;
  }

  .logo-row {
    display: flex;
    align-items: center;
    gap: 14px;
  }

  .logo-icon {
    width: 44px;
    height: 44px;
    position: relative;
    display: flex;
    align-items: center;
    justify-content: center;
  }

  .logo-icon svg {
    filter: drop-shadow(0 0 8px rgba(37,99,235,0.7));
  }

  .logo-text {
    font-family: 'Rajdhani', sans-serif;
    font-size: 2.4rem;
    font-weight: 700;
    letter-spacing: 0.12em;
    color: #fff;
  }

  .tagline {
    margin-top: 14px;
    font-size: 0.875rem;
    font-weight: 500;
    letter-spacing: 0.08em;
    color: #4d88e0;
    text-transform: uppercase;
  }

  /* ── Main content ── */
  .main {
    position: relative;
    z-index: 1;
    flex: 1;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    padding: 60px 24px;
  }

  .select-title {
    font-family: 'Rajdhani', sans-serif;
    font-size: 2rem;
    font-weight: 600;
    letter-spacing: 0.04em;
    color: var(--text-primary);
    margin-bottom: 10px;
    animation: fadeUp 0.5s 0.2s ease both;
  }

  .select-sub {
    font-size: 0.9rem;
    color: var(--text-muted);
    margin-bottom: 48px;
    animation: fadeUp 0.5s 0.3s ease both;
  }

  /* ── Cards ── */
  .cards {
    display: flex;
    gap: 28px;
    flex-wrap: wrap;
    justify-content: center;
    animation: fadeUp 0.5s 0.4s ease both;
  }

  .card {
    background: var(--bg-card);
    border: 1px solid var(--border);
    border-radius: 16px;
    width: 340px;
    padding: 44px 36px 40px;
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 0;
    transition: border-color 0.25s, background 0.25s, box-shadow 0.25s, transform 0.25s;
    cursor: default;
  }

  .card:hover {
    background: var(--bg-card-hover);
    border-color: var(--border-hover);
    transform: translateY(-4px);
  }

  .card.user:hover {
    box-shadow: 0 16px 48px rgba(37,99,235,0.12), 0 0 0 1px rgba(37,99,235,0.15);
  }

  .card.admin:hover {
    box-shadow: 0 16px 48px rgba(220,38,38,0.1), 0 0 0 1px rgba(220,38,38,0.12);
  }

  .icon-wrap {
    width: 68px;
    height: 68px;
    border-radius: 50%;
    background: var(--icon-bg);
    display: flex;
    align-items: center;
    justify-content: center;
    margin-bottom: 24px;
    transition: background 0.25s;
  }

  .card.user:hover .icon-wrap {
    background: rgba(37,99,235,0.15);
  }

  .card.admin:hover .icon-wrap {
    background: rgba(220,38,38,0.12);
  }

  .card-title {
    font-family: 'Rajdhani', sans-serif;
    font-size: 1.4rem;
    font-weight: 600;
    letter-spacing: 0.05em;
    margin-bottom: 14px;
    color: var(--text-primary);
  }

  .card-desc {
    font-size: 0.875rem;
    color: var(--text-muted);
    text-align: center;
    line-height: 1.6;
    margin-bottom: 32px;
  }

  /* ── Buttons ── */
  .btn {
    width: 100%;
    padding: 14px 24px;
    border-radius: 8px;
    font-family: 'Inter', sans-serif;
    font-size: 0.875rem;
    font-weight: 500;
    letter-spacing: 0.04em;
    cursor: pointer;
    transition: all 0.2s;
    border: none;
  }

  .btn-user {
    background: var(--accent-blue);
    color: #fff;
    box-shadow: 0 4px 20px var(--accent-blue-glow);
  }

  .btn-user:hover {
    background: #1d4ed8;
    box-shadow: 0 6px 28px rgba(37,99,235,0.5);
    transform: translateY(-1px);
  }

  .btn-user:active { transform: translateY(0); }

  .btn-admin {
    background: transparent;
    color: var(--accent-red);
    border: 1.5px solid var(--accent-red);
    box-shadow: 0 0 0 rgba(220,38,38,0);
  }

  .btn-admin:hover {
    background: rgba(220,38,38,0.08);
    box-shadow: 0 4px 20px var(--accent-red-glow);
    transform: translateY(-1px);
  }

  .btn-admin:active { transform: translateY(0); }

  /* ── Footer ── */
  .footer {
    position: relative;
    z-index: 1;
    border-top: 1px solid var(--border);
    padding: 24px 48px;
    display: flex;
    align-items: center;
    justify-content: space-between;
    flex-wrap: wrap;
    gap: 16px;
  }

  .footer-brand {
    display: flex;
    flex-direction: column;
    gap: 4px;
  }

  .footer-brand-name {
    font-family: 'Rajdhani', sans-serif;
    font-size: 1rem;
    font-weight: 700;
    letter-spacing: 0.1em;
    color: var(--text-primary);
  }

  .footer-copy {
    font-size: 0.72rem;
    color: var(--text-muted);
    letter-spacing: 0.03em;
  }

  .footer-links {
    display: flex;
    gap: 28px;
    flex-wrap: wrap;
  }

  .footer-links a {
    font-size: 0.72rem;
    letter-spacing: 0.08em;
    color: var(--text-muted);
    text-decoration: none;
    text-transform: uppercase;
    transition: color 0.2s;
  }

  .footer-links a:hover { color: var(--text-primary); }

  /* ── Animations ── */
  @keyframes fadeDown {
    from { opacity: 0; transform: translateY(-16px); }
    to   { opacity: 1; transform: translateY(0); }
  }

  @keyframes fadeUp {
    from { opacity: 0; transform: translateY(16px); }
    to   { opacity: 1; transform: translateY(0); }
  }
`;

const UserIcon = () => (
  <svg width="28" height="28" viewBox="0 0 24 24" fill="none">
    <circle cx="12" cy="8" r="4" fill="#8b949e" />
    <path d="M4 20c0-4 3.582-7 8-7s8 3 8 7" fill="#8b949e" />
  </svg>
);

const AdminIcon = () => (
  <svg width="28" height="28" viewBox="0 0 24 24" fill="none">
    <path
      d="M12 2L4 6v6c0 5.25 3.5 10.15 8 11.35C16.5 22.15 20 17.25 20 12V6L12 2z"
      fill="#8b949e"
    />
  </svg>
);

const AtIcon = () => (
  <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
    <circle cx="16" cy="16" r="14" stroke="#2563eb" strokeWidth="2" />
    <circle cx="16" cy="16" r="6" stroke="#2563eb" strokeWidth="2" />
    <path d="M22 16c0 3.5 1 6 4 6" stroke="#2563eb" strokeWidth="2" strokeLinecap="round" />
  </svg>
);

export default function CrisisNet() {
     const navigate = useNavigate();   
     const [selected, setSelected] = useState<"user" | "admin" | null>(null);

     const handleUser = () => {
       setSelected("user");
       navigate("/user");
     };
     const handleAdmin = () => navigate("/admin-login");

  return (
    <>
      <style>{styles}</style>
      <div className="crisisnet-root">

        {/* Header */}
        <header className="header">
          <div className="logo-row">
            <div className="logo-icon"><AtIcon /></div>
            <span className="logo-text">CRISISNET</span>
          </div>
          <p className="tagline">Real-time Disaster Response System</p>
        </header>

        {/* Main */}
        <main className="main">
          <h2 className="select-title">Select Your Role</h2>
          <p className="select-sub">Choose how you want to access the platform</p>

          <div className="cards">
            {/* User Card */}
            <div className="card user">
              <div className="icon-wrap"><UserIcon /></div>
              <h3 className="card-title">User</h3>
              <p className="card-desc">
                Request help, view safe zones, and access emergency support.
              </p>
              <button className="btn btn-user" onClick={handleUser}>
                Continue as User
              </button>
            </div>

            {/* Admin Card */}
            <div className="card admin">
              <div className="icon-wrap"><AdminIcon /></div>
              <h3 className="card-title">Admin</h3>
              <p className="card-desc">
                Manage emergency requests and coordinate rescue operations.
              </p>
              <button className="btn btn-admin" onClick={handleAdmin}> 
                Login as Admin
              </button>
            </div>
          </div>

          {selected && (
            <p style={{
              marginTop: 32,
              fontSize: "0.85rem",
              color: selected === "user" ? "#2563eb" : "#dc2626",
              animation: "fadeUp 0.3s ease both",
              letterSpacing: "0.04em"
            }}>
              {selected === "user"
                ? "✓ Continuing as User — redirecting…"
                : "✓ Admin login initiated — redirecting…"}
            </p>
          )}
        </main>

        {/* Footer */}
        <footer className="footer">
          <div className="footer-brand">
            <span className="footer-brand-name">CRISISNET</span>
            <span className="footer-copy">© 2024 CRISISNET GLOBAL COMMAND. ALL RIGHTS RESERVED.</span>
          </div>
          <nav className="footer-links">
            <a href="#">Security Protocol</a>
            <a href="#">Privacy Policy</a>
            <a href="#">Terms of Service</a>
            <a href="#">Operational Compliance</a>
          </nav>
        </footer>

      </div>
    </>
  );
}