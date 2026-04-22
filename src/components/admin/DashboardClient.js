'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import AdminSidebar from '@/components/admin/AdminSidebar';
import { loadProducts, resetProducts } from '@/lib/adminStore';
import { CATEGORIES, LOW_STOCK_THRESHOLD, formatPrice } from '@/lib/products';
import { showToast } from '@/components/admin/Toast';

export default function DashboardClient() {
  const [items, setItems] = useState([]);

  useEffect(() => {
    setItems(loadProducts());
    const onChange = () => setItems(loadProducts());
    window.addEventListener('honeycrumb:products-updated', onChange);
    return () => window.removeEventListener('honeycrumb:products-updated', onChange);
  }, []);

  const total = items.length;
  const lowStock = items.filter((p) => p.stock > 0 && p.stock <= LOW_STOCK_THRESHOLD);
  const outOfStock = items.filter((p) => p.stock === 0);
  const inventoryValue = items.reduce((s, p) => s + p.price * p.stock, 0);

  const breakdown = CATEGORIES.map((c) => ({
    name: c,
    count: items.filter((p) => p.category === c).length,
  }));

  const onReset = () => {
    if (confirm('Reset all admin changes back to the seed data?')) {
      resetProducts();
      showToast('Reset to seed data', 'info');
    }
  };

  return (
    <div className="admin-shell">
      <AdminSidebar />
      <div className="admin-main">
        <div className="admin-header">
          <div>
            <h1>Dashboard</h1>
            <p className="admin-sub">Welcome back — here's the bakery at a glance.</p>
          </div>
          <button className="btn btn-outline" onClick={onReset}>↺ Reset demo data</button>
        </div>

        <div className="stat-grid">
          <div className="stat-card">
            <div className="stat-label">Total products</div>
            <div className="stat-value">{total}</div>
            <div className="stat-sub">across {CATEGORIES.length} categories</div>
          </div>
          <div className="stat-card">
            <div className="stat-label">Low stock</div>
            <div className="stat-value">{lowStock.length}</div>
            <div className="stat-sub">items below {LOW_STOCK_THRESHOLD} units</div>
          </div>
          <div className="stat-card">
            <div className="stat-label">Sold out</div>
            <div className="stat-value">{outOfStock.length}</div>
            <div className="stat-sub">need a bake</div>
          </div>
          <div className="stat-card">
            <div className="stat-label">Inventory value</div>
            <div className="stat-value">{formatPrice(inventoryValue)}</div>
            <div className="stat-sub">at retail price</div>
          </div>
        </div>

        <div className="admin-grid-2">
          <div className="admin-panel">
            <h3>Category breakdown</h3>
            <div className="admin-panel-list">
              {breakdown.map((b) => (
                <div className="admin-panel-row" key={b.name}>
                  <span>{b.name}</span>
                  <span className="pill">{b.count}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="admin-panel">
            <h3>Low-stock alerts</h3>
            {lowStock.length === 0 && outOfStock.length === 0 ? (
              <p style={{ color: 'var(--ink-soft)' }}>Everything looks well-stocked. Nice work!</p>
            ) : (
              <div className="admin-panel-list">
                {[...outOfStock, ...lowStock].slice(0, 8).map((p) => (
                  <Link key={p.id} href="/admin/inventory/" className="admin-panel-row warn" style={{ textDecoration: 'none' }}>
                    <span>{p.name}</span>
                    <span className="pill">{p.stock === 0 ? 'OUT' : `${p.stock} left`}</span>
                  </Link>
                ))}
              </div>
            )}
            <Link href="/admin/inventory/" className="btn btn-primary" style={{ marginTop: 16 }}>Open inventory</Link>
          </div>
        </div>
      </div>
    </div>
  );
}
