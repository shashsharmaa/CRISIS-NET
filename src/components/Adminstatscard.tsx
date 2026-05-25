import { useEffect, useState } from "react";

interface Stats {
  total: number;
  resolved: number;
  pending: number;
  high: number;
}

interface AdminStatsCardsProps {
  stats?: Stats;
}

const defaultStats: Stats = { total: 1248, resolved: 892, pending: 312, high: 44 };

const styles = `
  .asc-grid {
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    gap: 16px;
  }
  .asc-card {
    background: #161c27;
    border: 1px solid rgba(255,255,255,0.08);
    border-radius: 12px;
    padding: 20px 22px;
    display: flex;
    flex-direction: column;
    gap: 10px;
    transition: border-color .2s, box-shadow .2s;
    cursor: default;
  }
  .asc-card:hover {
    border-color: rgba(255,255,255,0.13);
    box-shadow: 0 8px 32px rgba(0,0,0,.28);
  }
  .asc-card.danger { border-color: rgba(239,68,68,.22); }
  .asc-card.danger:hover { box-shadow: 0 8px 32px rgba(239,68,68,.1); }

  .asc-top { display: flex; align-items: center; justify-content: space-between; }
  .asc-label {
    font-size: .68rem; font-weight: 700;
    letter-spacing: .1em; text-transform: uppercase; color: #64748b;
  }
  .asc-label.red { color: #ef4444; }
  .asc-icon {
    width: 30px; height: 30px; border-radius: 8px;
    display: flex; align-items: center; justify-content: center;
  }
  .asc-value {
    font-size: 2.2rem; font-weight: 700;
    letter-spacing: .02em; color: #fff; line-height: 1;
  }
  .asc-value.red { color: #ef4444; }
  .asc-foot { font-size: .74rem; color: #64748b; }
  .asc-foot.green { color: #22c55e; }
  .asc-foot.red   { display: flex; align-items: center; gap: 5px; color: #ef4444; }
`;

export default function AdminStatsCards({ stats = defaultStats }: AdminStatsCardsProps) {
  const [counts, setCounts] = useState({ total: 0, resolved: 0, pending: 0, high: 0 });

  useEffect(() => {
    const steps = 55;
    let step = 0;
    const timer = setInterval(() => {
      step++;
      const ease = 1 - Math.pow(1 - step / steps, 3);
      setCounts({
        total:    Math.round(stats.total    * ease),
        resolved: Math.round(stats.resolved * ease),
        pending:  Math.round(stats.pending  * ease),
        high:     Math.round(stats.high     * ease),
      });
      if (step >= steps) clearInterval(timer);
    }, 16);
    return () => clearInterval(timer);
  }, [stats]);

  return (
    <>
      <style>{styles}</style>
      <div className="asc-grid">

        {/* Total */}
        <div className="asc-card">
          <div className="asc-top">
            <span className="asc-label">Total Requests</span>
            <span className="asc-icon" style={{ background: "rgba(37,99,235,.15)" }}>
              <svg width="15" height="15" viewBox="0 0 24 24" fill="#2563eb">
                <path d="M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm-5 14H7v-2h7v2zm3-4H7v-2h10v2zm0-4H7V7h10v2z"/>
              </svg>
            </span>
          </div>
          <div className="asc-value">{counts.total.toLocaleString()}</div>
          <div className="asc-foot green">↑ 12% from last hour</div>
        </div>

        {/* Resolved */}
        <div className="asc-card">
          <div className="asc-top">
            <span className="asc-label">Resolved</span>
            <span className="asc-icon" style={{ background: "rgba(34,197,94,.15)" }}>
              <svg width="15" height="15" viewBox="0 0 24 24" fill="#22c55e">
                <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/>
              </svg>
            </span>
          </div>
          <div className="asc-value">{counts.resolved.toLocaleString()}</div>
          <div className="asc-foot">71.4% resolution rate</div>
        </div>

        {/* Pending */}
        <div className="asc-card">
          <div className="asc-top">
            <span className="asc-label">Pending</span>
            <span className="asc-icon" style={{ background: "rgba(249,115,22,.15)" }}>
              <svg width="15" height="15" viewBox="0 0 24 24" fill="#f97316">
                <path d="M17 12h-5v5h5v-5zM16 1v2H8V1H6v2H5c-1.11 0-1.99.9-1.99 2L3 19c0 1.1.89 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2h-1V1h-2zm3 18H5V8h14v11z"/>
              </svg>
            </span>
          </div>
          <div className="asc-value">{counts.pending.toLocaleString()}</div>
          <div className="asc-foot">Active field teams: 45</div>
        </div>

        {/* High Priority */}
        <div className="asc-card danger">
          <div className="asc-top">
            <span className="asc-label red">High Priority</span>
            <span className="asc-icon" style={{ background: "rgba(239,68,68,.15)" }}>
              <svg width="15" height="15" viewBox="0 0 24 24" fill="#ef4444">
                <path d="M1 21h22L12 2 1 21zm12-3h-2v-2h2v2zm0-4h-2v-4h2v4z"/>
              </svg>
            </span>
          </div>
          <div className="asc-value red">{counts.high}</div>
          <div className="asc-foot red">
            <span style={{ width: 6, height: 6, borderRadius: "50%", background: "#ef4444", display: "inline-block" }}/>
            Requires immediate action
          </div>
        </div>

      </div>
    </>
  );
}