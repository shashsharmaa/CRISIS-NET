import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

/* ── Google Fonts ── */
const FONT_LINK = document.createElement("link");
FONT_LINK.rel = "stylesheet";
FONT_LINK.href = "https://fonts.googleapis.com/css2?family=Rajdhani:wght@500;600;700&family=DM+Sans:wght@300;400;500;600&display=swap";
document.head.appendChild(FONT_LINK);

/* ═══════════════════════════════════════════
   STYLES
═══════════════════════════════════════════ */
const styles = `
  *, *::before, *::after { margin:0; padding:0; box-sizing:border-box; }

  :root {
    --bg:        #0d1117;
    --sidebar:   #111620;
    --card:      #161c27;
    --card2:     #1a2130;
    --border:    rgba(255,255,255,0.07);
    --border2:   rgba(255,255,255,0.11);
    --txt:       #e2e8f0;
    --muted:     #64748b;
    --blue:      #2563eb;
    --blue-dim:  rgba(37,99,235,0.18);
    --green:     #22c55e;
    --orange:    #f97316;
    --red:       #ef4444;
    --red-dim:   rgba(239,68,68,0.15);
    --urgent:    #dc2626;
    --high:      #d97706;
    --font-head: 'Rajdhani', sans-serif;
    --font-body: 'DM Sans', sans-serif;
  }

  body { background: var(--bg); font-family: var(--font-body); color: var(--txt); }

  /* ── Layout ── */
  .db-shell { display:flex; height:100vh; overflow:hidden; }

  /* ── Sidebar ── */
  .db-sidebar {
    width:230px; min-width:230px;
    background: var(--sidebar);
    border-right: 1px solid var(--border);
    display:flex; flex-direction:column;
    padding: 0;
    z-index: 10;
  }

  .db-brand {
    padding: 24px 20px 20px;
    border-bottom: 1px solid var(--border);
  }
  .db-brand-name {
    font-family: var(--font-head);
    font-size: 1.25rem; font-weight:700; letter-spacing:.1em; color:#fff;
  }
  .db-brand-sub {
    font-size:.65rem; font-weight:600; letter-spacing:.15em;
    color: var(--muted); text-transform:uppercase; margin-top:3px;
  }

  .db-nav { flex:1; padding:16px 0; }

  .db-nav-item {
    display:flex; align-items:center; gap:12px;
    padding:11px 20px; cursor:pointer;
    font-size:.82rem; font-weight:500; letter-spacing:.04em;
    color: var(--muted); text-transform:uppercase;
    border-left: 3px solid transparent;
    transition: all .2s;
  }
  .db-nav-item:hover { color: var(--txt); background: rgba(255,255,255,0.03); }
  .db-nav-item.active {
    color: var(--blue); background: var(--blue-dim);
    border-left-color: var(--blue);
  }

  .db-nav-icon { width:18px; height:18px; flex-shrink:0; }

  .db-sidebar-footer {
    padding:16px 20px;
    border-top: 1px solid var(--border);
  }
  .db-logout {
    width:100%; padding:10px; border-radius:8px;
    border: 1px solid rgba(239,68,68,0.3);
    background: transparent; color: var(--red);
    font-family: var(--font-body); font-size:.8rem; font-weight:500;
    cursor:pointer; transition: all .2s; letter-spacing:.04em;
  }
  .db-logout:hover { background: var(--red-dim); }

  /* ── Main ── */
  .db-main {
    flex:1; display:flex; flex-direction:column;
    overflow:hidden; background: var(--bg);
  }

  /* ── Topbar ── */
  .db-topbar {
    padding:20px 28px;
    border-bottom: 1px solid var(--border);
    display:flex; align-items:flex-start; justify-content:space-between;
    flex-shrink:0;
    animation: fadeDown .4s ease both;
  }
  .db-page-title {
    font-family: var(--font-head);
    font-size:2rem; font-weight:700; letter-spacing:.04em; color:#fff;
  }
  .db-page-sub { font-size:.82rem; color: var(--muted); margin-top:3px; }

  .db-export-btn {
    display:flex; align-items:center; gap:8px;
    padding:10px 18px; border-radius:8px;
    border: 1px solid var(--border2);
    background: var(--card); color: var(--txt);
    font-family: var(--font-body); font-size:.82rem; font-weight:500;
    cursor:pointer; transition: all .2s; white-space:nowrap;
  }
  .db-export-btn:hover { border-color: var(--blue); color: var(--blue); }

  /* ── Scrollable body ── */
  .db-body {
    flex:1; overflow-y:auto; padding:24px 28px;
    display:flex; flex-direction:column; gap:24px;
  }

  /* ── Stat cards ── */
  .db-stats { display:grid; grid-template-columns:repeat(4,1fr); gap:16px; }

  .stat-card {
    background: var(--card); border:1px solid var(--border);
    border-radius:12px; padding:22px 24px;
    display:flex; flex-direction:column; gap:12px;
    animation: fadeUp .4s ease both;
    transition: border-color .2s, box-shadow .2s;
  }
  .stat-card:hover {
    border-color: var(--border2);
    box-shadow: 0 8px 32px rgba(0,0,0,.3);
  }
  .stat-card.red { border-color: rgba(239,68,68,.25); }
  .stat-card.red:hover { box-shadow: 0 8px 32px rgba(239,68,68,.12); }

  .stat-top { display:flex; align-items:center; justify-content:space-between; }
  .stat-label {
    font-size:.72rem; font-weight:600; letter-spacing:.1em;
    text-transform:uppercase; color: var(--muted);
  }
  .stat-label.red { color: var(--red); }
  .stat-icon {
    width:32px; height:32px; border-radius:8px;
    display:flex; align-items:center; justify-content:center;
  }

  .stat-value {
    font-family: var(--font-head);
    font-size:2.4rem; font-weight:700; letter-spacing:.02em; color:#fff;
    line-height:1;
  }
  .stat-value.red { color: var(--red); }

  .stat-foot { font-size:.75rem; color: var(--muted); }
  .stat-foot.green { color: var(--green); }
  .stat-foot.red-txt {
    display:flex; align-items:center; gap:5px; color: var(--red);
  }

  /* ── Middle row ── */
  .db-mid { display:grid; grid-template-columns:1fr 340px; gap:20px; }

  /* ── Map ── */
  .db-map-wrap {
    background: var(--card); border:1px solid var(--border);
    border-radius:12px; overflow:hidden; position:relative;
    min-height:420px;
    animation: fadeUp .45s .1s ease both;
  }

  .map-canvas {
    width:100%; height:100%; min-height:420px;
    background: #1a2235;
    position:relative; overflow:hidden;
  }

  /* Roads simulation */
  .map-canvas svg { position:absolute; inset:0; width:100%; height:100%; }

  .map-label {
    position:absolute; font-family: var(--font-body);
    font-size:.75rem; color:rgba(255,255,255,.35); font-weight:500;
    pointer-events:none;
  }

  /* Map controls */
  .map-controls {
    position:absolute; top:12px; right:12px;
    display:flex; flex-direction:column; gap:4px; z-index:5;
  }
  .map-ctrl-btn {
    width:36px; height:36px; border-radius:8px;
    background: var(--card2); border:1px solid var(--border2);
    color: var(--txt); font-size:1.1rem; cursor:pointer;
    display:flex; align-items:center; justify-content:center;
    transition: background .2s;
  }
  .map-ctrl-btn:hover { background: var(--card); }

  /* Zone legend */
  .map-legend {
    position:absolute; bottom:14px; left:14px;
    background: rgba(13,17,23,.85); backdrop-filter:blur(8px);
    border:1px solid var(--border2); border-radius:10px;
    padding:12px 16px; z-index:5;
  }
  .legend-title {
    font-size:.7rem; font-weight:600; letter-spacing:.08em;
    text-transform:uppercase; color: var(--muted); margin-bottom:8px;
  }
  .legend-item { display:flex; align-items:center; gap:8px; margin-top:5px; }
  .legend-dot { width:10px; height:10px; border-radius:50%; }
  .legend-txt { font-size:.78rem; color: var(--txt); }

  /* Map pins */
  .map-pin {
    position:absolute; transform:translate(-50%,-50%);
    border-radius:50%; cursor:pointer; z-index:4;
    transition: transform .2s;
  }
  .map-pin:hover { transform:translate(-50%,-50%) scale(1.25); }
  .map-pin.critical {
    width:20px; height:20px; background: var(--red);
    box-shadow: 0 0 0 4px rgba(239,68,68,.3), 0 0 16px rgba(239,68,68,.5);
    animation: pinPulse 2s ease-in-out infinite;
  }
  .map-pin.warning {
    width:16px; height:16px; background: var(--orange);
    box-shadow: 0 0 0 3px rgba(249,115,22,.25);
  }
  .map-pin.cluster {
    width:30px; height:30px; background: var(--blue);
    display:flex; align-items:center; justify-content:center;
    font-size:.72rem; font-weight:700; color:#fff;
    box-shadow: 0 0 0 4px rgba(37,99,235,.25);
  }

  @keyframes pinPulse {
    0%,100% { box-shadow: 0 0 0 4px rgba(239,68,68,.3),0 0 16px rgba(239,68,68,.5); }
    50%      { box-shadow: 0 0 0 8px rgba(239,68,68,.15),0 0 28px rgba(239,68,68,.35); }
  }

  /* ── Priority panel ── */
  .db-priority {
    background: var(--card); border:1px solid var(--border);
    border-radius:12px; display:flex; flex-direction:column;
    overflow:hidden;
    animation: fadeUp .45s .15s ease both;
  }

  .priority-head {
    padding:16px 18px; border-bottom:1px solid var(--border);
    display:flex; align-items:center; justify-content:space-between;
    flex-shrink:0;
  }
  .priority-head-left { display:flex; align-items:center; gap:8px; }
  .priority-title {
    font-family: var(--font-head); font-size:1.1rem; font-weight:600;
    letter-spacing:.04em;
  }
  .view-all {
    font-size:.75rem; color: var(--blue); cursor:pointer;
    background:none; border:none; font-family: var(--font-body);
  }
  .view-all:hover { text-decoration:underline; }

  .priority-list { flex:1; overflow-y:auto; padding:10px 12px; display:flex; flex-direction:column; gap:8px; }

  .priority-item {
    background: var(--card2); border:1px solid var(--border);
    border-radius:10px; padding:12px 14px; cursor:pointer;
    transition: border-color .2s, background .2s;
  }
  .priority-item:hover { border-color: var(--border2); background:#1e2a3a; }

  .pi-top { display:flex; align-items:center; justify-content:space-between; margin-bottom:6px; }
  .pi-id { font-size:.72rem; font-weight:600; letter-spacing:.06em; color: var(--muted); }

  .badge {
    font-size:.62rem; font-weight:700; letter-spacing:.08em;
    text-transform:uppercase; padding:2px 7px; border-radius:4px;
  }
  .badge.urgent { background: rgba(220,38,38,.2); color:#f87171; }
  .badge.high   { background: rgba(217,119,6,.2);  color:#fbbf24; }

  .pi-title { font-size:.88rem; font-weight:500; margin-bottom:5px; }
  .pi-loc { display:flex; align-items:center; gap:4px; font-size:.74rem; color: var(--muted); }

  .submit-btn {
    margin:12px; padding:13px;
    border-radius:9px; border:1px dashed var(--border2);
    background:transparent; color: var(--muted);
    font-family: var(--font-body); font-size:.82rem; font-weight:500;
    cursor:pointer; transition: all .2s;
    display:flex; align-items:center; justify-content:center; gap:6px;
  }
  .submit-btn:hover { border-color: var(--blue); color: var(--blue); background: var(--blue-dim); }

  /* ── Bottom row ── */
  .db-bottom { display:grid; grid-template-columns:1fr 1fr; gap:20px; }

  .chart-card {
    background: var(--card); border:1px solid var(--border);
    border-radius:12px; padding:22px 24px;
    animation: fadeUp .45s .2s ease both;
  }
  .chart-title {
    font-family: var(--font-head); font-size:1.05rem; font-weight:600;
    letter-spacing:.04em; margin-bottom:20px;
  }

  /* Bar chart */
  .bar-chart { display:flex; align-items:flex-end; gap:10px; height:120px; }
  .bar-group { flex:1; display:flex; flex-direction:column; align-items:center; gap:6px; }
  .bar-col {
    width:100%; border-radius:5px 5px 0 0;
    background: var(--blue); opacity:.8;
    transition: opacity .2s;
  }
  .bar-col:hover { opacity:1; }
  .bar-lbl { font-size:.68rem; color: var(--muted); }

  /* Donut chart */
  .donut-wrap { display:flex; align-items:center; gap:24px; }
  .donut-svg { flex-shrink:0; }
  .donut-legend { display:flex; flex-direction:column; gap:10px; }
  .dl-item { display:flex; align-items:center; gap:8px; }
  .dl-dot { width:10px; height:10px; border-radius:50%; flex-shrink:0; }
  .dl-label { font-size:.78rem; color: var(--txt); }
  .dl-val { font-size:.78rem; color: var(--muted); margin-left:auto; padding-left:16px; }

  /* ── Animations ── */
  @keyframes fadeDown {
    from { opacity:0; transform:translateY(-12px); }
    to   { opacity:1; transform:translateY(0); }
  }
  @keyframes fadeUp {
    from { opacity:0; transform:translateY(16px); }
    to   { opacity:1; transform:translateY(0); }
  }

  /* Scrollbar */
  .db-body::-webkit-scrollbar,
  .priority-list::-webkit-scrollbar { width:4px; }
  .db-body::-webkit-scrollbar-track,
  .priority-list::-webkit-scrollbar-track { background:transparent; }
  .db-body::-webkit-scrollbar-thumb,
  .priority-list::-webkit-scrollbar-thumb { background: var(--border2); border-radius:4px; }
`;

