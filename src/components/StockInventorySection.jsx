import { useMemo, useState } from 'react';
import { MessageCircle, PackageCheck, Search, ShieldAlert } from 'lucide-react';

function getStatusBadgeClass(status) {
  const s = (status || '').toLowerCase();
  if (s.includes('out')) return 'badge-red';
  if (s.includes('low')) return 'badge-amber';
  return 'badge-green';
}

function getScheduleBadgeClass(schedule) {
  const s = (schedule || '').toLowerCase();
  if (s.includes('h1')) return 'badge-red';
  if (s.includes('h')) return 'badge-amber';
  return 'badge-slate';
}

export default function StockInventorySection({ store, inventory, onTogglePtrMode }) {
  const [query, setQuery] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('All');
  const [statusFilter, setStatusFilter] = useState('All');

  const categories = useMemo(() => {
    const unique = Array.from(new Set(inventory.map((item) => item.category).filter(Boolean)));
    return ['All', ...unique];
  }, [inventory]);

  const filteredItems = useMemo(() => {
    const q = query.trim().toLowerCase();
    return inventory.filter((item) => {
      const matchesQuery =
        !q ||
        item.brandName.toLowerCase().includes(q) ||
        item.genericName.toLowerCase().includes(q) ||
        item.manufacturer.toLowerCase().includes(q);
      const matchesCat = categoryFilter === 'All' || item.category === categoryFilter;
      const matchesStatus = statusFilter === 'All' || item.stockStatus === statusFilter;
      return matchesQuery && matchesCat && matchesStatus;
    });
  }, [inventory, query, categoryFilter, statusFilter]);

  const makeWhatsAppLink = (item) => {
    const rxNote =
      item.schedule === 'OTC'
        ? ''
        : ' (I have a valid doctor prescription for pickup at the counter.)';
    const text = `Hello ${store.storeName}, is ${item.brandName} (${item.packSize}) currently available?${rxNote}`;
    return `https://wa.me/${store.whatsappNumber}?text=${encodeURIComponent(text)}`;
  };

  return (
    <section className="section" id="stock-directory">
      <div className="container">
        <div className="stock-panel">
          <div className="stock-header">
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10, flexWrap: 'wrap' }}>
                <h2 style={{ fontSize: '1.25rem', display: 'inline-flex', alignItems: 'center', gap: 8 }}>
                  <PackageCheck size={22} color="var(--primary)" />
                  Weekly Medicine Stock &amp; Pricing Directory
                </h2>
                {store.isSampleInventory && (
                  <span className="badge badge-amber">Sample Preview — Upload Store CSV to Go Live</span>
                )}
              </div>
              <p style={{ margin: '6px 0 0', fontSize: '0.86rem', color: 'var(--text-muted)' }}>
                Last updated: <strong>{store.lastStockUpdated}</strong> • Total listed items:{' '}
                <strong>{inventory.length}</strong>
              </p>
            </div>

            <label className="toggle-pill">
              <input
                type="checkbox"
                checked={store.hospitalAttachedMode}
                onChange={(e) => onTogglePtrMode(e.target.checked)}
              />
              <span>Show Hospital PTR / PTC Columns</span>
            </label>
          </div>

          <div className="stock-controls">
            <div className="search-wrap">
              <Search size={16} />
              <input
                type="text"
                className="input"
                placeholder="Search medicine brand, generic salt, or company..."
                value={query}
                onChange={(e) => setQuery(e.target.value)}
              />
            </div>

            <div className="filter-group">
              <select
                className="select"
                value={categoryFilter}
                onChange={(e) => setCategoryFilter(e.target.value)}
                aria-label="Filter by category"
              >
                {categories.map((c) => (
                  <option key={c} value={c}>
                    {c === 'All' ? 'All Categories' : c}
                  </option>
                ))}
              </select>

              <select
                className="select"
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                aria-label="Filter by availability"
              >
                <option value="All">All Stock Status</option>
                <option value="In Stock">In Stock</option>
                <option value="Low Stock">Low Stock</option>
                <option value="Out of Stock">Out of Stock</option>
              </select>
            </div>
          </div>

          <div className="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>Brand &amp; Generic Composition</th>
                  <th>Manufacturer</th>
                  <th>Category &amp; Schedule</th>
                  <th>Pack</th>
                  {store.hospitalAttachedMode && <th>PTR (₹)</th>}
                  <th>{store.hospitalAttachedMode ? 'PTC / MRP (₹)' : 'MRP (₹)'}</th>
                  <th>Availability</th>
                  <th>Counter Inquiry</th>
                </tr>
              </thead>
              <tbody>
                {filteredItems.length === 0 ? (
                  <tr>
                    <td colSpan={store.hospitalAttachedMode ? 8 : 7} style={{ textAlign: 'center', padding: 32, color: 'var(--text-muted)' }}>
                      No medicines match your current search or filter.
                    </td>
                  </tr>
                ) : (
                  filteredItems.map((item) => (
                    <tr key={item.id}>
                      <td>
                        <div className="med-name">{item.brandName}</div>
                        <div className="med-salt">{item.genericName}</div>
                      </td>
                      <td>{item.manufacturer}</td>
                      <td>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: 4, alignItems: 'flex-start' }}>
                          <span style={{ fontSize: '0.82rem', fontWeight: 600 }}>{item.category}</span>
                          <span className={`badge ${getScheduleBadgeClass(item.schedule)}`}>
                            {item.schedule !== 'OTC' && <ShieldAlert size={11} />}
                            {item.schedule}
                          </span>
                        </div>
                      </td>
                      <td>{item.packSize}</td>
                      {store.hospitalAttachedMode && (
                        <td style={{ fontWeight: 600 }}>₹{Number(item.ptr).toFixed(2)}</td>
                      )}
                      <td style={{ fontWeight: 700 }}>₹{Number(item.ptc).toFixed(2)}</td>
                      <td>
                        <span className={`badge ${getStatusBadgeClass(item.stockStatus)}`}>
                          {item.stockStatus} ({item.qty})
                        </span>
                      </td>
                      <td>
                        <a
                          href={makeWhatsAppLink(item)}
                          target="_blank"
                          rel="noreferrer"
                          className="btn btn-whatsapp btn-sm"
                        >
                          <MessageCircle size={14} />
                          Ask Store
                        </a>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  );
}
