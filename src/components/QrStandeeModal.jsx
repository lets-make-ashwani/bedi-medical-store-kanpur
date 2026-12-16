import { useState } from 'react';
import { QRCodeSVG } from 'qrcode.react';
import { Printer, QrCode, X } from 'lucide-react';

export default function QrStandeeModal({ store, onClose }) {
  const defaultUrl = typeof window !== 'undefined' ? window.location.origin : 'https://bedi-medical-kanpur.vercel.app';
  const [customUrl, setCustomUrl] = useState(defaultUrl);

  return (
    <div className="modal-backdrop" role="dialog" aria-modal="true" aria-label="Counter QR Standee">
      <div className="modal">
        <div className="modal-header no-print">
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <QrCode size={20} color="var(--primary)" />
            <h3 style={{ fontSize: '1.05rem' }}>Billing Counter QR Standee (Print-Ready)</h3>
          </div>
          <button type="button" className="btn btn-outline btn-sm" onClick={onClose} aria-label="Close">
            <X size={16} />
          </button>
        </div>

        <div className="modal-body">
          <div className="field no-print" style={{ marginBottom: 16 }}>
            <label htmlFor="qr-url-input">Live Store Website URL (automatically uses your Vercel URL once deployed)</label>
            <input
              id="qr-url-input"
              type="url"
              className="input"
              value={customUrl}
              onChange={(e) => setCustomUrl(e.target.value)}
            />
          </div>

          <div className="standee-card printable-standee">
            <div style={{ fontSize: '0.78rem', fontWeight: 700, color: 'var(--primary)', textTransform: 'uppercase', letterSpacing: '0.06em' }}>
              UP FSDA Public Transparency Portal (Ref: FSDA/OC/2026-27/3208)
            </div>
            <h2 style={{ fontSize: '1.45rem', marginTop: 6 }}>{store.storeName}</h2>
            <p style={{ margin: '4px 0 0', fontSize: '0.86rem', color: 'var(--text-muted)' }}>
              {store.address}, {store.cityStatePin}
            </p>

            <div className="standee-qr-box">
              <QRCodeSVG value={customUrl || defaultUrl} size={184} level="M" />
            </div>

            <div style={{ fontWeight: 700, fontSize: '0.96rem', color: 'var(--text)' }}>
              Scan to Verify Drug Licence, Pharmacist &amp; Weekly Medicine Stock
            </div>
            <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginTop: 4 }}>
              Portal URL: <span style={{ fontWeight: 600 }}>{customUrl || defaultUrl}</span>
            </div>

            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
                gap: 10,
                marginTop: 16,
                textAlign: 'left',
                fontSize: '0.8rem',
                background: '#ffffff',
                border: '1px solid var(--border)',
                borderRadius: 10,
                padding: 12,
              }}
            >
              <div>
                <div style={{ color: 'var(--text-muted)', fontWeight: 600 }}>Drug Licence</div>
                <div style={{ fontWeight: 700 }}>{store.drugLicenceForm20}</div>
              </div>
              <div>
                <div style={{ color: 'var(--text-muted)', fontWeight: 600 }}>Registered Pharmacist</div>
                <div style={{ fontWeight: 700 }}>{store.pharmacistName}</div>
              </div>
            </div>

            <div className="adr-strip">
              <strong>National Pharmacovigilance Programme (PvPI) — CDSCO:</strong> To report any Adverse Drug Reaction (side effect), call Toll-Free Helpline <strong>1800-180-3024</strong>.
            </div>
          </div>
        </div>

        <div className="modal-footer no-print">
          <button type="button" className="btn btn-outline" onClick={onClose}>
            Close
          </button>
          <button type="button" className="btn btn-primary" onClick={() => window.print()}>
            <Printer size={16} />
            Print Standee (A4 / A5)
          </button>
        </div>
      </div>
    </div>
  );
}
