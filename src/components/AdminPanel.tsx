import { useState } from "react";
import { useNavigate } from "react-router-dom";

// ─── Inline mini-versions of sub-components so AdminPanel is self-contained ───
// In your project, replace these with real imports:
// import AdminSidebar      from "./AdminSidebar";
// import AdminStatsCards   from "./AdminStatsCards";
// import AdminPriorityList from "./AdminPriorityList";
// import AdminChart        from "./AdminChart";
// import MapWithMarkers    from "./MapWithMarkers";

const styles = `
  @import url('https://fonts.googleapis.com/css2?family=Rajdhani:wght@600;700&family=DM+Sans:wght@400;500;600&display=swap');

  *, *::before, *::after { margin: 0; padding: 0; box-sizing: border-box; }
  :root {
    --bg:     #0d1117; --sb:    #111620; --card:  #161c27;
    --card2:  #1a2130; --bdr:   rgba(255,255,255,0.08);
    --bdr2:   rgba(255,255,255,0.13);
    --txt:    #e2e8f0; --muted: #64748b;
    --blue:   #2563eb; --green: #22c55e; --orange: #f97316; --red: #ef4444;
    --fh: 'Rajdhani', sans-serif; --fb: 'DM Sans', sans-serif;
  }
  body { background: var(--bg); font-family: var(--fb); color: var(--txt); }

  /* ── Shell ── */
  .ap-shell { display: flex; height: 100vh; overflow: hidden; }

  /* ── Sidebar ── */
  .ap-sb {
    width: 220px; min-width: 220px;
    background: var(--sb); border-right: 1px solid var(--bdr);
    display: flex; flex-direction: column;
  }
  .ap-brand { padding: 20px 18px 16px; border-bottom: 1px solid var(--bdr); }
  .ap-brand-name { font-family: var(--fh); font-size: 1.15rem; font-weight: 700; letter-spacing: .12em; color: #fff; }
  .ap-brand-sub  { font-size: .6rem; font-weight: 600; letter-spacing: .16em; text-transform: uppercase; color: var(--muted); margin-top: 3px; }
  .ap-nav { flex: 1; padding: 12px 0; }
  .ap-nav-sec { font-size: .58rem; font-weight: 700; letter-spacing: .14em; text-transform: uppercase; color: #3d4a5c; padding: 8px 18px 4px; }
  .ap-nav-item {
    display: flex; align-items: center; gap: 10px;
    padding: 10px 18px; cursor: pointer;
    font-size: .78rem; font-weight: 500; letter-spacing: .05em; text-transform: uppercase;
    color: var(--muted); border-left: 3px solid transparent; transition: all .18s;
  }
  .ap-nav-item:hover { color: var(--txt); background: rgba(255,255,255,.03); }
  .ap-nav-item.active { color: var(--blue); background: rgba(37,99,235,.14); border-left-color: var(--blue); }
  .ap-nav-item svg { width: 16px; height: 16px; flex-shrink: 0; }
  .ap-badge { margin-left: auto; background: rgba(239,68,68,.2); color: #f87171; font-size: .59rem; font-weight: 700; padding: 2px 6px; border-radius: 20px; }
  .ap-sb-foot { padding: 12px 14px; border-top: 1px solid var(--bdr); }
  .ap-av-row {
    display: flex; align-items: center; gap: 9px;
    padding: 9px 11px; border-radius: 9px;
    background: rgba(255,255,255,.04); border: 1px solid var(--bdr);
    margin-bottom: 9px;
  }
  .ap-av { width: 30px; height: 30px; border-radius: 50%; background: rgba(37,99,235,.2); border: 1px solid rgba(37,99,235,.4); display: flex; align-items: center; justify-content: center; font-size: .68rem; font-weight: 700; color: var(--blue); flex-shrink: 0; }
  .ap-uname { font-size: .8rem; font-weight: 600; color: var(--txt); }
  .ap-urole { font-size: .65rem; color: var(--muted); }
  .ap-logout {
    width: 100%; padding: 9px; border-radius: 7px;
    border: 1px solid rgba(239,68,68,.3); background: transparent;
    color: var(--red); font-size: .78rem; font-weight: 600; font-family: var(--fb);
    cursor: pointer; display: flex; align-items: center; justify-content: center; gap: 7px; transition: all .2s;
  }
  .ap-logout:hover { background: rgba(239,68,68,.1); }

  /* ── Main ── */
  .ap-main { flex: 1; display: flex; flex-direction: column; overflow: hidden; background: var(--bg); }

  /* Topbar */
  .ap-topbar {
    padding: 18px 24px; border-bottom: 1px solid var(--bdr);
    display: flex; align-items: center; justify-content: space-between; flex-shrink: 0;
  }
  .ap-page-title { font-family: var(--fh); font-size: 1.8rem; font-weight: 700; letter-spacing: .04em; color: #fff; }
  .ap-page-sub   { font-size: .8rem; color: var(--muted); margin-top: 2px; }
  .ap-export {
    display: flex; align-items: center; gap: 7px; padding: 9px 16px;
    border-radius: 8px; border: 1px solid var(--bdr2);
    background: var(--card); color: var(--txt);
    font-family: var(--fb); font-size: .8rem; font-weight: 500; cursor: pointer; transition: all .2s;
  }
  .ap-export:hover { border-color: var(--blue); color: var(--blue); }

  /* Body */
  .ap-body { flex: 1; overflow-y: auto; padding: 20px 24px; display: flex; flex-direction: column; gap: 20px; }
  .ap-body::-webkit-scrollbar { width: 3px; }
  .ap-body::-webkit-scrollbar-thumb { background: var(--bdr2); border-radius: 3px; }

  /* Stats grid */
  .ap-stats { display: grid; grid-template-columns: repeat(4,1fr); gap: 14px; }
  .ap-sc {
    background: var(--card); border: 1px solid var(--bdr); border-radius: 11px; padding: 18px 20px;
    transition: border-color .2s, box-shadow .2s;
  }
  .ap-sc:hover { border-color: var(--bdr2); box-shadow: 0 8px 28px rgba(0,0,0,.25); }
  .ap-sc.danger { border-color: rgba(239,68,68,.2); }
  .ap-sc-top { display: flex; align-items: center; justify-content: space-between; margin-bottom: 10px; }
  .ap-sc-lbl { font-size: .66rem; font-weight: 700; letter-spacing: .1em; text-transform: uppercase; color: var(--muted); }
  .ap-sc-lbl.red { color: var(--red); }
  .ap-sc-ico { width: 28px; height: 28px; border-radius: 7px; display: flex; align-items: center; justify-content: center; }
  .ap-sc-val { font-size: 2rem; font-weight: 700; color: #fff; line-height: 1; margin-bottom: 6px; }
  .ap-sc-val.red { color: var(--red); }
  .ap-sc-foot { font-size: .72rem; color: var(--muted); }
  .ap-sc-foot.green { color: var(--green); }
  .ap-sc-foot.red   { color: var(--red); display: flex; align-items: center; gap: 5px; }

  /* Mid row */
  .ap-mid { display: grid; grid-template-columns: 1fr 310px; gap: 16px; }

  /* Map */
  .ap-map-wrap { background: var(--card); border: 1px solid var(--bdr); border-radius: 11px; overflow: hidden; min-height: 360px; position: relative; }

  /* Priority panel */
  .ap-pri { background: var(--card); border: 1px solid var(--bdr); border-radius: 11px; display: flex; flex-direction: column; overflow: hidden; }
  .ap-pri-head { padding: 13px 15px; border-bottom: 1px solid var(--bdr); display: flex; align-items: center; justify-content: space-between; flex-shrink: 0; }
  .ap-pri-title { font-size: .95rem; font-weight: 700; letter-spacing: .04em; }
  .ap-pri-va { font-size: .72rem; color: var(--blue); background: none; border: none; cursor: pointer; font-family: var(--fb); }
  .ap-pri-va:hover { text-decoration: underline; }
  .ap-pri-list { flex: 1; overflow-y: auto; padding: 8px; display: flex; flex-direction: column; gap: 7px; }
  .ap-pri-list::-webkit-scrollbar { width: 3px; }
  .ap-pri-list::-webkit-scrollbar-thumb { background: var(--bdr2); border-radius: 3px; }
  .ap-pi { background: var(--card2); border: 1px solid var(--bdr); border-radius: 9px; padding: 10px 12px; cursor: pointer; transition: border-color .2s, background .2s; }
  .ap-pi:hover { border-color: var(--bdr2); background: #1e2a3a; }
  .ap-pi-top { display: flex; align-items: center; justify-content: space-between; margin-bottom: 5px; }
  .ap-pi-id  { font-size: .66rem; font-weight: 700; letter-spacing: .07em; color: var(--muted); }
  .ap-bdg    { font-size: .58rem; font-weight: 700; letter-spacing: .08em; text-transform: uppercase; padding: 2px 6px; border-radius: 4px; }
  .ap-bdg.urgent { background: rgba(220,38,38,.2);  color: #f87171; }
  .ap-bdg.high   { background: rgba(217,119,6,.2);  color: #fbbf24; }
  .ap-pi-title { font-size: .83rem; font-weight: 500; color: var(--txt); margin-bottom: 4px; }
  .ap-pi-loc  { font-size: .7rem; color: var(--muted); display: flex; align-items: center; gap: 4px; }
  .ap-sub { margin: 9px; padding: 11px; border-radius: 8px; border: 1px dashed var(--bdr2); background: transparent; color: var(--muted); font-family: var(--fb); font-size: .8rem; cursor: pointer; display: flex; align-items: center; justify-content: center; gap: 6px; transition: all .2s; flex-shrink: 0; }
  .ap-sub:hover { border-color: var(--blue); color: var(--blue); background: rgba(37,99,235,.08); }

  /* Charts */
  .ap-charts { display: grid; grid-template-columns: 1fr 1fr; gap: 16px; }
  .ap-cc { background: var(--card); border: 1px solid var(--bdr); border-radius: 11px; padding: 18px 20px; }
  .ap-cc-title { font-size: .92rem; font-weight: 700; letter-spacing: .04em; margin-bottom: 16px; }
  .ap-bars { display: flex; align-items: flex-end; gap: 8px; height: 100px; }
  .ap-bar-g { flex: 1; display: flex; flex-direction: column; align-items: center; gap: 5px; height: 100%; justify-content: flex-end; }
  .ap-bar   { width: 100%; border-radius: 4px 4px 0 0; background: var(--blue); opacity: .8; transition: opacity .2s; min-height: 4px; }
  .ap-bar:hover { opacity: 1; }
  .ap-bar-l { font-size: .62rem; color: var(--muted); }
  .ap-donut { display: flex; align-items: center; gap: 20px; }
  .ap-dl    { display: flex; flex-direction: column; gap: 9px; }
  .ap-dli   { display: flex; align-items: center; gap: 7px; }
  .ap-dld   { width: 9px; height: 9px; border-radius: 50%; flex-shrink: 0; }
  .ap-dll   { font-size: .76rem; color: var(--txt); flex: 1; }
  .ap-dlv   { font-size: .76rem; color: var(--muted); padding-left: 10px; }

  /* Map SVG */
  .ap-map-svg { position: absolute; inset: 0; width: 100%; height: 100%; }
  .ap-map-status { position: absolute; top: 12px; left: 12px; z-index: 5; background: rgba(13,17,23,.9); border: 1px solid var(--bdr2); border-radius: 9px; padding: 8px 13px; }
  .ap-ms-lbl { font-size: .6rem; font-weight: 700; letter-spacing: .12em; text-transform: uppercase; color: var(--muted); }
  .ap-ms-val { font-size: .8rem; font-weight: 600; color: #f87171; display: flex; align-items: center; gap: 5px; margin-top: 2px; }
  .ap-ms-dot { width: 7px; height: 7px; border-radius: 50%; background: #f87171; animation: ap-blink 2s ease-in-out infinite; }
  .ap-map-legend { position: absolute; bottom: 12px; left: 12px; z-index: 5; background: rgba(13,17,23,.88); border: 1px solid var(--bdr2); border-radius: 8px; padding: 10px 13px; }
  .ap-leg-title { font-size: .6rem; font-weight: 700; letter-spacing: .1em; text-transform: uppercase; color: var(--muted); margin-bottom: 7px; }
  .ap-leg-row   { display: flex; align-items: center; gap: 6px; margin-top: 4px; }
  .ap-leg-dot   { width: 8px; height: 8px; border-radius: 50%; }
  .ap-leg-lbl   { font-size: .74rem; color: var(--txt); }
  .ap-pin { position: absolute; transform: translate(-50%,-100%); z-index: 4; cursor: pointer; transition: transform .2s; }
  .ap-pin:hover { transform: translate(-50%,-100%) scale(1.2); }
  .ap-pin-crit { width: 18px; height: 18px; border-radius: 50%; background: var(--red); box-shadow: 0 0 0 4px rgba(239,68,68,.3); animation: ap-crit 2s ease-in-out infinite; }
  .ap-pin-warn { width: 14px; height: 14px; border-radius: 50%; background: var(--orange); box-shadow: 0 0 0 3px rgba(249,115,22,.25); }
  .ap-pin-clus { width: 26px; height: 26px; border-radius: 50%; background: var(--blue); box-shadow: 0 0 0 3px rgba(37,99,235,.28); display: flex; align-items: center; justify-content: center; font-size: .68rem; font-weight: 700; color: #fff; }

  @keyframes ap-blink { 0%,100%{opacity:1} 50%{opacity:.4} }
  @keyframes ap-crit  {
    0%,100% { box-shadow: 0 0 0 4px rgba(239,68,68,.3),0 0 14px rgba(239,68,68,.4); }
    50%     { box-shadow: 0 0 0 8px rgba(239,68,68,.1),0 0 24px rgba(239,68,68,.3); }
  }
`;

