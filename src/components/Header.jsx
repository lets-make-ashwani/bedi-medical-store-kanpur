import { QrCode, Settings, ShieldCheck } from 'lucide-react';

export default function Header({ store, onOpenQr, onOpenOwner }) {
  return (
    <>
      <div className="topbar no-print">
        <div className="container topbar-inner">
          <span>
            UP FSDA Transparency Portal • Circular Ref: <strong>FSDA/OC/2026-27/3208</strong>
          </span>
          <span>
            National Pharmacovigilance ADR Helpline: <strong>1800-180-3024</strong>
          </span>
        </div>
      </div>

      <header className="site-header no-print">
        <div className="header-inner">
          <div className="brand">
            <div className="brand-mark" aria-hidden="true">
              <ShieldCheck size={24} />
            </div>
            <div>
              <div className="brand-title">{store.storeName}</div>
              <div className="brand-sub">{store.tagline}</div>
            </div>
          </div>

          <div className="header-actions">
            <button type="button" className="btn btn-outline" onClick={onOpenQr}>
              <QrCode size={17} />
              Counter QR Standee
            </button>
            <button type="button" className="btn btn-primary" onClick={onOpenOwner}>
              <Settings size={17} />
              Owner Setup &amp; Stock CSV
            </button>
          </div>
        </div>
      </header>
    </>
  );
}
