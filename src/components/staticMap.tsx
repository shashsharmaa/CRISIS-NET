import { useState } from "react";

interface MapPin {
  id:    string;
  top:   string;
  left:  string;
  type:  "critical" | "warning" | "safe" | "cluster";
  label?: string;
  count?: number;
}

interface StaticMapProps {
  pins?:         MapPin[];
  statusLabel?:  string;
  onSOSClick?:   () => void;
  showSOS?:      boolean;
}

const DEFAULT_PINS: MapPin[] = [
  { id: "p1", top: "38%", left: "30%", type: "critical" },
  { id: "p2", top: "60%", left: "48%", type: "warning" },
  { id: "p3", top: "50%", left: "68%", type: "safe" },
  { id: "p4", top: "72%", left: "72%", type: "cluster", count: 12 },
];

const styles = `
  .sm-wrap {
    position: relative;
    width: 100%;
    height: 100%;
    min-height: 360px;
    background: #7a8fa0;
    border-radius: 12px;
    overflow: hidden;
  }

  /* Status badge */
  .sm-status {
    position: absolute; top: 14px; left: 14px; z-index: 10;
    background: rgba(15,22,35,.92);
    border: 1px solid rgba(255,255,255,.14);
    border-radius: 10px; padding: 9px 14px;
  }
  .sm-status-lbl { font-size: .62rem; font-weight: 700; letter-spacing: .12em; text-transform: uppercase; color: #6b7a99; }
  .sm-status-val { display: flex; align-items: center; gap: 6px; font-size: .82rem; font-weight: 600; color: #f87171; margin-top: 3px; }
  .sm-dot { width: 8px; height: 8px; border-radius: 50%; background: #f87171; animation: sm-blink 2s ease-in-out infinite; }

  /* Controls */
  .sm-locate {
    position: absolute; top: 14px; right: 14px; z-index: 10;
    width: 40px; height: 40px; border-radius: 50%;
    background: rgba(15,22,35,.9); border: 1px solid rgba(255,255,255,.18);
    color: #e2e8f0; display: flex; align-items: center; justify-content: center;
    cursor: pointer; transition: all .2s;
  }
  .sm-locate:hover { border-color: #3b82f6; color: #3b82f6; }

  /* SOS FAB */
  .sm-sos {
    position: absolute; bottom: 58px; right: 14px; z-index: 10;
    width: 54px; height: 54px; border-radius: 50%;
    background: #f4a896; color: #5c1a0e;
    border: none; font-size: .72rem; font-weight: 800; letter-spacing: .04em;
    cursor: pointer;
    display: flex; align-items: center; justify-content: center;
    box-shadow: 0 0 0 5px rgba(244,168,150,.25), 0 8px 24px rgba(244,168,150,.4);
    animation: sm-sos-pulse 2.5s ease-in-out infinite;
    transition: transform .2s;
  }
  .sm-sos:hover { transform: scale(1.1); }

  /* Toggle */
  .sm-toggle {
    position: absolute; bottom: 14px; left: 14px; z-index: 10;
    display: flex;
    background: rgba(15,22,35,.92);
    border: 1px solid rgba(255,255,255,.14);
    border-radius: 8px; overflow: hidden;
  }
  .sm-toggle-btn {
    padding: 7px 16px; font-size: .78rem; font-weight: 500;
    cursor: pointer; background: none; border: none;
    color: #6b7a99; font-family: inherit; transition: all .2s;
  }
  .sm-toggle-btn.active { background: #1e2a3c; color: #e2e8f0; }

  /* Pins */
  .sm-pin { position: absolute; transform: translate(-50%, -100%); z-index: 5; cursor: pointer; }

  /* Legend */
  .sm-legend {
    position: absolute; bottom: 14px; right: 14px; z-index: 10;
    background: rgba(15,22,35,.88);
    border: 1px solid rgba(255,255,255,.14);
    border-radius: 9px; padding: 11px 14px;
  }
  .sm-legend-title { font-size: .62rem; font-weight: 700; letter-spacing: .1em; text-transform: uppercase; color: #6b7a99; margin-bottom: 8px; }
  .sm-legend-row   { display: flex; align-items: center; gap: 7px; margin-top: 5px; }
  .sm-legend-dot   { width: 9px; height: 9px; border-radius: 50%; }
  .sm-legend-lbl   { font-size: .76rem; color: #e2e8f0; }

  /* Animations */
  @keyframes sm-blink    { 0%,100%{opacity:1} 50%{opacity:.35} }
  @keyframes sm-sos-pulse {
    0%,100% { box-shadow:0 0 0 5px rgba(244,168,150,.25),0 8px 24px rgba(244,168,150,.4); }
    50%     { box-shadow:0 0 0 12px rgba(244,168,150,.08),0 8px 32px rgba(244,168,150,.55); }
  }
  @keyframes sm-crit-pulse {
    0%,100% { box-shadow:0 0 0 4px rgba(239,68,68,.3),0 0 16px rgba(239,68,68,.5); }
    50%     { box-shadow:0 0 0 8px rgba(239,68,68,.12),0 0 28px rgba(239,68,68,.35); }
  }
`;

const LocateIcon = () => (
  <svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor">
    <path d="M12 8c-2.21 0-4 1.79-4 4s1.79 4 4 4 4-1.79 4-4-1.79-4-4-4zm8.94 3c-.46-4.17-3.77-7.48-7.94-7.94V1h-2v2.06C6.83 3.52 3.52 6.83 3.06 11H1v2h2.06c.46 4.17 3.77 7.48 7.94 7.94V23h2v-2.06c4.17-.46 7.48-3.77 7.94-7.94H23v-2h-2.06z"/>
  </svg>
);