const NAV = [
  { label:"Dashboard", icon:<svg viewBox="0 0 24 24" fill="currentColor"><path d="M3 13h8V3H3v10zm0 8h8v-6H3v6zm10 0h8V11h-8v10zm0-18v6h8V3h-8z"/></svg>, badge:null },
  { label:"Requests",  icon:<svg viewBox="0 0 24 24" fill="currentColor"><path d="M20 2H4c-1.1 0-2 .9-2 2v18l4-4h14c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2zm-7 9h-2V5h2v6zm0 4h-2v-2h2v2z"/></svg>, badge:"44" },
  { label:"Analytics", icon:<svg viewBox="0 0 24 24" fill="currentColor"><path d="M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zM9 17H7v-7h2v7zm4 0h-2V7h2v10zm4 0h-2v-4h2v4z"/></svg>, badge:null },
  { label:"Reports",   icon:<svg viewBox="0 0 24 24" fill="currentColor"><path d="M14 2H6c-1.1 0-2 .9-2 2v16c0 1.1.89 2 2 2h12c1.1 0 2-.9 2-2V8l-6-6zm2 16H8v-2h8v2zm0-4H8v-2h8v2zm-3-5V3.5L18.5 9H13z"/></svg>, badge:null },
];

const PRIORITY_ITEMS = [
  { id:"REQ-9942", badge:"urgent", title:"Medical Evacuation Required",  loc:"Sector 4, Downtown" },
  { id:"REQ-9941", badge:"urgent", title:"Structural Collapse Risk",     loc:"Bridge A, North Highway" },
  { id:"REQ-9938", badge:"high",   title:"Supply Shortage",              loc:"Shelter B, West End" },
  { id:"REQ-9935", badge:"high",   title:"Power Grid Failure",           loc:"Substation 3" },
];

