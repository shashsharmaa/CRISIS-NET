import { useState } from "react";

interface FormData {
  name:     string;
  location: string;
  urgency:  string;
  details:  string;
}

interface UserFormProps {
  onSubmit?: (data: FormData) => void;
}

const styles = `
  @import url('https://fonts.googleapis.com/css2?family=Rajdhani:wght@700&family=DM+Sans:wght@400;500;600&display=swap');

  .uf-wrap {
    background: #182030;
    border: 1px solid rgba(255,255,255,0.09);
    border-radius: 14px;
    padding: 18px 20px;
    font-family: 'DM Sans', sans-serif;
  }

  /* Head */
  .uf-head {
    display: flex; align-items: center; gap: 10px;
    font-family: 'Rajdhani', sans-serif;
    font-size: 1.1rem; font-weight: 700;
    letter-spacing: .04em; color: #e8edf5;
    margin-bottom: 18px;
  }

  /* Fields */
  .uf-group { margin-bottom: 13px; }
  .uf-label {
    display: block; font-size: .63rem; font-weight: 700;
    letter-spacing: .13em; text-transform: uppercase;
    color: #6b7a99; margin-bottom: 6px;
  }
  .uf-input, .uf-select, .uf-textarea {
    width: 100%; background: #1a2438;
    border: 1px solid rgba(255,255,255,0.1);
    border-radius: 8px; padding: 11px 13px;
    color: #e8edf5; font-family: 'DM Sans', sans-serif;
    font-size: .88rem; outline: none;
    transition: border-color .2s, box-shadow .2s;
  }
  .uf-input::placeholder, .uf-textarea::placeholder { color: #3f5070; }
  .uf-input:focus, .uf-select:focus, .uf-textarea:focus {
    border-color: rgba(59,130,246,.55);
    box-shadow: 0 0 0 3px rgba(59,130,246,.1);
  }

  .uf-select {
    appearance: none; cursor: pointer;
    background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='%236b7a99'%3E%3Cpath d='M7 10l5 5 5-5z'/%3E%3C/svg%3E");
    background-repeat: no-repeat;
    background-position: right 11px center;
    background-size: 20px;
  }
  .uf-select option { background: #1a2438; }

  .uf-urgency-pills {
    display: flex; gap: 8px; flex-wrap: wrap;
  }
  .uf-pill {
    padding: 7px 14px; border-radius: 7px; cursor: pointer;
    font-size: .78rem; font-weight: 500;
    border: 1px solid rgba(255,255,255,0.1);
    background: #1a2438; color: #6b7a99;
    transition: all .2s; font-family: 'DM Sans', sans-serif;
  }
  .uf-pill:hover   { border-color: rgba(255,255,255,0.2); color: #e8edf5; }
  .uf-pill.critical { border-color: rgba(239,68,68,.5); background: rgba(239,68,68,.12); color: #f87171; }
  .uf-pill.high     { border-color: rgba(249,115,22,.5); background: rgba(249,115,22,.12); color: #fb923c; }
  .uf-pill.medium   { border-color: rgba(234,179,8,.5);  background: rgba(234,179,8,.1);  color: #fbbf24; }
  .uf-pill.low      { border-color: rgba(34,197,94,.5);  background: rgba(34,197,94,.1);  color: #4ade80; }

  .uf-textarea { resize: vertical; min-height: 95px; line-height: 1.6; }

  /* Character count */
  .uf-char { font-size: .68rem; color: #3d4a5c; text-align: right; margin-top: 4px; }

  /* Submit */
  .uf-btn {
    width: 100%; padding: 14px; border-radius: 10px; border: none;
    background: #f4a896; color: #5c1a0e;
    font-family: 'DM Sans', sans-serif; font-size: .95rem; font-weight: 700;
    cursor: pointer; display: flex; align-items: center; justify-content: center;
    gap: 10px; margin-top: 6px; transition: all .2s; letter-spacing: .02em;
  }
  .uf-btn:hover {
    background: #f09b87;
    box-shadow: 0 6px 24px rgba(244,168,150,.35);
    transform: translateY(-1px);
  }
  .uf-btn:active  { transform: translateY(0); }
  .uf-btn:disabled { opacity: .6; cursor: not-allowed; transform: none; }
  .uf-btn.sent {
    background: rgba(34,197,94,.18);
    color: #22c55e;
    border: 1px solid rgba(34,197,94,.4);
  }

  /* Validation error */
  .uf-error {
    background: rgba(239,68,68,.1);
    border: 1px solid rgba(239,68,68,.3);
    border-radius: 8px; padding: 9px 13px;
    font-size: .8rem; color: #f87171;
    margin-bottom: 10px;
    animation: uf-shake .3s ease;
  }
  @keyframes uf-shake {
    0%,100%{transform:translateX(0)} 25%{transform:translateX(-5px)} 75%{transform:translateX(5px)}
  }
`;