const PinCritical = () => (
  <svg width="28" height="36" viewBox="0 0 28 36" fill="none">
    <path d="M14 0C6.268 0 0 6.268 0 14c0 9.75 14 22 14 22S28 23.75 28 14C28 6.268 21.732 0 14 0z" fill="#ef4444" fillOpacity=".9"/>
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

function PinCluster({ count = 0 }: { count: number }) {
  return (
    <div style={{
      width: 30, height: 30, borderRadius: "50%",
      background: "#2563eb", color: "#fff",
      display: "flex", alignItems: "center", justifyContent: "center",
      fontSize: ".72rem", fontWeight: 700,
      boxShadow: "0 0 0 4px rgba(37,99,235,.28)",
    }}>
      {count}
    </div>
  );
}

export default function StaticMap({
  pins = DEFAULT_PINS,
  statusLabel = "Active Crisis Zone",
  onSOSClick,
  showSOS = true,
}: StaticMapProps) {
  const [mapMode, setMapMode] = useState<"Map" | "Satellite">("Satellite");

  return (
    <>
      <style>{styles}</style>
      <div className="sm-wrap">

        {/* SVG road network */}
        <svg viewBox="0 0 800 560" preserveAspectRatio="xMidYMid slice"
          style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}>
          <rect width="800" height="560" fill="#7a8fa0"/>
          {/* Major roads */}
          <path d="M0,170 Q400,158 800,172" stroke="rgba(255,255,255,0.22)" strokeWidth="6" fill="none"/>
          <path d="M0,340 Q400,330 800,344" stroke="rgba(255,255,255,0.22)" strokeWidth="6" fill="none"/>
          <path d="M0,460 Q800,456 800,462"  stroke="rgba(255,255,255,0.14)" strokeWidth="4" fill="none"/>
          <path d="M210,0 Q212,280 210,560"  stroke="rgba(255,255,255,0.2)"  strokeWidth="5" fill="none"/>
          <path d="M430,0 Q432,280 430,560"  stroke="rgba(255,255,255,0.2)"  strokeWidth="5" fill="none"/>
          <path d="M650,0 Q652,280 650,560"  stroke="rgba(255,255,255,0.14)" strokeWidth="4" fill="none"/>
          {/* Minor roads */}
          {[85,260,400].map(y => (
            <path key={y} d={`M0,${y} Q800,${y-2} 800,${y}`} stroke="rgba(255,255,255,0.1)" strokeWidth="2" fill="none"/>
          ))}
          {[105,320,540,735].map(x => (
            <path key={x} d={`M${x},0 Q${x+2},280 ${x},560`} stroke="rgba(255,255,255,0.1)" strokeWidth="2" fill="none"/>
          ))}
          {/* Diagonals */}
          <path d="M0,0 Q400,240 800,560"   stroke="rgba(255,255,255,0.07)" strokeWidth="3" fill="none"/>
          <path d="M800,0 Q400,240 0,560"   stroke="rgba(255,255,255,0.07)" strokeWidth="3" fill="none"/>
          {/* City blocks */}
          {[[225,18,175,118],[450,18,170,118],[670,18,112,118],
            [225,188,175,112],[450,188,170,112],[670,188,112,112],
            [225,360,175,82],[450,360,170,82],[670,360,112,82],
            [225,462,175,76],[450,462,170,76],
          ].map(([x,y,w,h],i) => (
            <rect key={i} x={x} y={y} width={w} height={h} fill="rgba(0,0,0,0.1)" rx="4"/>
          ))}
        </svg>

        {/* Pins */}
        {pins.map(pin => (
          <div key={pin.id} className="sm-pin" style={{ top: pin.top, left: pin.left }}>
            {pin.type === "critical" && <PinCritical />}
            {pin.type === "warning"  && <PinWarning />}
            {pin.type === "safe"     && <PinSafe />}
            {pin.type === "cluster"  && <PinCluster count={pin.count ?? 0} />}
          </div>
        ))}

        {/* Status */}
        <div className="sm-status">
          <div className="sm-status-lbl">Status</div>
          <div className="sm-status-val">
            <div className="sm-dot"/>
            {statusLabel}
          </div>
        </div>

        {/* Locate */}
        <button className="sm-locate" aria-label="My location">
          <LocateIcon />
        </button>

        {/* SOS FAB */}
        {showSOS && (
          <button className="sm-sos" onClick={onSOSClick}>SOS</button>
        )}

        {/* Map / Satellite */}
        <div className="sm-toggle">
          {(["Map", "Satellite"] as const).map(m => (
            <button
              key={m}
              className={`sm-toggle-btn${mapMode === m ? " active" : ""}`}
              onClick={() => setMapMode(m)}
            >{m}</button>
          ))}
        </div>

        {/* Legend (admin mode — no SOS) */}
        {!showSOS && (
          <div className="sm-legend">
            <div className="sm-legend-title">Zone Status</div>
            <div className="sm-legend-row"><div className="sm-legend-dot" style={{ background: "#ef4444" }}/><span className="sm-legend-lbl">Critical</span></div>
            <div className="sm-legend-row"><div className="sm-legend-dot" style={{ background: "#f97316" }}/><span className="sm-legend-lbl">Warning</span></div>
            <div className="sm-legend-row"><div className="sm-legend-dot" style={{ background: "#22c55e" }}/><span className="sm-legend-lbl">Stable</span></div>
          </div>
        )}

      </div>
    </>
  );
}