const BAR_DATA = [
  { label:"Downtown", val:87 }, { label:"Westside", val:54 },
  { label:"Eastside", val:73 }, { label:"North",    val:42 },
  { label:"Harbor",   val:61 }, { label:"Valley",   val:38 },
];
const MAX_BAR = Math.max(...BAR_DATA.map(d => d.val));

const DONUT_DATA = [
  { label:"Resolved", val:71.4, color:"#22c55e" },
  { label:"Pending",  val:25.0, color:"#f97316" },
  { label:"Critical", val:3.6,  color:"#ef4444" },
];

function DonutChart() {
  const r = 44, cx = 60, cy = 60, circ = 2 * Math.PI * r;
  let offset = 0;
  return (
    <svg width="120" height="120" viewBox="0 0 120 120">
      {DONUT_DATA.map((d, i) => {
        const dash = (d.val / 100) * circ;
        const gap  = circ - dash;
        const el   = <circle key={i} cx={cx} cy={cy} r={r} fill="none" stroke={d.color} strokeWidth={18}
          strokeDasharray={`${dash} ${gap}`} strokeDashoffset={-offset}
          style={{ transform:"rotate(-90deg)", transformOrigin:"center" }}/>;
        offset += dash;
        return el;
      })}
    </svg>
  );
}

