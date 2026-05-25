import { useState, type KeyboardEvent } from "react";
import { useNavigate } from "react-router-dom";  

const styles = `
  @import url('https://fonts.googleapis.com/css2?family=Rajdhani:wght@500;600;700&family=Inter:wght@300;400;500;600&display=swap');

  * { margin: 0; padding: 0; box-sizing: border-box; }

  :root {
    --bg-deep: #0d1117;
    --bg-card: #161b22;
    --bg-input: #1c2330;
    --border: rgba(255,255,255,0.07);
    --border-focus: rgba(37,99,235,0.6);
    --text-primary: #e6edf3;
    --text-muted: #8b949e;
    --accent-blue: #2563eb;
    --accent-blue-hover: #1d4ed8;
    --accent-blue-glow: rgba(37,99,235,0.4);
    --error: #ef4444;
    --success: #22c55e;
  }

  .al-root {
    min-height: 100vh;
    background-color: var(--bg-deep);
    background-image:
      radial-gradient(ellipse 70% 50% at 50% -10%, rgba(37,99,235,0.1), transparent),
      radial-gradient(ellipse 50% 40% at 90% 90%, rgba(10,15,25,0.9), transparent);
    font-family: 'Inter', sans-serif;
    color: var(--text-primary);
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    padding: 24px;
    position: relative;
    overflow: hidden;
  }

  /* Grid overlay */
  .al-root::before {
    content: '';
    position: fixed;
    inset: 0;
    background-image:
      linear-gradient(rgba(255,255,255,0.013) 1px, transparent 1px),
      linear-gradient(90deg, rgba(255,255,255,0.013) 1px, transparent 1px);
    background-size: 60px 60px;
    pointer-events: none;
  }

  /* ── Card ── */
  .al-card {
    position: relative;
    z-index: 1;
    width: 100%;
    max-width: 400px;
    background: var(--bg-card);
    border: 1px solid var(--border);
    border-radius: 16px;
    overflow: hidden;
    animation: fadeUp 0.5s ease both;
    box-shadow: 0 24px 80px rgba(0,0,0,0.4);
  }

  /* ── Card header ── */
  .al-header {
    padding: 40px 40px 32px;
    text-align: center;
    border-bottom: 1px solid var(--border);
  }

  .al-logo {
    font-family: 'Rajdhani', sans-serif;
    font-size: 2.2rem;
    font-weight: 700;
    letter-spacing: 0.1em;
    color: #fff;
    margin-bottom: 8px;
  }

  .al-subtitle {
    font-size: 0.95rem;
    font-weight: 500;
    color: var(--text-muted);
    letter-spacing: 0.02em;
  }

  /* ── Card body ── */
  .al-body {
    padding: 36px 40px 32px;
    display: flex;
    flex-direction: column;
    gap: 20px;
  }

  .al-field {
    display: flex;
    flex-direction: column;
    gap: 8px;
  }

  .al-label {
    font-size: 0.7rem;
    font-weight: 600;
    letter-spacing: 0.1em;
    color: var(--text-muted);
    text-transform: uppercase;
  }

  .al-input-wrap {
    position: relative;
    display: flex;
    align-items: center;
  }

  .al-input-icon {
    position: absolute;
    left: 14px;
    color: var(--text-muted);
    display: flex;
    align-items: center;
    pointer-events: none;
    transition: color 0.2s;
  }

  .al-input {
    width: 100%;
    background: var(--bg-input);
    border: 1px solid rgba(255,255,255,0.1);
    border-radius: 8px;
    padding: 13px 14px 13px 42px;
    color: var(--text-primary);
    font-family: 'Inter', sans-serif;
    font-size: 0.9rem;
    outline: none;
    transition: border-color 0.2s, box-shadow 0.2s;
    caret-color: var(--accent-blue);
  }

  .al-input::placeholder { color: #4d5566; }

  .al-input:focus {
    border-color: var(--border-focus);
    box-shadow: 0 0 0 3px rgba(37,99,235,0.12);
  }

  .al-input:focus + .al-input-icon-right,
  .al-input-wrap:focus-within .al-input-icon {
    color: var(--accent-blue);
  }

  /* show/hide password toggle */
  .al-toggle {
    position: absolute;
    right: 14px;
    background: none;
    border: none;
    cursor: pointer;
    color: var(--text-muted);
    display: flex;
    align-items: center;
    padding: 0;
    transition: color 0.2s;
  }
  .al-toggle:hover { color: var(--text-primary); }

  .al-forgot {
    text-align: right;
    margin-top: -8px;
  }

  .al-forgot a {
    font-size: 0.8rem;
    color: var(--accent-blue);
    text-decoration: none;
    transition: color 0.2s;
  }
  .al-forgot a:hover { color: #60a5fa; text-decoration: underline; }

  /* error message */
  .al-error {
    background: rgba(239,68,68,0.1);
    border: 1px solid rgba(239,68,68,0.3);
    border-radius: 8px;
    padding: 10px 14px;
    font-size: 0.82rem;
    color: #f87171;
    text-align: center;
    animation: shake 0.35s ease;
  }

  /* ── Login button ── */
  .al-btn {
    width: 100%;
    padding: 15px;
    border-radius: 8px;
    border: none;
    background: var(--accent-blue);
    color: #fff;
    font-family: 'Inter', sans-serif;
    font-size: 0.95rem;
    font-weight: 600;
    letter-spacing: 0.04em;
    cursor: pointer;
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 10px;
    transition: background 0.2s, box-shadow 0.2s, transform 0.15s;
    box-shadow: 0 4px 20px var(--accent-blue-glow);
  }

  .al-btn:hover:not(:disabled) {
    background: var(--accent-blue-hover);
    box-shadow: 0 6px 28px rgba(37,99,235,0.55);
    transform: translateY(-1px);
  }

  .al-btn:active:not(:disabled) { transform: translateY(0); }

  .al-btn:disabled {
    opacity: 0.7;
    cursor: not-allowed;
  }

  /* spinner */
  .al-spinner {
    width: 18px; height: 18px;
    border: 2px solid rgba(255,255,255,0.3);
    border-top-color: #fff;
    border-radius: 50%;
    animation: spin 0.7s linear infinite;
  }

  /* ── Card footer ── */
  .al-footer-band {
    border-top: 1px solid var(--border);
    padding: 16px 40px;
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 10px;
  }

  .al-status-dot {
    width: 8px; height: 8px;
    border-radius: 50%;
    background: var(--success);
    box-shadow: 0 0 6px var(--success);
    animation: pulse 2s ease-in-out infinite;
  }

  .al-status-text {
    font-size: 0.72rem;
    font-weight: 600;
    letter-spacing: 0.12em;
    color: var(--text-muted);
    text-transform: uppercase;
  }

  /* ── Bottom copyright ── */
  .al-copyright {
    position: relative;
    z-index: 1;
    margin-top: 28px;
    font-size: 0.72rem;
    color: #3d4556;
    letter-spacing: 0.05em;
    text-align: center;
    line-height: 1.6;
    animation: fadeUp 0.5s 0.2s ease both;
  }

  /* ── Animations ── */
  @keyframes fadeUp {
    from { opacity: 0; transform: translateY(20px); }
    to   { opacity: 1; transform: translateY(0); }
  }

  @keyframes spin {
    to { transform: rotate(360deg); }
  }

  @keyframes pulse {
    0%, 100% { opacity: 1; }
    50%       { opacity: 0.5; }
  }

  @keyframes shake {
    0%,100% { transform: translateX(0); }
    20%     { transform: translateX(-6px); }
    40%     { transform: translateX(6px); }
    60%     { transform: translateX(-4px); }
    80%     { transform: translateX(4px); }
  }
`;