/* ═══════════════════════════════════════════
   DATA
═══════════════════════════════════════════ */
const PRIORITY_ITEMS = [
  { id:"REQ-9942", badge:"urgent", title:"Medical Evacuation Required",  loc:"Sector 4, Downtown",    top:"33%", left:"30%" },
  { id:"REQ-9941", badge:"urgent", title:"Structural Collapse Risk",     loc:"Bridge A, North Highway", top:"22%", left:"55%" },
  { id:"REQ-9938", badge:"high",   title:"Supply Shortage",              loc:"Shelter B, West End",    top:"60%", left:"42%" },
  { id:"REQ-9935", badge:"high",   title:"Power Grid Failure",           loc:"Substation 3",           top:"70%", left:"72%" },
];

const BAR_DATA = [
  { label:"Downtown",   val:87 },
  { label:"Westside",   val:54 },
  { label:"Eastside",   val:73 },
  { label:"North",      val:42 },
  { label:"Harbor",     val:61 },
  { label:"Valley",     val:38 },
];
const MAX_BAR = Math.max(...BAR_DATA.map(d => d.val));

const DONUT_DATA = [
  { label:"Resolved",   val:71.4, color:"#22c55e" },
  { label:"Pending",    val:25.0, color:"#f97316" },
  { label:"Critical",   val:3.6,  color:"#ef4444" },
];

