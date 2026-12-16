import { AlertTriangle, Building2, CheckCircle2, FileCheck2, MapPin, PhoneCall, ShieldAlert, UserCheck } from 'lucide-react';

export default function ComplianceCards({ store }) {
  const isVerified = store.isVerifiedByOwner;

  return (
    <section className="section">
      <div className="container">
        <div className="cards-grid">
          {/* Card 1: Drug Licence & Premises */}
          <article className="card">
            <div className="card-header">
              <div className="card-title-wrap">
                <div className="icon-box">
                  <FileCheck2 size={19} />
                </div>
                <h2>Drug Licence &amp; Premises</h2>
              </div>
              <span className={`badge ${isVerified ? 'badge-green' : 'badge-amber'}`}>
                {isVerified ? (
                  <>
                    <CheckCircle2 size={12} /> Verified
                  </>
                ) : (
                  <>
                    <AlertTriangle size={12} /> Owner Entry Needed
                  </>
                )}
              </span>
            </div>

            <div className="meta-list">
              <div className="meta-item">
                <span className="meta-label">Form 20 (General Retail)</span>
                <span className="meta-value">{store.drugLicenceForm20}</span>
              </div>
              <div className="meta-item">
                <span className="meta-label">Form 21 (Schedule C &amp; C1)</span>
                <span className="meta-value">{store.drugLicenceForm21}</span>
              </div>
              <div className="meta-item">
                <span className="meta-label">Licence Validity &amp; Hours</span>
                <span className="meta-value">
                  {store.licenceValidUpto} • {store.openingHours}
                </span>
              </div>
              <div className="meta-item">
                <span className="meta-label">Licensed Address</span>
                <span className="meta-value" style={{ fontWeight: 500 }}>
                  {store.address}, {store.cityStatePin}
                </span>
              </div>
            </div>
          </article>

          {/* Card 2: Registered Pharmacist */}
          <article className="card">
            <div className="card-header">
              <div className="card-title-wrap">
                <div className="icon-box">
                  <UserCheck size={19} />
                </div>
                <h2>Pharmacist On Duty</h2>
              </div>
              <span className={`badge ${isVerified ? 'badge-green' : 'badge-amber'}`}>
                {isVerified ? 'UPPC Registered' : 'Photo & Reg. Pending'}
              </span>
            </div>

            <div className="pharmacist-box">
              {store.pharmacistPhotoUrl ? (
                <img
                  src={store.pharmacistPhotoUrl}
                  alt={store.pharmacistName}
                  className="pharmacist-avatar"
                />
              ) : (
                <div className="pharmacist-avatar" aria-label="Pharmacist photo pending">
                  <UserCheck size={28} />
                </div>
              )}

              <div>
                <div style={{ fontWeight: 700, fontSize: '0.98rem' }}>{store.pharmacistName}</div>
                <div style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>
                  {store.pharmacistQualification}
                </div>
              </div>
            </div>

            <div className="meta-list">
              <div className="meta-item">
                <span className="meta-label">UP Pharmacy Council Reg. No.</span>
                <span className="meta-value">{store.pharmacistRegNo}</span>
              </div>
              <div className="meta-item">
                <span className="meta-label">Store Contact</span>
                <span className="meta-value">
                  <a href={`tel:${store.phone.replace(/\s+/g, '')}`} style={{ textDecoration: 'none', display: 'inline-flex', alignItems: 'center', gap: 6 }}>
                    <PhoneCall size={14} /> {store.phone}
                  </a>
                </span>
              </div>
              <div className="meta-item">
                <span className="meta-label">Store Map</span>
                <a
                  href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(store.mapsQuery)}`}
                  target="_blank"
                  rel="noreferrer"
                  style={{ color: 'var(--primary)', fontWeight: 600, fontSize: '0.86rem', display: 'inline-flex', alignItems: 'center', gap: 5 }}
                >
                  <MapPin size={14} /> View Swaroop Nagar Location
                </a>
              </div>
            </div>
          </article>

          {/* Card 3: Regulatory & Safety Compliance */}
          <article className="card">
            <div className="card-header">
              <div className="card-title-wrap">
                <div className="icon-box">
                  <Building2 size={19} />
                </div>
                <h2>FSDA &amp; Safety Disclosures</h2>
              </div>
              <span className="badge badge-blue">UP Compliance</span>
            </div>

            <div className="meta-list">
              <div className="meta-item">
                <span className="meta-label">Weekly Inventory Status</span>
                <span className="meta-value">{store.lastStockUpdated}</span>
              </div>
              <div className="meta-item">
                <span className="meta-label">Hospital PTR / PTC Mode</span>
                <span className="meta-value">
                  {store.hospitalAttachedMode
                    ? 'Active (Displays Manufacturer, PTR & PTC/MRP)'
                    : 'Standard Retail Mode'}
                </span>
              </div>
              <div className="meta-item">
                <span className="meta-label">Schedule H / H1 &amp; Codeine Policy</span>
                <span className="meta-value" style={{ fontWeight: 500, fontSize: '0.85rem' }}>
                  Valid doctor prescription mandatory for Schedule H/H1 drugs (including Pregabalin &amp; antibiotics). Codeine syrups strictly limited to 1 unit per prescription.
                </span>
              </div>
              <div
                style={{
                  marginTop: 4,
                  padding: '9px 11px',
                  borderRadius: 10,
                  background: '#eff6ff',
                  border: '1px solid #bfdbfe',
                  fontSize: '0.8rem',
                  color: '#1e3a8a',
                  display: 'flex',
                  alignItems: 'center',
                  gap: 8,
                }}
              >
                <ShieldAlert size={16} style={{ flexShrink: 0 }} />
                <span>
                  Report Adverse Drug Reactions (ADR): Toll-Free <strong>1800-180-3024</strong>
                </span>
              </div>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