export default function AdminPanel() {
  const navigate  = useNavigate();
  const [active, setActive] = useState("Dashboard");

  return (
    <>
      <style>{styles}</style>
      <div className="ap-shell">

        {/* ── Sidebar ── */}
        <aside className="ap-sb">
          <div className="ap-brand">
            <div className="ap-brand-name">CRISISNET</div>
            <div className="ap-brand-sub">Operations Command</div>
          </div>
          <nav className="ap-nav">
            <div className="ap-nav-sec">Main Menu</div>
            {NAV.map(n => (
              <div key={n.label} className={`ap-nav-item${active===n.label?" active":""}`} onClick={()=>setActive(n.label)}>
                {n.icon}{n.label}
                {n.badge && <span className="ap-badge">{n.badge}</span>}
              </div>
            ))}
          </nav>
          <div className="ap-sb-foot">
            <div className="ap-av-row">
              <div className="ap-av">AD</div>
              <div><div className="ap-uname">Admin</div><div className="ap-urole">Operator</div></div>
            </div>
            <button className="ap-logout" onClick={()=>navigate("/admin-login")}>
              <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor"><path d="M17 7l-1.41 1.41L18.17 11H8v2h10.17l-2.58 2.58L17 17l5-5zM4 5h8V3H4c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h8v-2H4V5z"/></svg>
              Logout
            </button>
          </div>
        </aside>

        {/* ── Main ── */}
        <div className="ap-main">
          <div className="ap-topbar">
            <div>
              <div className="ap-page-title">Overview</div>
              <div className="ap-page-sub">Real-time crisis management overview.</div>
            </div>
            <button className="ap-export">
              <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor"><path d="M19 9h-4V3H9v6H5l7 7 7-7zM5 18v2h14v-2H5z"/></svg>
              Export Data
            </button>
          </div>

          <div className="ap-body">

            {/* Stats */}
            <div className="ap-stats">
              <div className="ap-sc">
                <div className="ap-sc-top">
                  <span className="ap-sc-lbl">Total Requests</span>
                  <span className="ap-sc-ico" style={{background:"rgba(37,99,235,.15)"}}>
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="#2563eb"><path d="M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm-5 14H7v-2h7v2zm3-4H7v-2h10v2zm0-4H7V7h10v2z"/></svg>
                  </span>
                </div>
                <div className="ap-sc-val">1,248</div>
                <div className="ap-sc-foot green">↑ 12% from last hour</div>
              </div>
              <div className="ap-sc">
                <div className="ap-sc-top">
                  <span className="ap-sc-lbl">Resolved</span>
                  <span className="ap-sc-ico" style={{background:"rgba(34,197,94,.15)"}}>
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="#22c55e"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/></svg>
                  </span>
                </div>
                <div className="ap-sc-val">892</div>
                <div className="ap-sc-foot">71.4% resolution rate</div>
              </div>
              <div className="ap-sc">
                <div className="ap-sc-top">
                  <span className="ap-sc-lbl">Pending</span>
                  <span className="ap-sc-ico" style={{background:"rgba(249,115,22,.15)"}}>
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="#f97316"><path d="M17 12h-5v5h5v-5zM16 1v2H8V1H6v2H5c-1.11 0-1.99.9-1.99 2L3 19c0 1.1.89 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2h-1V1h-2zm3 18H5V8h14v11z"/></svg>
                  </span>
                </div>
                <div className="ap-sc-val">312</div>
                <div className="ap-sc-foot">Active field teams: 45</div>
              </div>
              <div className="ap-sc danger">
                <div className="ap-sc-top">
                  <span className="ap-sc-lbl red">High Priority</span>
                  <span className="ap-sc-ico" style={{background:"rgba(239,68,68,.15)"}}>
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="#ef4444"><path d="M1 21h22L12 2 1 21zm12-3h-2v-2h2v2zm0-4h-2v-4h2v4z"/></svg>
                  </span>
                </div>
                <div className="ap-sc-val red">44</div>
                <div className="ap-sc-foot red"><span style={{width:6,height:6,borderRadius:"50%",background:"#ef4444",display:"inline-block"}}/>Requires immediate action</div>
              </div>
            </div>

            {/* Mid */}
            <div className="ap-mid">
              {/* Map */}
              <div className="ap-map-wrap">
                <svg className="ap-map-svg" viewBox="0 0 760 420" preserveAspectRatio="xMidYMid slice">
                  <rect width="760" height="420" fill="#1a2235"/>
                  <path d="M0,140 Q380,130 760,142" stroke="rgba(255,255,255,.12)" strokeWidth="4" fill="none"/>
                  <path d="M0,280 Q380,272 760,282" stroke="rgba(255,255,255,.12)" strokeWidth="4" fill="none"/>
                  <path d="M180,0 Q182,210 180,420" stroke="rgba(255,255,255,.1)" strokeWidth="3" fill="none"/>
                  <path d="M380,0 Q382,210 380,420" stroke="rgba(255,255,255,.1)" strokeWidth="3" fill="none"/>
                  <path d="M580,0 Q582,210 580,420" stroke="rgba(255,255,255,.08)" strokeWidth="3" fill="none"/>
                  {[[195,20,160,95],[375,20,175,95],[600,20,135,95],[195,155,160,95],[375,155,175,95],[600,155,135,95],[195,295,160,80],[375,295,175,80]].map(([x,y,w,h],i)=>(
                    <rect key={i} x={x} y={y} width={w} height={h} fill="rgba(255,255,255,.022)" rx="3"/>
                  ))}
                  <text x="380" y="215" textAnchor="middle" fill="rgba(255,255,255,.06)" fontSize="32" fontWeight="700" fontFamily="Rajdhani,sans-serif" letterSpacing="2">Los Angeles</text>
                </svg>
                <div className="ap-pin ap-pin" style={{top:"33%",left:"28%"}}><div className="ap-pin-crit"/></div>
                <div className="ap-pin" style={{top:"56%",left:"44%"}}><div className="ap-pin-warn"/></div>
                <div className="ap-pin" style={{top:"66%",left:"70%"}}><div className="ap-pin-clus">12</div></div>
                <div className="ap-map-status">
                  <div className="ap-ms-lbl">Status</div>
                  <div className="ap-ms-val"><div className="ap-ms-dot"/>Active Crisis Zone</div>
                </div>
                <div className="ap-map-legend">
                  <div className="ap-leg-title">Zone Status</div>
                  <div className="ap-leg-row"><div className="ap-leg-dot" style={{background:"#ef4444"}}/><span className="ap-leg-lbl">Critical</span></div>
                  <div className="ap-leg-row"><div className="ap-leg-dot" style={{background:"#f97316"}}/><span className="ap-leg-lbl">Warning</span></div>
                  <div className="ap-leg-row"><div className="ap-leg-dot" style={{background:"#22c55e"}}/><span className="ap-leg-lbl">Stable</span></div>
                </div>
              </div>

              {/* Priority */}
              <div className="ap-pri">
                <div className="ap-pri-head">
                  <span style={{display:"flex",alignItems:"center",gap:7}}>
                    <span>🔔</span>
                    <span className="ap-pri-title">Priority List</span>
                  </span>
                  <button className="ap-pri-va">View All</button>
                </div>
                <div className="ap-pri-list">
                  {PRIORITY_ITEMS.map(item => (
                    <div key={item.id} className="ap-pi">
                      <div className="ap-pi-top">
                        <span className="ap-pi-id">{item.id}</span>
                        <span className={`ap-bdg ${item.badge}`}>{item.badge.toUpperCase()}</span>
                      </div>
                      <div className="ap-pi-title">{item.title}</div>
                      <div className="ap-pi-loc">
                        <svg width="10" height="10" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"/></svg>
                        {item.loc}
                      </div>
                    </div>
                  ))}
                </div>
                <button className="ap-sub">＋ &nbsp;Submit Request</button>
              </div>
            </div>

            {/* Charts */}
            <div className="ap-charts">
              <div className="ap-cc">
                <div className="ap-cc-title">Requests by Area</div>
                <div className="ap-bars">
                  {BAR_DATA.map(d => (
                    <div key={d.label} className="ap-bar-g">
                      <div className="ap-bar" style={{height:`${(d.val/MAX_BAR)*100}%`}} title={`${d.label}: ${d.val}`}/>
                      <span className="ap-bar-l">{d.label}</span>
                    </div>
                  ))}
                </div>
              </div>
              <div className="ap-cc">
                <div className="ap-cc-title">Status Distribution</div>
                <div className="ap-donut">
                  <DonutChart />
                  <div className="ap-dl">
                    {DONUT_DATA.map(d => (
                      <div key={d.label} className="ap-dli">
                        <div className="ap-dld" style={{background:d.color}}/>
                        <span className="ap-dll">{d.label}</span>
                        <span className="ap-dlv">{d.val}%</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </div>
    </>
  );
}