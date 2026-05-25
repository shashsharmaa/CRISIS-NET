import { useState } from "react";
import { useNavigate } from "react-router-dom";

const styles = `
  @import url('https://fonts.googleapis.com/css2?family=Rajdhani:wght@600;700&family=DM+Sans:wght@400;500;600&display=swap');
  *, *::before, *::after { margin: 0; padding: 0; box-sizing: border-box; }
  :root {
    --bg:      #0f1623;
    --nav:     #0d1320;
    --card:    #182030;
    --card2:   #1e2a3c;
    --input:   #1a2438;
    --border:  rgba(255,255,255,0.09);
    --border2: rgba(255,255,255,0.15);
    --txt:     #e8edf5;
    --muted:   #6b7a99;
    --blue:    #3b82f6;
    --green:   #22c55e;
    --sos-bg:  #f4a896;
    --sos-txt: #5c1a0e;
    --map-bg:  #7a8fa0;
    --font-h:  'Rajdhani', sans-serif;
    --font-b:  'DM Sans', sans-serif;
  }
  body { background: var(--bg); font-family: var(--font-b); color: var(--txt); }

  .ud { display: flex; flex-direction: column; height: 100vh; overflow: hidden; }

  /* Navbar */
  .ud-nav {
    background: var(--nav); border-bottom: 1px solid var(--border);
    height: 52px; padding: 0 24px;
    display: flex; align-items: center; justify-content: space-between; flex-shrink: 0;
  }
  .ud-brand { font-family: var(--font-h); font-size: 1.1rem; font-weight: 700; letter-spacing: .12em; color: #fff; cursor: pointer; }
  .ud-navlinks { display: flex; align-items: center; }
  .ud-nl {
    padding: 8px 18px 6px; font-size: .84rem; font-weight: 500; color: var(--muted);
    cursor: pointer; border: none; background: none; font-family: var(--font-b);
    border-bottom: 2px solid transparent; transition: color .2s; white-space: nowrap;
  }
  .ud-nl:hover { color: var(--txt); }
  .ud-nl.active { color: var(--blue); border-bottom-color: var(--blue); }
  .ud-profile { display: flex; align-items: center; gap: 10px; cursor: pointer; }
  .ud-avatar {
    width: 34px; height: 34px; border-radius: 50%;
    background: rgba(59,130,246,.18); border: 1.5px solid var(--blue);
    display: flex; align-items: center; justify-content: center;
    font-size: .72rem; font-weight: 700; color: var(--blue);
  }
  .ud-pname { font-size: .84rem; font-weight: 500; color: var(--txt); }

  /* Body */
  .ud-body { flex: 1; display: grid; grid-template-columns: 370px 1fr; overflow: hidden; }

  /* Left */
  .ud-left {
    border-right: 1px solid var(--border); overflow-y: auto;
    padding: 18px 15px; display: flex; flex-direction: column; gap: 13px; background: var(--bg);
  }
  .ud-left::-webkit-scrollbar { width: 3px; }
  .ud-left::-webkit-scrollbar-thumb { background: var(--border2); border-radius: 3px; }

  /* Cards */
  .s-card { background: var(--card); border: 1px solid var(--border); border-radius: 14px; padding: 18px 20px; }
  .s-head {
    display: flex; align-items: center; gap: 10px;
    font-family: var(--font-h); font-size: 1.1rem; font-weight: 700;
    letter-spacing: .04em; margin-bottom: 16px; color: var(--txt);
  }

  /* Form */
  .f-group { margin-bottom: 13px; }
  .f-label { display: block; font-size: .63rem; font-weight: 700; letter-spacing: .13em; text-transform: uppercase; color: var(--muted); margin-bottom: 5px; }
  .f-input, .f-select, .f-textarea {
    width: 100%; background: var(--input); border: 1px solid rgba(255,255,255,0.1);
    border-radius: 8px; padding: 11px 13px; color: var(--txt);
    font-family: var(--font-b); font-size: .87rem; outline: none;
    transition: border-color .2s, box-shadow .2s;
  }
  .f-input::placeholder, .f-textarea::placeholder { color: #3f5070; }
  .f-input:focus, .f-select:focus, .f-textarea:focus {
    border-color: rgba(59,130,246,.5); box-shadow: 0 0 0 3px rgba(59,130,246,.1);
  }
  .f-select {
    appearance: none; cursor: pointer;
    background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='%236b7a99'%3E%3Cpath d='M7 10l5 5 5-5z'/%3E%3C/svg%3E");
    background-repeat: no-repeat; background-position: right 11px center; background-size: 20px;
  }
  .f-select option { background: #1a2438; }
  .f-textarea { resize: vertical; min-height: 100px; line-height: 1.6; }

  /* SOS Button — coral salmon bg with dark text, exactly like screenshot */
  .sos-btn {
    width: 100%; padding: 15px; border-radius: 10px; border: none;
    background: var(--sos-bg); color: var(--sos-txt);
    font-family: var(--font-b); font-size: .95rem; font-weight: 700;
    cursor: pointer; display: flex; align-items: center; justify-content: center; gap: 10px;
    transition: all .2s; margin-top: 4px;
  }
  .sos-btn:hover { background: #f09b87; box-shadow: 0 6px 24px rgba(244,168,150,.35); transform: translateY(-1px); }
  .sos-btn:active { transform: translateY(0); }
  .sos-btn.sent { background: rgba(34,197,94,.18); color: var(--green); border: 1px solid rgba(34,197,94,.4); }

  /* Contacts */
  .c-row {
    background: var(--card2); border: 1px solid var(--border); border-radius: 10px;
    padding: 12px 14px; display: flex; align-items: center; justify-content: space-between;
    margin-bottom: 9px; transition: border-color .2s;
  }
  .c-row:last-child { margin-bottom: 0; }
  .c-row:hover { border-color: var(--border2); }
  .c-name { font-size: .9rem; font-weight: 600; margin-bottom: 3px; color: var(--txt); }
  .c-num  { font-size: .75rem; color: var(--muted); }
  .call-btn {
    width: 38px; height: 38px; border-radius: 50%;
    background: rgba(59,130,246,.12); border: 1px solid rgba(59,130,246,.28);
    color: var(--blue); display: flex; align-items: center; justify-content: center;
    cursor: pointer; transition: all .2s; flex-shrink: 0;
  }
  .call-btn:hover { background: rgba(59,130,246,.22); border-color: var(--blue); box-shadow: 0 0 12px rgba(59,130,246,.3); }

  /* Safety tips */
  .tips-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; }
  .tip-cell {
    background: var(--card2); border: 1px solid var(--border); border-radius: 10px;
    padding: 16px 10px; display: flex; flex-direction: column; align-items: center; gap: 9px;
    cursor: pointer; transition: all .2s;
  }
  .tip-cell:hover { border-color: rgba(59,130,246,.4); background: rgba(59,130,246,.06); transform: translateY(-2px); }
  .tip-cell svg { color: var(--txt); }
  .tip-name { font-size: .8rem; font-weight: 500; color: var(--txt); }

  /* Map */
  .ud-map { position: relative; overflow: hidden; background: var(--map-bg); }

  .map-status {
    position: absolute; top: 16px; left: 16px; z-index: 10;
    background: rgba(15,22,35,.92); border: 1px solid rgba(255,255,255,.14);
    border-radius: 10px; padding: 10px 16px;
  }
  .ms-lbl { font-size: .62rem; font-weight: 700; letter-spacing: .12em; text-transform: uppercase; color: var(--muted); }
  .ms-val { display: flex; align-items: center; gap: 7px; font-size: .85rem; font-weight: 600; color: #f87171; margin-top: 4px; }
  .ms-dot { width: 8px; height: 8px; border-radius: 50%; background: #f87171; animation: blink 2s ease-in-out infinite; }

  .locate-btn {
    position: absolute; top: 16px; right: 16px; z-index: 10;
    width: 42px; height: 42px; border-radius: 50%;
    background: rgba(15,22,35,.88); border: 1px solid rgba(255,255,255,.18);
    color: var(--txt); display: flex; align-items: center; justify-content: center;
    cursor: pointer; transition: all .2s;
  }
  .locate-btn:hover { border-color: var(--blue); color: var(--blue); }

  .sos-fab {
    position: absolute; bottom: 64px; right: 16px; z-index: 10;
    width: 58px; height: 58px; border-radius: 50%;
    background: var(--sos-bg); color: var(--sos-txt);
    border: none; font-size: .75rem; font-weight: 800; letter-spacing: .04em;
    cursor: pointer; display: flex; align-items: center; justify-content: center;
    box-shadow: 0 0 0 5px rgba(244,168,150,.25), 0 8px 28px rgba(244,168,150,.4);
    animation: sosPulse 2.5s ease-in-out infinite; transition: transform .2s;
  }
  .sos-fab:hover { transform: scale(1.1); }

  .map-toggle {
    position: absolute; bottom: 16px; left: 16px; z-index: 10;
    display: flex; background: rgba(15,22,35,.92);
    border: 1px solid rgba(255,255,255,.14); border-radius: 9px; overflow: hidden;
  }
  .mt-btn {
    padding: 8px 18px; font-size: .8rem; font-weight: 500; cursor: pointer;
    background: none; border: none; color: var(--muted); font-family: var(--font-b); transition: all .2s;
  }
  .mt-btn.active { background: var(--card2); color: var(--txt); }

  .map-pin { position: absolute; z-index: 5; transform: translate(-50%, -100%); }

  @keyframes blink    { 0%,100%{opacity:1} 50%{opacity:.35} }
  @keyframes sosPulse {
    0%,100% { box-shadow: 0 0 0 5px rgba(244,168,150,.25), 0 8px 28px rgba(244,168,150,.4); }
    50%     { box-shadow: 0 0 0 12px rgba(244,168,150,.08), 0 8px 32px rgba(244,168,150,.55); }
  }
`;

