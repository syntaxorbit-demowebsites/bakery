'use client';

import { useEffect, useMemo, useState } from 'react';
import AdminSidebar from '@/components/admin/AdminSidebar';
import { loadProducts, adjustStock, setStock } from '@/lib/adminStore';
import { CATEGORIES, LOW_STOCK_THRESHOLD, formatPrice } from '@/lib/products';
import { showToast } from '@/components/admin/Toast';

export default function InventoryClient() {
  const [items, setItems] = useState([]);
  const [filter, setFilter] = useState('All');
  const [onlyAlerts, setOnlyAlerts] = useState(false);

  useEffect(() => {
    setItems(loadProducts());
    const onChange = () => setItems(loadProducts());
    window.addEventListener('honeycrumb:products-updated', onChange);
    return () => window.removeEventListener('honeycrumb:products-updated', onChange);
  }, []);

  const lowCount = useMemo(() => items.filter((p) => p.stock <= LOW_STOCK_THRESHOLD).length, [items]);
  const outCount = useMemo(() => items.filter((p) => p.stock === 0).length, [items]);

  const visible = items
    .filter((p) => filter === 'All' || p.category === filter)
    .filter((p) => !onlyAlerts || p.stock <= LOW_STOCK_THRESHOLD);

  const onAdjust = (p, delta) => {
    adjustStock(p.id, delta);
    if (delta > 0) showToast(`+${delta} ${p.name}`, 'success');
    else showToast(`Removed ${Math.abs(delta)} from ${p.name}`, 'info');
  };

  const onSetExact = (p, value) => {
    setStock(p.id, value);
  };

  return (
    <div className="admin-shell">
      <AdminSidebar />
      <div className="admin-main">
        <div className="admin-header">
          <div>
            <h1>Inventory</h1>
            <p className="admin-sub">Adjust stock, watch the alerts. Threshold for low-stock: {LOW_STOCK_THRESHOLD} units.</p>
          </div>
        </div>

        <div className="stat-grid" style={{ gridTemplateColumns: 'repeat(3, 1fr)' }}>
          <div className="stat-card">
            <div className="stat-label">Total SKUs</div>
            <div className="stat-value">{items.length}</div>
          </div>
          <div className="stat-card">
            <div className="stat-label">Low stock</div>
            <div className="stat-value">{lowCount}</div>
          </div>
          <div className="stat-card">
            <div className="stat-label">Sold out</div>
            <div className="stat-value">{outCount}</div>
          </div>
        </div>

        <div className="shop-toolbar" style={{ marginBottom: 16, marginTop: 24 }}>
          <select className="sort-select" value={filter} onChange={(e) => setFilter(e.target.value)}>
            <option value="All">All categories</option>
            {CATEGORIES.map((c) => <option key={c} value={c}>{c}</option>)}
          </select>
          <button className={`chip${onlyAlerts ? ' active' : ''}`} onClick={() => setOnlyAlerts((o) => !o)}>
            {onlyAlerts ? '✓ ' : ''}Alerts only
          </button>
          <span style={{ fontFamily: 'var(--font-display)', letterSpacing: '0.5px' }}>
            {visible.length} shown
          </span>
        </div>

        <div className="table-wrap">
          <table className="admin-table">
            <thead>
              <tr>
                <th></th>
                <th>Product</th>
                <th>Category</th>
                <th>Price</th>
                <th>Status</th>
                <th>Stock</th>
                <th>Adjust</th>
              </tr>
            </thead>
            <tbody>
              {visible.map((p) => {
                const status =
                  p.stock === 0 ? <span className="stock-badge out">SOLD OUT</span>
                  : p.stock <= LOW_STOCK_THRESHOLD ? <span className="stock-badge low">LOW</span>
                  : <span className="stock-badge good">OK</span>;
                return (
                  <tr key={p.id}>
                    <td><img className="table-thumb" src={p.image} alt="" /></td>
                    <td><strong>{p.name}</strong></td>
                    <td><span className="cat-pill">{p.category}</span></td>
                    <td>{formatPrice(p.price)}</td>
                    <td>{status}</td>
                    <td>
                      <input
                        type="number"
                        min="0"
                        value={p.stock}
                        onChange={(e) => onSetExact(p, e.target.value)}
                        style={{
                          width: 76,
                          padding: '8px 12px',
                          border: '2px solid var(--cream-deep)',
                          borderRadius: 999,
                          background: 'var(--cream)',
                          textAlign: 'center',
                          fontWeight: 700,
                        }}
                      />
                    </td>
                    <td>
                      <div className="stock-stepper">
                        <button onClick={() => onAdjust(p, -1)} aria-label="Decrease 1">−</button>
                        <span className="val">±1</span>
                        <button onClick={() => onAdjust(p, 1)} aria-label="Increase 1">+</button>
                      </div>
                      <div className="stock-stepper" style={{ marginLeft: 8 }}>
                        <button onClick={() => onAdjust(p, -10)} aria-label="Decrease 10">−</button>
                        <span className="val">±10</span>
                        <button onClick={() => onAdjust(p, 10)} aria-label="Increase 10">+</button>
                      </div>
                    </td>
                  </tr>
                );
              })}
              {visible.length === 0 && (
                <tr><td colSpan="7" style={{ padding: 40, textAlign: 'center', color: 'var(--ink-soft)' }}>
                  Nothing matches your filter.
                </td></tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
