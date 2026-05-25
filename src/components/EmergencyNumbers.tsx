interface Contact {
  name:   string;
  number: string;
}

interface EmergencyContactsProps {
  contacts?: Contact[];
}

const DEFAULT_CONTACTS: Contact[] = [
  { name: "Local Police",    number: "911" },
  { name: "Fire Department", number: "911" },
  { name: "Medical Rescue",  number: "1-800-MED-RESCUE" },
];

const styles = `
  .ec-wrap {
    background: #182030;
    border: 1px solid rgba(255,255,255,0.09);
    border-radius: 14px;
    padding: 18px 20px;
  }
  .ec-head {
    display: flex;
    align-items: center;
    gap: 10px;
    font-size: 1.1rem;
    font-weight: 700;
    letter-spacing: .04em;
    color: #e8edf5;
    margin-bottom: 16px;
  }
  .ec-row {
    background: #1e2a3c;
    border: 1px solid rgba(255,255,255,0.09);
    border-radius: 10px;
    padding: 12px 14px;
    display: flex;
    align-items: center;
    justify-content: space-between;
    margin-bottom: 10px;
    transition: border-color .2s;
  }
  .ec-row:last-child { margin-bottom: 0; }
  .ec-row:hover { border-color: rgba(255,255,255,0.15); }
  .ec-name {
    font-size: .9rem; font-weight: 600;
    color: #e8edf5; margin-bottom: 3px;
  }
  .ec-num {
    font-size: .75rem; color: #6b7a99;
  }
  .ec-call {
    width: 38px; height: 38px;
    border-radius: 50%;
    background: rgba(59,130,246,.12);
    border: 1px solid rgba(59,130,246,.28);
    color: #3b82f6;
    display: flex; align-items: center; justify-content: center;
    cursor: pointer; flex-shrink: 0;
    transition: all .2s;
  }
  .ec-call:hover {
    background: rgba(59,130,246,.22);
    border-color: #3b82f6;
    box-shadow: 0 0 12px rgba(59,130,246,.3);
  }
`;

const PhoneIcon = () => (
  <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor">
    <path d="M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z"/>
  </svg>
);

const ContactIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="#94a3b8">
    <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 15v-4H7l5-8v4h4l-5 8z"/>
  </svg>
);

export default function EmergencyContacts({ contacts = DEFAULT_CONTACTS }: EmergencyContactsProps) {
  return (
    <>
      <style>{styles}</style>
      <div className="ec-wrap">
        <div className="ec-head">
          <ContactIcon />
          Emergency Contacts
        </div>

        {contacts.map(c => (
          <div key={c.name} className="ec-row">
            <div>
              <div className="ec-name">{c.name}</div>
              <div className="ec-num">{c.number}</div>
            </div>
            <button
              className="ec-call"
              onClick={() => window.open(`tel:${c.number}`)}
              aria-label={`Call ${c.name}`}
            >
              <PhoneIcon />
            </button>
          </div>
        ))}
      </div>
    </>
  );
}