/* Icons */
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
const PhoneIcon = () => (
  <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor">
    <path d="M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z"/>
  </svg>
);
const LocateIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
    <path d="M12 8c-2.21 0-4 1.79-4 4s1.79 4 4 4 4-1.79 4-4-1.79-4-4-4zm8.94 3c-.46-4.17-3.77-7.48-7.94-7.94V1h-2v2.06C6.83 3.52 3.52 6.83 3.06 11H1v2h2.06c.46 4.17 3.77 7.48 7.94 7.94V23h2v-2.06c4.17-.46 7.48-3.77 7.94-7.94H23v-2h-2.06z"/>
  </svg>
);
const MegaphoneIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
    <path d="M18 3v2h-2V3H8v2H6V3H4v18h2v-2h2v2h8v-2h2v2h2V3h-2zm-8 14H6v-2h4v2zm0-4H6v-2h4v2zm0-4H6V7h4v2zm10 8h-4v-2h4v2zm0-4h-4v-2h4v2zm0-4h-4V7h4v2z"/>
  </svg>
);

const CONTACTS = [
  { name: "Local Police",    num: "911" },
  { name: "Fire Department", num: "911" },
  { name: "Medical Rescue",  num: "1-800-MED-RESCUE" },
];
const TIPS = [
  { Icon: ShelterIcon,  label: "Shelter" },
  { Icon: SuppliesIcon, label: "Supplies" },
  { Icon: FirstAidIcon, label: "First Aid" },
  { Icon: EvacuateIcon, label: "Evacuate" },
];
const NAV_ITEMS = ["Dashboard", "Safety Tips", "Emergency Contacts", "Resources"];

