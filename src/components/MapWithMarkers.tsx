import { useState } from "react";

export interface Marker {
  id:      string;
  top:     string;
  left:    string;
  type:    "critical" | "warning" | "safe" | "cluster";
  title?:  string;
  info?:   string;
  count?:  number;
}

interface MapWithMarkersProps {
  markers?:      Marker[];
  showSOS?:      boolean;
  showLegend?:   boolean;
  statusLabel?:  string;
  onSOSClick?:   () => void;
  onMarkerClick?: (marker: Marker) => void;
}

const DEFAULT_MARKERS: Marker[] = [
  { id: "m1", top: "36%", left: "28%", type: "critical", title: "REQ-9942", info: "Medical Evacuation — Sector 4" },
  { id: "m2", top: "22%", left: "54%", type: "critical", title: "REQ-9941", info: "Structural Collapse — Bridge A" },
  { id: "m3", top: "58%", left: "44%", type: "warning",  title: "REQ-9938", info: "Supply Shortage — West End" },
  { id: "m4", top: "70%", left: "68%", type: "cluster",  count: 12 },
  { id: "m5", top: "48%", left: "72%", type: "safe",     title: "Safe Zone A", info: "Stable — 120 civilians" },
];

const styles = `
  @import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600&display=swap');

  .mwm-wrap {
    position: relative; width: 100%; height: 100%;
    min-height: 360px; border-radius: 12px; overflow: hidden;
    background: #7a8fa0; font-family: 'DM Sans', sans-serif;
  }

  /* Controls */
  .mwm-status {
    position: absolute; top: 14px; left: 14px; z-index: 10;
    background: rgba(15,22,35,.92); border: 1px solid rgba(255,255,255,.14);
    border-radius: 10px; padding: 9px 14px;
  }
  .mwm-slbl { font-size: .61rem; font-weight: 700; letter-spacing: .12em; text-transform: uppercase; color: #6b7a99; }
  .mwm-sval { display: flex; align-items: center; gap: 6px; font-size: .82rem; font-weight: 600; color: #f87171; margin-top: 3px; }
  .mwm-sdot { width: 8px; height: 8px; border-radius: 50%; background: #f87171; animation: mwm-blink 2s ease-in-out infinite; }

  .mwm-ctrl {
    position: absolute; top: 14px; right: 14px; z-index: 10;
    display: flex; flex-direction: column; gap: 4px;
  }
  .mwm-ctrl-btn {
    width: 36px; height: 36px; border-radius: 8px;
    background: rgba(15,22,35,.92); border: 1px solid rgba(255,255,255,.15);
    color: #e2e8f0; font-size: 1.1rem; cursor: pointer;
    display: flex; align-items: center; justify-content: center; transition: all .2s;
  }
  .mwm-ctrl-btn:hover { border-color: rgba(59,130,246,.5); color: #3b82f6; }

  /* SOS FAB */
  .mwm-sos {
    position: absolute; bottom: 58px; right: 14px; z-index: 10;
    width: 54px; height: 54px; border-radius: 50%;
    background: #f4a896; color: #5c1a0e;
    border: none; font-size: .72rem; font-weight: 800; letter-spacing: .04em;
    cursor: pointer; display: flex; align-items: center; justify-content: center;
    box-shadow: 0 0 0 5px rgba(244,168,150,.25), 0 8px 24px rgba(244,168,150,.4);
    animation: mwm-sos-pulse 2.5s ease-in-out infinite; transition: transform .2s;
  }
  .mwm-sos:hover { transform: scale(1.1); }

  /* Toggle */
  .mwm-toggle {
    position: absolute; bottom: 14px; left: 14px; z-index: 10;
    display: flex; background: rgba(15,22,35,.92);
    border: 1px solid rgba(255,255,255,.14); border-radius: 8px; overflow: hidden;
  }
  .mwm-tbtn {
    padding: 7px 16px; font-size: .78rem; font-weight: 500;
    cursor: pointer; background: none; border: none;
    color: #6b7a99; font-family: 'DM Sans', sans-serif; transition: all .2s;
  }
  .mwm-tbtn.active { background: #1e2a3c; color: #e2e8f0; }

  /* Legend */
  .mwm-legend {
    position: absolute; bottom: 14px; right: 14px; z-index: 10;
    background: rgba(15,22,35,.9); border: 1px solid rgba(255,255,255,.14);
    border-radius: 9px; padding: 11px 14px;
  }
  .mwm-leg-title { font-size: .61rem; font-weight: 700; letter-spacing: .1em; text-transform: uppercase; color: #6b7a99; margin-bottom: 8px; }
  .mwm-leg-row   { display: flex; align-items: center; gap: 7px; margin-top: 5px; }
  .mwm-leg-dot   { width: 9px; height: 9px; border-radius: 50%; }
  .mwm-leg-lbl   { font-size: .76rem; color: #e2e8f0; }

  /* Pins */
  .mwm-pin-wrap {
    position: absolute; z-index: 5;
    transform: translate(-50%, -100%);
    cursor: pointer; transition: transform .2s;
  }
  .mwm-pin-wrap:hover { transform: translate(-50%, -100%) scale(1.2); }

  .mwm-cluster {
    width: 30px; height: 30px; border-radius: 50%;
    background: #2563eb; color: #fff;
    display: flex; align-items: center; justify-content: center;
    font-size: .72rem; font-weight: 700;
    box-shadow: 0 0 0 4px rgba(37,99,235,.28);
  }

  /* Tooltip */
  .mwm-tooltip {
    position: absolute; bottom: calc(100% + 10px); left: 50%;
    transform: translateX(-50%);
    background: rgba(15,22,35,.96); border: 1px solid rgba(255,255,255,.14);
    border-radius: 9px; padding: 10px 14px; min-width: 160px;
    z-index: 20; pointer-events: none;
    box-shadow: 0 8px 24px rgba(0,0,0,.4);
  }
  .mwm-tt-title { font-size: .82rem; font-weight: 600; color: #e2e8f0; margin-bottom: 3px; }
  .mwm-tt-info  { font-size: .73rem; color: #6b7a99; }
  .mwm-tooltip::after {
    content: ''; position: absolute; top: 100%; left: 50%;
    transform: translateX(-50%);
    border: 5px solid transparent; border-top-color: rgba(255,255,255,.14);
  }

  /* Animations */
  @keyframes mwm-blink    { 0%,100%{opacity:1} 50%{opacity:.35} }
  @keyframes mwm-crit     {
    0%,100% { box-shadow: 0 0 0 4px rgba(239,68,68,.3), 0 0 14px rgba(239,68,68,.4); }
    50%     { box-shadow: 0 0 0 8px rgba(239,68,68,.1), 0 0 24px rgba(239,68,68,.3); }
  }
  @keyframes mwm-sos-pulse {
    0%,100% { box-shadow: 0 0 0 5px rgba(244,168,150,.25), 0 8px 24px rgba(244,168,150,.4); }
    50%     { box-shadow: 0 0 0 12px rgba(244,168,150,.08), 0 8px 32px rgba(244,168,150,.55); }
  }
`;