/* ── SVG icons ── */
const UserIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
    <path d="M12 12c2.7 0 4.8-2.1 4.8-4.8S14.7 2.4 12 2.4 7.2 4.5 7.2 7.2 9.3 12 12 12zm0 2.4c-3.2 0-9.6 1.6-9.6 4.8v2.4h19.2v-2.4c0-3.2-6.4-4.8-9.6-4.8z"/>
  </svg>
);

const LockIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
    <path d="M18 8h-1V6c0-2.76-2.24-5-5-5S7 3.24 7 6v2H6c-1.1 0-2 .9-2 2v10c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V10c0-1.1-.9-2-2-2zm-6 9c-1.1 0-2-.9-2-2s.9-2 2-2 2 .9 2 2-.9 2-2 2zm3.1-9H8.9V6c0-1.71 1.39-3.1 3.1-3.1 1.71 0 3.1 1.39 3.1 3.1v2z"/>
  </svg>
);

const ArrowIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
    <path d="M10 17l5-5-5-5v10zm11-5c0-5.52-4.48-10-10-10S1 6.48 1 12s4.48 10 10 10 10-4.48 10-10zm-18 0c0-4.42 3.58-8 8-8s8 3.58 8 8-3.58 8-8 8-8-3.58-8-8z"/>
  </svg>
);

