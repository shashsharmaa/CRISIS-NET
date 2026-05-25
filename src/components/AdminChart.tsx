interface BarItem  { label: string; value: number; }
interface DonutItem { label: string; value: number; color: string; }

interface AdminChartProps {
  barData?:   BarItem[];
  donutData?: DonutItem[];
}

const DEFAULT_BAR: BarItem[] = [
  { label: "Downtown", value: 87 },
  { label: "Westside",  value: 54 },
  { label: "Eastside",  value: 73 },
  { label: "North",     value: 42 },
  { label: "Harbor",    value: 61 },
  { label: "Valley",    value: 38 },
];

const DEFAULT_DONUT: DonutItem[] = [
  { label: "Resolved", value: 71.4, color: "#22c55e" },
  { label: "Pending",  value: 25.0, color: "#f97316" },
  { label: "Critical", value:  3.6, color: "#ef4444" },
];

const styles = `
  .ac-grid {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 16px;
  }
  .ac-card {
    background: #161c27;
    border: 1px solid rgba(255,255,255,0.08);
    border-radius: 12px;
    padding: 20px 22px;
  }
  .ac-title {
    font-size: .95rem; font-weight: 700;
    letter-spacing: .04em; color: #e2e8f0;
    margin-bottom: 18px;
  }

  /* Bar chart */
  .ac-bar-wrap {
    display: flex;
    align-items: flex-end;
    gap: 10px;
    height: 110px;
  }
  .ac-bar-group {
    flex: 1;
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 6px;
    height: 100%;
    justify-content: flex-end;
  }
  .ac-bar-col {
    width: 100%;
    border-radius: 5px 5px 0 0;
    background: #2563eb;
    opacity: .8;
    transition: opacity .2s;
    min-height: 4px;
  }
  .ac-bar-col:hover { opacity: 1; }
  .ac-bar-lbl {
    font-size: .64rem;
    color: #64748b;
    text-align: center;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
    max-width: 100%;
  }

  /* Donut chart */
  .ac-donut-wrap {
    display: flex;
    align-items: center;
    gap: 22px;
  }
  .ac-donut-legend {
    display: flex;
    flex-direction: column;
    gap: 10px;
  }
  .ac-dl-item {
    display: flex;
    align-items: center;
    gap: 8px;
  }
  .ac-dl-dot {
    width: 10px; height: 10px;
    border-radius: 50%; flex-shrink: 0;
  }
  .ac-dl-label { font-size: .78rem; color: #e2e8f0; flex: 1; }
  .ac-dl-val   { font-size: .78rem; color: #64748b; padding-left: 12px; }
`;

function DonutSVG({ data, size = 130 }: { data: DonutItem[]; size?: number }) {
  const r     = 48;
  const cx    = size / 2;
  const cy    = size / 2;
  const circ  = 2 * Math.PI * r;
  let offset  = 0;

  return (
    <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`}>
      {data.map((d, i) => {
        const dash = (d.value / 100) * circ;
        const gap  = circ - dash;
        const el = (
          <circle key={i} cx={cx} cy={cy} r={r}
            fill="none"
            stroke={d.color}
            strokeWidth={20}
            strokeDasharray={`${dash} ${gap}`}
            strokeDashoffset={-offset}
            style={{ transform: "rotate(-90deg)", transformOrigin: "center" }}
          />
        );
        offset += dash;
        return el;
      })}
    </svg>
  );
}

export default function AdminChart({ barData = DEFAULT_BAR, donutData = DEFAULT_DONUT }: AdminChartProps) {
  const maxVal = Math.max(...barData.map(d => d.value));

  return (
    <>
      <style>{styles}</style>
      <div className="ac-grid">

        {/* Bar chart */}
        <div className="ac-card">
          <div className="ac-title">Requests by Area</div>
          <div className="ac-bar-wrap">
            {barData.map(d => (
              <div key={d.label} className="ac-bar-group">
                <div
                  className="ac-bar-col"
                  style={{ height: `${(d.value / maxVal) * 100}%` }}
                  title={`${d.label}: ${d.value}`}
                />
                <span className="ac-bar-lbl">{d.label}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Donut chart */}
        <div className="ac-card">
          <div className="ac-title">Status Distribution</div>
          <div className="ac-donut-wrap">
            <DonutSVG data={donutData} />
            <div className="ac-donut-legend">
              {donutData.map(d => (
                <div key={d.label} className="ac-dl-item">
                  <div className="ac-dl-dot" style={{ background: d.color }} />
                  <span className="ac-dl-label">{d.label}</span>
                  <span className="ac-dl-val">{d.value}%</span>
                </div>
              ))}
            </div>
          </div>
        </div>

      </div>
    </>
  );
}