type DonutSegment = { label: string; val: number; color: string };
type DonutProps = { data: DonutSegment[]; size?: number };

/* ── SVG Donut ── */
function Donut({ data, size = 130 }: DonutProps) {
  const r = 48, cx = size/2, cy = size/2;
  const circ = 2 * Math.PI * r;
  let offset = 0;
  return (
    <svg width={size} height={size} className="donut-svg">
      {data.map((d,i) => {
        const dash = (d.val / 100) * circ;
        const gap  = circ - dash;
        const seg = (
          <circle key={i} cx={cx} cy={cy} r={r}
            fill="none" stroke={d.color} strokeWidth={18}
            strokeDasharray={`${dash} ${gap}`}
            strokeDashoffset={-offset}
            style={{ transform:"rotate(-90deg)", transformOrigin:"center" }}
          />
        );
        offset += dash;
        return seg;
      })}
    </svg>
  );
}

/* ── Nav icons ── */
const NavIcons = {
  Dashboard: () => (
    <svg viewBox="0 0 24 24" fill="currentColor" className="db-nav-icon">
      <path d="M3 13h8V3H3v10zm0 8h8v-6H3v6zm10 0h8V11h-8v10zm0-18v6h8V3h-8z"/>
    </svg>
  ),
  Requests: () => (
    <svg viewBox="0 0 24 24" fill="currentColor" className="db-nav-icon">
      <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-6h2v6zm0-8h-2V7h2v2z"/>
    </svg>
  ),
  Analytics: () => (
    <svg viewBox="0 0 24 24" fill="currentColor" className="db-nav-icon">
      <path d="M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zM9 17H7v-7h2v7zm4 0h-2V7h2v10zm4 0h-2v-4h2v4z"/>
    </svg>
  ),
  Reports: () => (
    <svg viewBox="0 0 24 24" fill="currentColor" className="db-nav-icon">
      <path d="M14 2H6c-1.1 0-2 .9-2 2v16c0 1.1.89 2 2 2h12c1.1 0 2-.9 2-2V8l-6-6zm2 16H8v-2h8v2zm0-4H8v-2h8v2zm-3-5V3.5L18.5 9H13z"/>
    </svg>
  ),
};