const URGENCY_OPTIONS = [
  { value: "critical", label: "🔴 Critical" },
  { value: "high",     label: "🟠 High" },
  { value: "medium",   label: "🟡 Medium" },
  { value: "low",      label: "🟢 Low" },
];

const MegaphoneIcon = () => (
  <svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor">
    <path d="M18 3v2h-2V3H8v2H6V3H4v18h2v-2h2v2h8v-2h2v2h2V3h-2zm-8 14H6v-2h4v2zm0-4H6v-2h4v2zm0-4H6V7h4v2zm10 8h-4v-2h4v2zm0-4h-4v-2h4v2zm0-4h-4V7h4v2z"/>
  </svg>
);

export default function UserForm({ onSubmit }: UserFormProps) {
  const [form, setForm] = useState<FormData>({
    name: "", location: "", urgency: "high", details: "",
  });
  const [sent,  setSent]  = useState(false);
  const [error, setError] = useState("");

  const set = (k: keyof FormData, v: string) => {
    setForm(p => ({ ...p, [k]: v }));
    setError("");
  };

  const handleSubmit = () => {
    if (!form.name.trim())     { setError("Please enter your name.");     return; }
    if (!form.location.trim()) { setError("Please enter your location."); return; }
    setError("");
    setSent(true);
    onSubmit?.(form);
    setTimeout(() => {
      setSent(false);
      setForm({ name: "", location: "", urgency: "high", details: "" });
    }, 4000);
  };

  return (
    <>
      <style>{styles}</style>
      <div className="uf-wrap">
        <div className="uf-head">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="#f87171">
            <path d="M12 2l2.4 7.4H22l-6.2 4.5 2.4 7.4L12 17l-6.2 4.3 2.4-7.4L2 9.4h7.6z"/>
          </svg>
          Distress Form
        </div>

        {/* Validation error */}
        {error && <div className="uf-error">{error}</div>}

        {/* Name */}
        <div className="uf-group">
          <label className="uf-label">Name</label>
          <input className="uf-input" type="text" placeholder="Enter full name"
            value={form.name} onChange={e => set("name", e.target.value)} />
        </div>

        {/* Location */}
        <div className="uf-group">
          <label className="uf-label">Area / Location</label>
          <input className="uf-input" type="text" placeholder="E.g., Sector 4, Downtown"
            value={form.location} onChange={e => set("location", e.target.value)} />
        </div>

        {/* Urgency pills */}
        <div className="uf-group">
          <label className="uf-label">Urgency Level</label>
          <div className="uf-urgency-pills">
            {URGENCY_OPTIONS.map(opt => (
              <button
                key={opt.value}
                className={`uf-pill${form.urgency === opt.value ? ` ${opt.value}` : ""}`}
                onClick={() => set("urgency", opt.value)}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>

        {/* Details */}
        <div className="uf-group">
          <label className="uf-label">Situation Details</label>
          <textarea
            className="uf-textarea"
            placeholder="Describe the current situation..."
            value={form.details}
            onChange={e => set("details", e.target.value)}
            maxLength={300}
          />
          <div className="uf-char">{form.details.length}/300</div>
        </div>

        {/* Submit */}
        <button
          className={`uf-btn${sent ? " sent" : ""}`}
          onClick={handleSubmit}
          disabled={sent}
        >
          {sent
            ? <>✓ &nbsp;SOS Request Sent!</>
            : <><MegaphoneIcon /> Send SOS Request</>
          }
        </button>
      </div>
    </>
  );
}