/* Pin SVGs */
const PinCritical = () => (
  <svg width="28" height="36" viewBox="0 0 28 36" fill="none"
    style={{ filter: "drop-shadow(0 0 6px rgba(239,68,68,0.6))", animation: "mwm-crit 2s ease-in-out infinite" }}>
    <path d="M14 0C6.268 0 0 6.268 0 14c0 9.75 14 22 14 22S28 23.75 28 14C28 6.268 21.732 0 14 0z" fill="#ef4444" fillOpacity=".92"/>
    <circle cx="14" cy="14" r="5" fill="rgba(255,255,255,.3)"/>
  </svg>
);
const PinWarning = () => (
  <svg width="24" height="31" viewBox="0 0 24 31" fill="none">
    <path d="M12 0C5.373 0 0 5.373 0 12c0 8.4 12 19 12 19S24 20.4 24 12C24 5.373 18.627 0 12 0z" fill="#f97316" fillOpacity=".9"/>
    <circle cx="12" cy="12" r="4" fill="rgba(255,255,255,.28)"/>
  </svg>
);
const PinSafe = () => (
  <svg width="26" height="33" viewBox="0 0 26 33" fill="none">
    <path d="M13 0C5.82 0 0 5.82 0 13c0 9.1 13 20 13 20S26 22.1 26 13C26 5.82 20.18 0 13 0z" fill="#22c55e" fillOpacity=".9"/>
    <path d="M8 13l4 4 7-7" stroke="white" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

export default function MapWithMarkers({
  markers     = DEFAULT_MARKERS,
  showSOS     = true,
  showLegend  = false,
  statusLabel = "Active Crisis Zone",
  onSOSClick,
  onMarkerClick,
}: MapWithMarkersProps) {
  const [mapMode,  setMapMode]  = useState<"Map" | "Satellite">("Satellite");
  const [hovered,  setHovered]  = useState<string | null>(null);

  return (
    <>
      <style>{styles}</style>
      <div className="mwm-wrap">

        {/* SVG road map */}
        <svg viewBox="0 0 800 560" preserveAspectRatio="xMidYMid slice"
          style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}>
          <rect width="800" height="560" fill="#7a8fa0"/>
          <defs>
            <pattern id="mwm-grid" width="40" height="40" patternUnits="userSpaceOnUse">
              <path d="M 40 0 L 0 0 0 40" fill="none" stroke="rgba(0,0,0,0.05)" strokeWidth="1"/>
            </pattern>
          </defs>
          <rect width="800" height="560" fill="url(#mwm-grid)"/>
          {/* Major roads */}
          <path d="M0,170 Q400,158 800,172" stroke="rgba(255,255,255,.22)" strokeWidth="6" fill="none"/>
          <path d="M0,340 Q400,330 800,344" stroke="rgba(255,255,255,.22)" strokeWidth="6" fill="none"/>
          <path d="M0,460 Q800,456 800,462"  stroke="rgba(255,255,255,.14)" strokeWidth="4" fill="none"/>
          <path d="M210,0 Q212,280 210,560"  stroke="rgba(255,255,255,.2)"  strokeWidth="5" fill="none"/>
          <path d="M430,0 Q432,280 430,560"  stroke="rgba(255,255,255,.2)"  strokeWidth="5" fill="none"/>
          <path d="M650,0 Q652,280 650,560"  stroke="rgba(255,255,255,.14)" strokeWidth="4" fill="none"/>
          {/* Minor */}
          {[85,260,400].map(y => <path key={y} d={`M0,${y} Q800,${y-2} 800,${y}`} stroke="rgba(255,255,255,.1)" strokeWidth="2" fill="none"/>)}
          {[105,320,540,735].map(x => <path key={x} d={`M${x},0 Q${x+2},280 ${x},560`} stroke="rgba(255,255,255,.1)" strokeWidth="2" fill="none"/>)}
          {/* Diagonals */}
          <path d="M0,0 Q400,240 800,560"   stroke="rgba(255,255,255,.07)" strokeWidth="3" fill="none"/>
          <path d="M800,0 Q400,240 0,560"   stroke="rgba(255,255,255,.07)" strokeWidth="3" fill="none"/>
          {/* Blocks */}
          {[[225,18,175,118],[450,18,170,118],[670,18,112,118],
            [225,188,175,112],[450,188,170,112],[670,188,112,112],
            [225,360,175,82],[450,360,170,82],[670,360,112,82],
            [225,462,175,76],[450,462,170,76],
          ].map(([x,y,w,h],i) => (
            <rect key={i} x={x} y={y} width={w} height={h} fill="rgba(0,0,0,0.1)" rx="4"/>
          ))}
        </svg>

        {/* Markers */}
        {markers.map(m => (
          <div
            key={m.id}
            className="mwm-pin-wrap"
            style={{ top: m.top, left: m.left }}
            onMouseEnter={() => setHovered(m.id)}
            onMouseLeave={() => setHovered(null)}
            onClick={() => onMarkerClick?.(m)}
          >
            {/* Tooltip */}
            {hovered === m.id && m.title && (
              <div className="mwm-tooltip">
                <div className="mwm-tt-title">{m.title}</div>
                {m.info && <div className="mwm-tt-info">{m.info}</div>}
              </div>
            )}

            {m.type === "critical" && <PinCritical />}
            {m.type === "warning"  && <PinWarning />}
            {m.type === "safe"     && <PinSafe />}
            {m.type === "cluster"  && (
              <div className="mwm-cluster">{m.count}</div>
            )}
          </div>
        ))}

        {/* Status */}
        <div className="mwm-status">
          <div className="mwm-slbl">Status</div>
          <div className="mwm-sval"><div className="mwm-sdot"/>{statusLabel}</div>
        </div>

        {/* Zoom controls */}
        <div className="mwm-ctrl">
          <button className="mwm-ctrl-btn">＋</button>
          <button className="mwm-ctrl-btn">－</button>
        </div>

        {/* SOS FAB */}
        {showSOS && (
          <button className="mwm-sos" onClick={onSOSClick}>SOS</button>
        )}

        {/* Map/Satellite toggle */}
        <div className="mwm-toggle">
          {(["Map", "Satellite"] as const).map(m => (
            <button key={m} className={`mwm-tbtn${mapMode === m ? " active" : ""}`}
              onClick={() => setMapMode(m)}>{m}</button>
          ))}
        </div>

        {/* Legend (admin) */}
        {showLegend && (
          <div className="mwm-legend">
            <div className="mwm-leg-title">Zone Status</div>
            <div className="mwm-leg-row"><div className="mwm-leg-dot" style={{ background: "#ef4444" }}/><span className="mwm-leg-lbl">Critical</span></div>
            <div className="mwm-leg-row"><div className="mwm-leg-dot" style={{ background: "#f97316" }}/><span className="mwm-leg-lbl">Warning</span></div>
            <div className="mwm-leg-row"><div className="mwm-leg-dot" style={{ background: "#22c55e" }}/><span className="mwm-leg-lbl">Stable</span></div>
          </div>
        )}

      </div>
    </>
  );
}