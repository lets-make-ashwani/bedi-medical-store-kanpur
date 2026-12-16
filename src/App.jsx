import { useEffect, useState } from 'react';
import { AlertCircle, MapPin, MessageCircle, QrCode, ShieldCheck } from 'lucide-react';
import Header from './components/Header';
import ComplianceCards from './components/ComplianceCards';
import StockInventorySection from './components/StockInventorySection';
import QrStandeeModal from './components/QrStandeeModal';
import OwnerAdminModal from './components/OwnerAdminModal';
import { DEFAULT_STORE_CONFIG, SAMPLE_INVENTORY } from './data/defaultStoreData';

const STORAGE_STORE_KEY = 'up_pharmacy_store_config_v1';
const STORAGE_STOCK_KEY = 'up_pharmacy_stock_items_v1';

export default function App() {
  const [store, setStore] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_STORE_KEY);
      return saved ? { ...DEFAULT_STORE_CONFIG, ...JSON.parse(saved) } : DEFAULT_STORE_CONFIG;
    } catch {
      return DEFAULT_STORE_CONFIG;
    }
  });

  const [inventory, setInventory] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_STOCK_KEY);
      return saved ? JSON.parse(saved) : SAMPLE_INVENTORY;
    } catch {
      return SAMPLE_INVENTORY;
    }
  });

  const [showQrModal, setShowQrModal] = useState(false);
  const [showOwnerModal, setShowOwnerModal] = useState(false);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_STORE_KEY, JSON.stringify(store));
    } catch {
      // Ignore storage quota errors
    }
  }, [store]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_STOCK_KEY, JSON.stringify(inventory));
    } catch {
      // Ignore storage quota errors
    }
  }, [inventory]);

  const handleUpdateInventory = (newItems, updatedLabel) => {
    setInventory(newItems);
    setStore((prev) => ({
      ...prev,
      lastStockUpdated: updatedLabel,
      isSampleInventory: false,
    }));
  };

  const handleResetDefaults = () => {
    localStorage.removeItem(STORAGE_STORE_KEY);
    localStorage.removeItem(STORAGE_STOCK_KEY);
    setStore(DEFAULT_STORE_CONFIG);
    setInventory(SAMPLE_INVENTORY);
  };

  return (
    <div>
      <Header
        store={store}
        onOpenQr={() => setShowQrModal(true)}
        onOpenOwner={() => setShowOwnerModal(true)}
      />

      <main className="no-print">
        <section className="hero">
          <div className="container hero-grid">
            <div>
              <div className="hero-badge">
                <ShieldCheck size={15} />
                Swaroop Nagar, Kanpur • Opposite L.L.R. (Hallet) Hospital
              </div>
              <h1>{store.storeName}</h1>
              <div className="hero-address">
                <MapPin size={18} style={{ flexShrink: 0, marginTop: 2 }} />
                <span>
                  {store.address}, {store.cityStatePin}
                </span>
              </div>

              <div className="hero-cta">
                <a href="#stock-directory" className="btn btn-outline" style={{ background: '#fff', color: '#0f766e' }}>
                  Check Weekly Medicine Stock
                </a>
                <a
                  href={`https://wa.me/${store.whatsappNumber}?text=${encodeURIComponent(
                    `Hello ${store.storeName}, I would like to check medicine availability for counter pickup.`
                  )}`}
                  target="_blank"
                  rel="noreferrer"
                  className="btn btn-whatsapp"
                >
                  <MessageCircle size={17} />
                  WhatsApp Store Desk
                </a>
                <button
                  type="button"
                  className="btn btn-outline"
                  style={{ background: 'rgba(255,255,255,0.12)', color: '#fff', borderColor: 'rgba(255,255,255,0.35)' }}
                  onClick={() => setShowQrModal(true)}
                >
                  <QrCode size={17} />
                  Print Counter QR
                </button>
              </div>
            </div>

            <div className="hero-status-card">
              <div style={{ fontSize: '0.82rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.05em', color: '#99f6e4', marginBottom: 6 }}>
                UP FSDA Compliance Snapshot
              </div>
              <div className="hero-stat-row">
                <span>Store Status</span>
                <strong>{store.isVerifiedByOwner ? 'Owner Verified' : 'Pending Owner Entry'}</strong>
              </div>
              <div className="hero-stat-row">
                <span>Drug Licence (Form 20/21)</span>
                <strong>{store.isVerifiedByOwner ? store.drugLicenceForm20 : 'Enter in Owner Setup'}</strong>
              </div>
              <div className="hero-stat-row">
                <span>Registered Pharmacist</span>
                <strong>{store.isVerifiedByOwner ? store.pharmacistName : 'Pending Photo & Reg.'}</strong>
              </div>
              <div className="hero-stat-row">
                <span>Weekly Stock Items</span>
                <strong>{inventory.length} Listed</strong>
              </div>
            </div>
          </div>
        </section>

        {(!store.isVerifiedByOwner || store.isSampleInventory) && (
          <div className="container">
            <div className="notice-banner">
              <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                <AlertCircle size={19} style={{ flexShrink: 0 }} />
                <span>
                  <strong>Owner Action Required Before Live Inspection:</strong> Real Drug Licence numbers (Form 20/21), Registered Pharmacist UPPC ID + Photo, and actual billing CSV stock must be entered by the store owner.
                </span>
              </div>
              <button type="button" className="btn btn-primary btn-sm" onClick={() => setShowOwnerModal(true)}>
                Enter Store Details Now
              </button>
            </div>
          </div>
        )}

        <ComplianceCards store={store} />

        <StockInventorySection
          store={store}
          inventory={inventory}
          onTogglePtrMode={(checked) =>
            setStore((prev) => ({ ...prev, hospitalAttachedMode: checked }))
          }
        />
      </main>

      <footer className="site-footer no-print">
        <div className="container footer-grid">
          <div>
            <strong>{store.storeName}</strong> — {store.address}, {store.cityStatePin}
          </div>
          <div>
            UP FSDA Circular <code>FSDA/OC/2026-27/3208</code> Compliance Portal • ADR Helpline: <strong>1800-180-3024</strong>
          </div>
        </div>
      </footer>

      {showQrModal && <QrStandeeModal store={store} onClose={() => setShowQrModal(false)} />}

      {showOwnerModal && (
        <OwnerAdminModal
          store={store}
          inventory={inventory}
          onSaveStore={setStore}
          onUpdateInventory={handleUpdateInventory}
          onResetDefaults={handleResetDefaults}
          onClose={() => setShowOwnerModal(false)}
        />
      )}
    </div>
  );
}