/* Map pins */
const PinRed = () => (
  <svg width="30" height="38" viewBox="0 0 30 38" fill="none">
    <path d="M15 0C7.268 0 1 6.268 1 14c0 9.75 14 24 14 24S29 23.75 29 14C29 6.268 22.732 0 15 0z" fill="#f87171" fillOpacity=".92"/>
    <circle cx="15" cy="14" r="5" fill="rgba(255,255,255,0.3)"/>
  </svg>
);
const PinGreen = () => (
  <svg width="28" height="35" viewBox="0 0 28 35" fill="none">
    <path d="M14 0C6.268 0 0 6.268 0 14c0 9.75 14 21 14 21S28 23.75 28 14C28 6.268 21.732 0 14 0z" fill="#22c55e" fillOpacity=".92"/>
    <path d="M9 14l4 4 7-7" stroke="white" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

type FormData = {
  name: string;
  location: string;
  urgency: string;
  details: string;
};

export default function UserDashboard() {
  const navigate = useNavigate();
  const [activeNav, setActiveNav] = useState("Dashboard");
  const [mapMode,   setMapMode]   = useState("Satellite");
  const [form, setForm] = useState<FormData>({ name: "", location: "", urgency: "high", details: "" });
  const [sent, setSent] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  const set = (k: keyof FormData, v: string) => setForm(p => ({ ...p, [k]: v }));

  const handleSOS = () => {
    if (!form.name.trim() || !form.location.trim()) {
      setErrorMsg("Please fill in your name and location.");
      return;
    }
    setSent(true);
    setTimeout(() => setSent(false), 4000);
  };

  return (
    <>
      <style>{styles}</style>
      <div className="ud">

        {/* Navbar */}
        <nav className="ud-nav">
          <span className="ud-brand" onClick={() => navigate("/")}>CRISISNET</span>
          <div className="ud-navlinks">
            {NAV_ITEMS.map(n => (
              <button key={n} className={`ud-nl${activeNav === n ? " active" : ""}`}
                onClick={() => setActiveNav(n)}>{n}</button>
            ))}
          </div>
          <div className="ud-profile" onClick={() => navigate("/")}>
            <div className="ud-avatar">US</div>
            <span className="ud-pname">User Profile</span>
          </div>
        </nav>

        {/* Body */}
        <div className="ud-body">

          {/* LEFT */}
          <div className="ud-left">

            {/* Distress Form */}
            <div className="s-card">
              <div className="s-head">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="#f87171">
                  <path d="M12 2l2.4 7.4H22l-6.2 4.5 2.4 7.4L12 17l-6.2 4.3 2.4-7.4L2 9.4h7.6z"/>
                </svg>
                Distress Form
              </div>

              <div className="f-group">
                <label className="f-label">Name</label>
                <input className="f-input" placeholder="Enter full name"
                  value={form.name} onChange={e => set("name", e.target.value)} />
              </div>
              <div className="f-group">
                <label className="f-label">Area / Location</label>
                <input className="f-input" placeholder="E.g., Sector 4, Downtown"
                  value={form.location} onChange={e => set("location", e.target.value)} />
              </div>
              <div className="f-group">
                <label className="f-label">Urgency Level</label>
                <select className="f-select" value={form.urgency} onChange={e => set("urgency", e.target.value)}>
                  <option value="critical">Critical — Life Threatening</option>
                  <option value="high">High — Immediate Danger</option>
                  <option value="medium">Medium — Need Assistance</option>
                  <option value="low">Low — General Support</option>
                </select>
              </div>
              <div className="f-group">
                <label className="f-label">Situation Details</label>
                <textarea className="f-textarea" placeholder="Describe the current situation..."
                  value={form.details} onChange={e => set("details", e.target.value)} />
              </div>

              <button className={`sos-btn${sent ? " sent" : ""}`} onClick={handleSOS}>
                {sent ? <>✓ &nbsp;SOS Request Sent!</> : <><MegaphoneIcon /> Send SOS Request</>}
              </button>
              {errorMsg && <div style={{ color: '#f87171', fontSize: '0.75rem', marginTop: '8px' }}>{errorMsg}</div>}
            </div>

            {/* Emergency Contacts */}
            <div className="s-card">
              <div className="s-head">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="#94a3b8">
                  <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 15v-4H7l5-8v4h4l-5 8z"/>
                </svg>
                Emergency Contacts
              </div>
              {CONTACTS.map(c => (
                <div key={c.name} className="c-row">
                  <div>
                    <div className="c-name">{c.name}</div>
                    <div className="c-num">{c.num}</div>
                  </div>
                  <button className="call-btn" onClick={() => window.open(`tel:${c.num}`)}>
                    <PhoneIcon />
                  </button>
                </div>
              ))}
            </div>

            {/* Safety Tips */}
            <div className="s-card">
              <div className="s-head">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="#94a3b8">
                  <path d="M12 1L3 5v6c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V5l-9-4z"/>
                </svg>
                Safety Tips
              </div>
              <div className="tips-grid">
                {TIPS.map(({ Icon, label }) => (
                  <div key={label} className="tip-cell">
                    <Icon />
                    <span className="tip-name">{label}</span>
                  </div>
                ))}
              </div>
            </div>

          </div>

          {/* RIGHT — Map */}
          <div className="ud-map">
            <svg viewBox="0 0 800 600" preserveAspectRatio="xMidYMid slice"
              style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}>
              <rect width="800" height="600" fill="#7a8fa0"/>
              {/* Road grid */}
              <path d="M0,180 Q400,168 800,182" stroke="rgba(255,255,255,0.2)" strokeWidth="6" fill="none"/>
              <path d="M0,360 Q400,350 800,364" stroke="rgba(255,255,255,0.2)" strokeWidth="6" fill="none"/>
              <path d="M0,490 Q800,485 800,492"  stroke="rgba(255,255,255,0.14)" strokeWidth="4" fill="none"/>
              <path d="M210,0 Q212,300 210,600"   stroke="rgba(255,255,255,0.18)" strokeWidth="5" fill="none"/>
              <path d="M430,0 Q432,300 430,600"   stroke="rgba(255,255,255,0.18)" strokeWidth="5" fill="none"/>
              <path d="M650,0 Q652,300 650,600"   stroke="rgba(255,255,255,0.14)" strokeWidth="4" fill="none"/>
              {/* Secondary */}
              <path d="M0,90  Q800,88 800,90"    stroke="rgba(255,255,255,0.1)" strokeWidth="2" fill="none"/>
              <path d="M0,280 Q800,278 800,280"  stroke="rgba(255,255,255,0.1)" strokeWidth="2" fill="none"/>
              <path d="M0,430 Q800,428 800,430"  stroke="rgba(255,255,255,0.1)" strokeWidth="2" fill="none"/>
              <path d="M105,0 Q107,600 105,600"  stroke="rgba(255,255,255,0.1)" strokeWidth="2" fill="none"/>
              <path d="M320,0 Q322,600 320,600"  stroke="rgba(255,255,255,0.1)" strokeWidth="2" fill="none"/>
              <path d="M540,0 Q542,600 540,600"  stroke="rgba(255,255,255,0.1)" strokeWidth="2" fill="none"/>
              <path d="M735,0 Q737,600 735,600"  stroke="rgba(255,255,255,0.1)" strokeWidth="2" fill="none"/>
              {/* Diagonals */}
              <path d="M0,0 Q400,260 800,600"   stroke="rgba(255,255,255,0.08)" strokeWidth="3" fill="none"/>
              <path d="M800,0 Q400,260 0,600"   stroke="rgba(255,255,255,0.08)" strokeWidth="3" fill="none"/>
              {/* Blocks */}
              {[[225,20,175,130],[450,20,170,130],[670,20,115,130],
                [225,200,175,120],[450,200,170,120],[670,200,115,120],
                [225,390,175,85], [450,390,170,85],[670,390,115,85],
                [225,495,175,80], [450,495,170,80],
              ].map(([x,y,w,h],i) => (
                <rect key={i} x={x} y={y} width={w} height={h} fill="rgba(0,0,0,0.1)" rx="4"/>
              ))}
            </svg>

            {/* Pins */}
            <div className="map-pin" style={{ top: "40%", left: "33%" }}><PinRed /></div>
            <div className="map-pin" style={{ top: "68%", left: "57%" }}><PinRed /></div>
            <div className="map-pin" style={{ top: "54%", left: "66%" }}><PinGreen /></div>

            {/* Status */}
            <div className="map-status">
              <div className="ms-lbl">Status</div>
              <div className="ms-val"><div className="ms-dot"/>Active Crisis Zone</div>
            </div>

            {/* Locate */}
            <button className="locate-btn"><LocateIcon /></button>

            {/* SOS FAB */}
            <button className="sos-fab" onClick={handleSOS}>SOS</button>

            {/* Toggle */}
            <div className="map-toggle">
              {["Map", "Satellite"].map(m => (
                <button key={m} className={`mt-btn${mapMode === m ? " active" : ""}`}
                  onClick={() => setMapMode(m)}>{m}</button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </>
  );
}