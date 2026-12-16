import { useState } from 'react';
import { Download, RotateCcw, Save, Upload, X } from 'lucide-react';
import { generateSampleCsv, parseInventoryCsv } from '../utils/csvParser';

export default function OwnerAdminModal({
  store,
  inventory,
  onSaveStore,
  onUpdateInventory,
  onResetDefaults,
  onClose,
}) {
  const [form, setForm] = useState({ ...store });
  const [csvFeedback, setCsvFeedback] = useState('');
  const [csvError, setCsvError] = useState('');

  const updateField = (key, value) => {
    setForm((prev) => ({ ...prev, [key]: value }));
  };

  const handlePhotoUpload = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.size > 1024 * 1024) {
      setCsvError('Please choose a pharmacist photo smaller than 1 MB.');
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      updateField('pharmacistPhotoUrl', String(reader.result || ''));
    };
    reader.readAsDataURL(file);
  };

  const handleCsvUpload = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setCsvError('');
    setCsvFeedback('');
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = parseInventoryCsv(String(reader.result || ''));
        const today = new Date().toLocaleDateString('en-IN', {
          day: '2-digit',
          month: 'short',
          year: 'numeric',
        });
        onUpdateInventory(parsed, `${today} (Uploaded: ${file.name})`);
        setForm((prev) => ({
          ...prev,
          lastStockUpdated: `${today} (Uploaded: ${file.name})`,
          isSampleInventory: false,
        }));
        setCsvFeedback(`Loaded ${parsed.length} medicines from ${file.name}.`);
      } catch (err) {
        setCsvError(err instanceof Error ? err.message : 'Unable to parse CSV file.');
      }
    };
    reader.readAsText(file);
  };

  const handleDownloadTemplate = () => {
    const blob = new Blob([generateSampleCsv()], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'up-medical-stock-template.csv';
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleExportConfig = () => {
    const payload = {
      store: form,
      inventory,
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'store-compliance-backup.json';
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const hasRealLic =
      !form.drugLicenceForm20.toUpperCase().includes('PENDING') &&
      !form.pharmacistRegNo.toUpperCase().includes('PENDING') &&
      !form.pharmacistName.toUpperCase().includes('PENDING');
    onSaveStore({
      ...form,
      isVerifiedByOwner: hasRealLic,
    });
    onClose();
  };

  return (
    <div className="modal-backdrop" role="dialog" aria-modal="true" aria-label="Owner Setup and Stock Upload">
      <div className="modal">
        <div className="modal-header">
          <div>
            <h3 style={{ fontSize: '1.08rem' }}>Store Owner Setup &amp; Weekly Stock CSV</h3>
            <p style={{ margin: '2px 0 0', fontSize: '0.8rem', color: 'var(--text-muted)' }}>
              Enter official Drug Licence &amp; Pharmacist details or upload weekly billing CSV (saved locally in browser).
            </p>
          </div>
          <button type="button" className="btn btn-outline btn-sm" onClick={onClose} aria-label="Close">
            <X size={16} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="modal-body">
          <div className="form-grid">
            <div className="field">
              <label htmlFor="storeName">Store Name</label>
              <input
                id="storeName"
                className="input"
                value={form.storeName}
                onChange={(e) => updateField('storeName', e.target.value)}
                required
              />
            </div>

            <div className="field">
              <label htmlFor="phone">Phone / WhatsApp</label>
              <input
                id="phone"
                className="input"
                value={form.phone}
                onChange={(e) => updateField('phone', e.target.value)}
              />
            </div>

            <div className="field field-full">
              <label htmlFor="address">Premises Address</label>
              <input
                id="address"
                className="input"
                value={form.address}
                onChange={(e) => updateField('address', e.target.value)}
                required
              />
            </div>

            <div className="field">
              <label htmlFor="form20">Drug Licence No. (Form 20)</label>
              <input
                id="form20"
                className="input"
                value={form.drugLicenceForm20}
                onChange={(e) => updateField('drugLicenceForm20', e.target.value)}
                placeholder="e.g., UP-KNP-20-XXXXXX"
              />
            </div>

            <div className="field">
              <label htmlFor="form21">Drug Licence No. (Form 21)</label>
              <input
                id="form21"
                className="input"
                value={form.drugLicenceForm21}
                onChange={(e) => updateField('drugLicenceForm21', e.target.value)}
                placeholder="e.g., UP-KNP-21-XXXXXX"
              />
            </div>

            <div className="field">
              <label htmlFor="validUpto">Licence Valid Upto</label>
              <input
                id="validUpto"
                className="input"
                value={form.licenceValidUpto}
                onChange={(e) => updateField('licenceValidUpto', e.target.value)}
                placeholder="e.g., 31 Dec 2029"
              />
            </div>

            <div className="field">
              <label htmlFor="hours">Store Timings</label>
              <input
                id="hours"
                className="input"
                value={form.openingHours}
                onChange={(e) => updateField('openingHours', e.target.value)}
              />
            </div>

            <div className="field">
              <label htmlFor="pharmName">Registered Pharmacist Name</label>
              <input
                id="pharmName"
                className="input"
                value={form.pharmacistName}
                onChange={(e) => updateField('pharmacistName', e.target.value)}
              />
            </div>

            <div className="field">
              <label htmlFor="pharmReg">UP Pharmacy Council Reg. No.</label>
              <input
                id="pharmReg"
                className="input"
                value={form.pharmacistRegNo}
                onChange={(e) => updateField('pharmacistRegNo', e.target.value)}
                placeholder="e.g., UPPC-XXXXXX"
              />
            </div>

            <div className="field field-full">
              <label htmlFor="pharmPhoto">Upload Pharmacist Photo (under 1 MB)</label>
              <input id="pharmPhoto" type="file" accept="image/*" className="input" onChange={handlePhotoUpload} />
            </div>

            <div className="field field-full" style={{ paddingTop: 6, borderTop: '1px solid var(--border)' }}>
              <label htmlFor="stockCsv">Weekly Medicine Stock CSV Upload (Marg / Excel / Vyapar export)</label>
              <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', alignItems: 'center' }}>
                <label className="btn btn-outline btn-sm" style={{ cursor: 'pointer' }}>
                  <Upload size={15} />
                  Choose Stock CSV
                  <input id="stockCsv" type="file" accept=".csv,text/csv" onChange={handleCsvUpload} hidden />
                </label>
                <button type="button" className="btn btn-outline btn-sm" onClick={handleDownloadTemplate}>
                  <Download size={15} />
                  Download Sample CSV
                </button>
                <button type="button" className="btn btn-outline btn-sm" onClick={handleExportConfig}>
                  <Download size={15} />
                  Export JSON Backup
                </button>
              </div>
              {csvFeedback && <div style={{ color: 'var(--green-text)', fontSize: '0.82rem', fontWeight: 600 }}>{csvFeedback}</div>}
              {csvError && <div style={{ color: 'var(--red-text)', fontSize: '0.82rem', fontWeight: 600 }}>{csvError}</div>}
            </div>
          </div>

          <div className="modal-footer" style={{ margin: '18px -20px -20px' }}>
            <button
              type="button"
              className="btn btn-outline"
              onClick={() => {
                onResetDefaults();
                onClose();
              }}
            >
              <RotateCcw size={15} />
              Reset Defaults
            </button>
            <button type="button" className="btn btn-outline" onClick={onClose}>
              Cancel
            </button>
            <button type="submit" className="btn btn-primary">
              <Save size={15} />
              Save Store Details
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