/* ═══════════════════════════════════════════
   COMPONENT
═══════════════════════════════════════════ */
export default function AdminDashboard() {
  const navigate = useNavigate();
  const [activeNav, setActiveNav] = useState("Dashboard");
  const [counts, setCounts] = useState({ total:0, resolved:0, pending:0, high:0 });

  /* Animate counters on mount */
  useEffect(() => {
    const targets = { total:1248, resolved:892, pending:312, high:44 };
    const steps   = 60;
    let step = 0;
    const timer = setInterval(() => {
      step++;
      const p = step / steps;
      const ease = 1 - Math.pow(1 - p, 3);
      setCounts({
        total:    Math.round(targets.total    * ease),
        resolved: Math.round(targets.resolved * ease),
        pending:  Math.round(targets.pending  * ease),
        high:     Math.round(targets.high     * ease),
      });
      if (step >= steps) clearInterval(timer);
    }, 16);
    return () => clearInterval(timer);
  }, []);

  const navItems: Array<keyof typeof NavIcons> = ["Dashboard","Requests","Analytics","Reports"];

  return (
    <>
      <style>{styles}</style>
      <div className="db-shell">

        {/* ── Sidebar ── */}
        <aside className="db-sidebar">
          <div className="db-brand">
            <div className="db-brand-name">CRISISNET</div>
            <div className="db-brand-sub">Operations Command</div>
          </div>

          <nav className="db-nav">
            {navItems.map(item => {
              const Icon = NavIcons[item];
              return (
                <div key={item}
                  className={`db-nav-item${activeNav===item?" active":""}`}
                  onClick={() => setActiveNav(item)}
                >
                  <Icon />{item}
                </div>
              );
            })}
          </nav>

          <div className="db-sidebar-footer">
            <button className="db-logout" onClick={() => navigate("/admin-login")}>
              ⏻ &nbsp;Logout
            </button>
          </div>
        </aside>

        {/* ── Main ── */}
        <div className="db-main">

          {/* Topbar */}
          <div className="db-topbar">
            <div>
              <div className="db-page-title">Overview</div>
              <div className="db-page-sub">Real-time crisis management overview.</div>
            </div>
            <button className="db-export-btn">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                <path d="M19 9h-4V3H9v6H5l7 7 7-7zM5 18v2h14v-2H5z"/>
              </svg>
              Export Data
            </button>
          </div>

          {/* Scrollable body */}
          <div className="db-body">

            {/* ── Stat Cards ── */}
            <div className="db-stats">
              {/* Total */}
              <div className="stat-card" style={{animationDelay:"0ms"}}>
                <div className="stat-top">
                  <span className="stat-label">Total Requests</span>
                  <span className="stat-icon" style={{background:"rgba(37,99,235,.15)"}}>
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="#2563eb">
                      <path d="M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm-5 14H7v-2h7v2zm3-4H7v-2h10v2zm0-4H7V7h10v2z"/>
                    </svg>
                  </span>
                </div>
                <div className="stat-value">{counts.total.toLocaleString()}</div>
                <div className="stat-foot green">↑ 12% from last hour</div>
              </div>

              {/* Resolved */}
              <div className="stat-card" style={{animationDelay:"60ms"}}>
                <div className="stat-top">
                  <span className="stat-label">Resolved</span>
                  <span className="stat-icon" style={{background:"rgba(34,197,94,.15)"}}>
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="#22c55e">
                      <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/>
                    </svg>
                  </span>
                </div>
                <div className="stat-value">{counts.resolved.toLocaleString()}</div>
                <div className="stat-foot">71.4% resolution rate</div>
              </div>

              {/* Pending */}
              <div className="stat-card" style={{animationDelay:"120ms"}}>
                <div className="stat-top">
                  <span className="stat-label">Pending</span>
                  <span className="stat-icon" style={{background:"rgba(249,115,22,.15)"}}>
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="#f97316">
                      <path d="M17 12h-5v5h5v-5zM16 1v2H8V1H6v2H5c-1.11 0-1.99.9-1.99 2L3 19c0 1.1.89 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2h-1V1h-2zm3 18H5V8h14v11z"/>
                    </svg>
                  </span>
                </div>
                <div className="stat-value">{counts.pending.toLocaleString()}</div>
                <div className="stat-foot">Active field teams: 45</div>
              </div>

              {/* High Priority */}
              <div className="stat-card red" style={{animationDelay:"180ms"}}>
                <div className="stat-top">
                  <span className="stat-label red">High Priority</span>
                  <span className="stat-icon" style={{background:"rgba(239,68,68,.15)"}}>
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="#ef4444">
                      <path d="M1 21h22L12 2 1 21zm12-3h-2v-2h2v2zm0-4h-2v-4h2v4z"/>
                    </svg>
                  </span>
                </div>
                <div className="stat-value red">{counts.high}</div>
                <div className="stat-foot red-txt">
                  <span style={{width:6,height:6,borderRadius:"50%",background:"var(--red)",display:"inline-block"}}/>
                  Requires immediate action
                </div>
              </div>
            </div>

            {/* ── Mid: Map + Priority ── */}
            <div className="db-mid">

              {/* Map */}
              <div className="db-map-wrap">
                <div className="map-canvas">
                  {/* SVG road network */}
                  <svg viewBox="0 0 900 460" preserveAspectRatio="xMidYMid slice">
                    {/* Background zones */}
                    <rect width="900" height="460" fill="#151f2e"/>
                    <rect x="0" y="0" width="900" height="460" fill="url(#grid)"/>
                    <defs>
                      <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
                        <path d="M 40 0 L 0 0 0 40" fill="none" stroke="rgba(255,255,255,0.03)" strokeWidth="1"/>
                      </pattern>
                    </defs>

                    {/* Major roads */}
                    <path d="M0,150 Q200,140 450,160 Q650,175 900,155" stroke="rgba(255,255,255,0.12)" strokeWidth="4" fill="none"/>
                    <path d="M0,280 Q300,270 500,285 Q700,295 900,275" stroke="rgba(255,255,255,0.12)" strokeWidth="4" fill="none"/>
                    <path d="M0,380 Q400,370 900,385"                  stroke="rgba(255,255,255,0.08)" strokeWidth="3" fill="none"/>
                    <path d="M200,0 Q210,200 205,460"                   stroke="rgba(255,255,255,0.1)"  strokeWidth="3" fill="none"/>
                    <path d="M450,0 Q455,200 450,460"                   stroke="rgba(255,255,255,0.1)"  strokeWidth="3" fill="none"/>
                    <path d="M700,0 Q705,200 700,460"                   stroke="rgba(255,255,255,0.08)" strokeWidth="3" fill="none"/>

                    {/* Secondary roads */}
                    <path d="M0,80  Q900,75 900,80"   stroke="rgba(255,255,255,0.05)" strokeWidth="2" fill="none"/>
                    <path d="M0,220 Q900,215 900,220" stroke="rgba(255,255,255,0.05)" strokeWidth="2" fill="none"/>
                    <path d="M0,340 Q900,335 900,340" stroke="rgba(255,255,255,0.05)" strokeWidth="2" fill="none"/>
                    <path d="M100,0 Q105,460 100,460" stroke="rgba(255,255,255,0.05)" strokeWidth="2" fill="none"/>
                    <path d="M330,0 Q335,460 330,460" stroke="rgba(255,255,255,0.05)" strokeWidth="2" fill="none"/>
                    <path d="M570,0 Q575,460 570,460" stroke="rgba(255,255,255,0.05)" strokeWidth="2" fill="none"/>
                    <path d="M800,0 Q805,460 800,460" stroke="rgba(255,255,255,0.05)" strokeWidth="2" fill="none"/>

                    {/* Diagonal highways */}
                    <path d="M0,0   Q300,200 600,460" stroke="rgba(255,255,255,0.07)" strokeWidth="3" fill="none"/>
                    <path d="M900,0 Q600,200 300,460" stroke="rgba(255,255,255,0.07)" strokeWidth="3" fill="none"/>

                    {/* City blocks (rectangles) */}
                    {[
                      [220,50,100,60],[340,50,80,60],[220,130,100,60],[340,130,80,60],
                      [220,210,100,60],[340,210,80,60],[480,50,100,60],[600,50,80,60],
                      [480,130,100,60],[600,130,80,60],[480,210,100,60],[600,210,80,60],
                      [220,300,100,55],[340,300,80,55],[480,300,100,55],[600,300,80,55],
                      [220,375,100,55],[340,375,80,55],[480,375,100,55],[600,375,80,55],
                    ].map(([x,y,w,h],i)=>(
                      <rect key={i} x={x} y={y} width={w} height={h}
                        fill="rgba(255,255,255,0.025)" rx="3"/>
                    ))}

                    {/* City name */}
                    <text x="440" y="255" textAnchor="middle"
                      fill="rgba(255,255,255,0.25)" fontSize="22" fontWeight="600"
                      fontFamily="Rajdhani, sans-serif" letterSpacing="2">
                      Los Angeles
                    </text>
                  </svg>

                  {/* Map pins */}
                  <div className="map-pin critical" style={{top:"33%",left:"30%"}} title="REQ-9942 Critical"/>
                  <div className="map-pin warning"  style={{top:"55%",left:"44%"}} title="REQ-9938 Warning"/>
                  <div className="map-pin cluster"  style={{top:"68%",left:"70%"}}>12</div>

                  {/* Controls */}
                  <div className="map-controls">
                    <button className="map-ctrl-btn">＋</button>
                    <button className="map-ctrl-btn">－</button>
                    <button className="map-ctrl-btn" style={{marginTop:4}}>◎</button>
                  </div>

                  {/* Legend */}
                  <div className="map-legend">
                    <div className="legend-title">Zone Status</div>
                    <div className="legend-item"><div className="legend-dot" style={{background:"var(--red)"}}/><span className="legend-txt">Critical</span></div>
                    <div className="legend-item"><div className="legend-dot" style={{background:"var(--orange)"}}/><span className="legend-txt">Warning</span></div>
                    <div className="legend-item"><div className="legend-dot" style={{background:"var(--green)"}}/><span className="legend-txt">Stable</span></div>
                  </div>
                </div>
              </div>

              {/* Priority Panel */}
              <div className="db-priority">
                <div className="priority-head">
                  <div className="priority-head-left">
                    <span>🔔</span>
                    <span className="priority-title">Priority List</span>
                  </div>
                  <button className="view-all">View All</button>
                </div>

                <div className="priority-list">
                  {PRIORITY_ITEMS.map(item => (
                    <div key={item.id} className="priority-item">
                      <div className="pi-top">
                        <span className="pi-id">{item.id}</span>
                        <span className={`badge ${item.badge}`}>{item.badge.toUpperCase()}</span>
                      </div>
                      <div className="pi-title">{item.title}</div>
                      <div className="pi-loc">
                        <svg width="11" height="11" viewBox="0 0 24 24" fill="currentColor">
                          <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"/>
                        </svg>
                        {item.loc}
                      </div>
                    </div>
                  ))}
                </div>

                <button className="submit-btn">＋ &nbsp;Submit Request</button>
              </div>
            </div>

            {/* ── Bottom charts ── */}
            <div className="db-bottom">

              {/* Bar chart */}
              <div className="chart-card">
                <div className="chart-title">Requests by Area</div>
                <div className="bar-chart">
                  {BAR_DATA.map(d => (
                    <div key={d.label} className="bar-group">
                      <div className="bar-col"
                        style={{height:`${(d.val/MAX_BAR)*100}%`}}
                        title={`${d.label}: ${d.val}`}
                      />
                      <span className="bar-lbl">{d.label}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Donut chart */}
              <div className="chart-card">
                <div className="chart-title">Status Distribution</div>
                <div className="donut-wrap">
                  <Donut data={DONUT_DATA} />
                  <div className="donut-legend">
                    {DONUT_DATA.map(d => (
                      <div key={d.label} className="dl-item">
                        <div className="dl-dot" style={{background:d.color}}/>
                        <span className="dl-label">{d.label}</span>
                        <span className="dl-val">{d.val}%</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

            </div>
          </div>{/* end db-body */}
        </div>{/* end db-main */}
      </div>{/* end db-shell */}
    </>
  );
}