const EyeIcon = ({ open }: { open: boolean }) => open ? (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
    <path d="M12 4.5C7 4.5 2.73 7.61 1 12c1.73 4.39 6 7.5 11 7.5s9.27-3.11 11-7.5c-1.73-4.39-6-7.5-11-7.5zM12 17c-2.76 0-5-2.24-5-5s2.24-5 5-5 5 2.24 5 5-2.24 5-5 5zm0-8c-1.66 0-3 1.34-3 3s1.34 3 3 3 3-1.34 3-3-1.34-3-3-3z"/>
  </svg>
) : (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
    <path d="M12 7c2.76 0 5 2.24 5 5 0 .65-.13 1.26-.36 1.83l2.92 2.92c1.51-1.26 2.7-2.89 3.43-4.75-1.73-4.39-6-7.5-11-7.5-1.4 0-2.74.25-3.98.7l2.16 2.16C10.74 7.13 11.35 7 12 7zM2 4.27l2.28 2.28.46.46C3.08 8.3 1.78 10.02 1 12c1.73 4.39 6 7.5 11 7.5 1.55 0 3.03-.3 4.38-.84l.42.42L19.73 22 21 20.73 3.27 3 2 4.27zM7.53 9.8l1.55 1.55c-.05.21-.08.43-.08.65 0 1.66 1.34 3 3 3 .22 0 .44-.03.65-.08l1.55 1.55c-.67.33-1.41.53-2.2.53-2.76 0-5-2.24-5-5 0-.79.2-1.53.53-2.2zm4.31-.78l3.15 3.15.02-.16c0-1.66-1.34-3-3-3l-.17.01z"/>
  </svg>
);

/* ── Component ── */
type AdminLoginProps = {
  onLoginSuccess?: () => void;
};

export default function AdminLogin({ onLoginSuccess }: AdminLoginProps) {
    const navigate = useNavigate();   
  const [email, setEmail]       = useState("");
  const [password, setPassword] = useState("");
  const [showPass, setShowPass] = useState(false);
  const [loading, setLoading]   = useState(false);
  const [error, setError]       = useState("");

  // Demo credentials — swap with real auth
  const ADMIN_EMAIL    = "admin@crisisnet.gov";
  const ADMIN_PASSWORD = "admin123";

  const handleLogin = async () => {
    setError("");
    if (!email.trim() || !password) {
      setError("Please fill in all fields.");
      return;
    }
    setLoading(true);
    // Simulate network call
    await new Promise(r => setTimeout(r, 1400));
    setLoading(false);

    if (email.trim() === ADMIN_EMAIL && password === ADMIN_PASSWORD) {
      onLoginSuccess?.();
      navigate("/dashboard")
    } else {
      setError("Invalid credentials. Access denied.");
    }
  };

  const handleKey = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") handleLogin();
  };

  return (
    <>
      <style>{styles}</style>
      <div className="al-root">

        {/* ── Login Card ── */}
        <div className="al-card">

          {/* Header */}
          <div className="al-header">
            <div className="al-logo">CRISISNET</div>
            <div className="al-subtitle">Admin Login</div>
          </div>

          {/* Body */}
          <div className="al-body">

            {/* Operator ID */}
            <div className="al-field">
              <label className="al-label">Operator ID / Email</label>
              <div className="al-input-wrap">
                <span className="al-input-icon"><UserIcon /></span>
                <input
                  className="al-input"
                  type="email"
                  placeholder="admin@crisisnet.gov"
                  value={email}
                  onChange={e => setEmail(e.target.value)}
                  onKeyDown={handleKey}
                  autoComplete="username"
                />
              </div>
            </div>

            {/* Passcode */}
            <div className="al-field">
              <label className="al-label">Passcode</label>
              <div className="al-input-wrap">
                <span className="al-input-icon"><LockIcon /></span>
                <input
                  className="al-input"
                  type={showPass ? "text" : "password"}
                  placeholder="••••••••"
                  value={password}
                  onChange={e => setPassword(e.target.value)}
                  onKeyDown={handleKey}
                  autoComplete="current-password"
                  style={{ paddingRight: 42 }}
                />
                <button
                  className="al-toggle"
                  onClick={() => setShowPass(v => !v)}
                  aria-label={showPass ? "Hide password" : "Show password"}
                >
                  <EyeIcon open={showPass} />
                </button>
              </div>
            </div>

            {/* Forgot password */}
            <div className="al-forgot">
              <a href="#">Forgot Password?</a>
            </div>

            {/* Error */}
            {error && <div className="al-error">{error}</div>}

            {/* Login button */}
            <button
              className="al-btn"
              onClick={handleLogin}
              disabled={loading}
            >
              {loading ? (
                <><div className="al-spinner" /> Authenticating…</>
              ) : (
                <><span>Login</span><ArrowIcon /></>
              )}
            </button>

          </div>

          {/* Status band */}
          <div className="al-footer-band">
            <div className="al-status-dot" />
            <span className="al-status-text">System Operational</span>
          </div>

        </div>

        {/* Copyright */}
        <p className="al-copyright">
          © 2024 CRISISNET GLOBAL COMMAND. RESTRICTED ACCESS.
        </p>

      </div>
    </>
  );
}