'use client';

import { useEffect, useRef, useState } from 'react';
import AdminSidebar from '@/components/admin/AdminSidebar';
import { loadProducts, saveProduct, deleteProduct, generateId } from '@/lib/adminStore';
import { CATEGORIES, formatPrice, LOW_STOCK_THRESHOLD } from '@/lib/products';
import { resizeImageFile } from '@/lib/image';
import { showToast } from '@/components/admin/Toast';

const empty = {
  id: '',
  name: '',
  category: 'Breads',
  price: '',
  description: '',
  image: '',
  stock: '',
  featured: false,
  tags: '',
};

function stockBadge(stock) {
  if (stock === 0) return <span className="stock-badge out">SOLD OUT</span>;
  if (stock <= LOW_STOCK_THRESHOLD) return <span className="stock-badge low">{stock} LEFT</span>;
  return <span className="stock-badge good">{stock} IN STOCK</span>;
}

export default function ProductsClient() {
  const [items, setItems] = useState([]);
  const [editing, setEditing] = useState(null);
  const [draft, setDraft] = useState(empty);
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState('All');
  const [uploading, setUploading] = useState(false);
  const fileRef = useRef(null);

  const onPickFile = async (file) => {
    if (!file) return;
    setUploading(true);
    try {
      const dataUrl = await resizeImageFile(file);
      setDraft((d) => ({ ...d, image: dataUrl }));
      showToast(`Uploaded ${file.name}`, 'success');
    } catch (err) {
      showToast(err?.message || 'Could not read image', 'error');
    } finally {
      setUploading(false);
      if (fileRef.current) fileRef.current.value = '';
    }
  };

  useEffect(() => {
    setItems(loadProducts());
    const onChange = () => setItems(loadProducts());
    window.addEventListener('honeycrumb:products-updated', onChange);
    return () => window.removeEventListener('honeycrumb:products-updated', onChange);
  }, []);

  const startNew = () => {
    setDraft({ ...empty });
    setEditing('new');
  };
  const startEdit = (p) => {
    setDraft({ ...p, tags: (p.tags || []).join(', ') });
    setEditing(p.id);
  };
  const close = () => { setEditing(null); setDraft(empty); };

  const onSubmit = (e) => {
    e.preventDefault();
    if (!draft.name?.trim()) return showToast('Name is required', 'error');
    if (draft.price === '' || isNaN(Number(draft.price))) return showToast('Price must be a number', 'error');

    const tagList = draft.tags
      ? draft.tags.split(',').map((t) => t.trim()).filter(Boolean)
      : [];

    const payload = {
      id: editing === 'new' ? generateId(draft.name) : draft.id,
      name: draft.name.trim(),
      category: draft.category,
      price: Number(draft.price),
      description: draft.description?.trim() || '',
      image: draft.image?.trim() || 'https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=800&q=80',
      images: [draft.image?.trim() || 'https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=800&q=80'],
      stock: Math.max(0, Number(draft.stock) || 0),
      featured: !!draft.featured,
      tags: tagList,
    };

    saveProduct(payload);
    showToast(editing === 'new' ? `Added “${payload.name}”` : `Saved “${payload.name}”`, 'success');
    close();
  };

  const onDelete = (p) => {
    if (!confirm(`Delete “${p.name}”?`)) return;
    deleteProduct(p.id);
    showToast(`Deleted “${p.name}”`, 'info');
  };

  const visible = items
    .filter((p) => filter === 'All' || p.category === filter)
    .filter((p) => !search.trim() || p.name.toLowerCase().includes(search.toLowerCase()));

  return (
    <div className="admin-shell">
      <AdminSidebar />
      <div className="admin-main">
        <div className="admin-header">
          <div>
            <h1>Products</h1>
            <p className="admin-sub">{items.length} products in your bakery — add, edit or remove anything.</p>
          </div>
          <button className="btn btn-primary" onClick={startNew}>+ New product</button>
        </div>

        <div className="shop-toolbar" style={{ marginBottom: 16 }}>
          <div className="search-box">
            <input
              placeholder="Search by name…"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
          <select className="sort-select" value={filter} onChange={(e) => setFilter(e.target.value)}>
            <option value="All">All categories</option>
            {CATEGORIES.map((c) => <option key={c} value={c}>{c}</option>)}
          </select>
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
                <th>Stock</th>
                <th>Featured</th>
                <th></th>
              </tr>
            </thead>
            <tbody>
              {visible.length === 0 && (
                <tr><td colSpan="7" style={{ padding: '40px', textAlign: 'center', color: 'var(--ink-soft)' }}>
                  No products match your filter.
                </td></tr>
              )}
              {visible.map((p) => (
                <tr key={p.id}>
                  <td><img className="table-thumb" src={p.image} alt="" /></td>
                  <td>
                    <strong>{p.name}</strong>
                    <div style={{ color: 'var(--ink-muted)', fontSize: '0.82rem' }}>{p.id}</div>
                  </td>
                  <td><span className="cat-pill">{p.category}</span></td>
                  <td>{formatPrice(p.price)}</td>
                  <td>{stockBadge(p.stock)}</td>
                  <td>{p.featured ? '★' : '—'}</td>
                  <td>
                    <div className="row-actions">
                      <button className="icon-btn" onClick={() => startEdit(p)} aria-label="Edit">✎</button>
                      <button className="icon-btn danger" onClick={() => onDelete(p)} aria-label="Delete">🗑</button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {editing && (
        <div className="modal-overlay" onClick={close}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <h2>{editing === 'new' ? 'New product' : 'Edit product'}</h2>
            <p className="modal-sub">Changes are saved to your browser only — no real database.</p>
            <form onSubmit={onSubmit}>
              <div className="form-grid">
                <div className="form-group full">
                  <label>Name</label>
                  <input value={draft.name} onChange={(e) => setDraft({ ...draft, name: e.target.value })} required />
                </div>
                <div className="form-group">
                  <label>Category</label>
                  <select value={draft.category} onChange={(e) => setDraft({ ...draft, category: e.target.value })}>
                    {CATEGORIES.map((c) => <option key={c} value={c}>{c}</option>)}
                  </select>
                </div>
                <div className="form-group">
                  <label>Price (Rs.)</label>
                  <input type="number" step="1" min="0" value={draft.price} onChange={(e) => setDraft({ ...draft, price: e.target.value })} required />
                </div>
                <div className="form-group">
                  <label>Stock</label>
                  <input type="number" min="0" value={draft.stock} onChange={(e) => setDraft({ ...draft, stock: e.target.value })} />
                </div>
                <div className="form-group">
                  <label>Featured</label>
                  <select value={draft.featured ? '1' : '0'} onChange={(e) => setDraft({ ...draft, featured: e.target.value === '1' })}>
                    <option value="0">No</option>
                    <option value="1">Yes — show on home</option>
                  </select>
                </div>
                <div className="form-group full">
                  <label>Product image</label>
                  <div className="image-picker">
                    <div className="image-picker-preview" aria-hidden="true">
                      {draft.image ? (
                        <img src={draft.image} alt="" />
                      ) : (
                        <span>No image</span>
                      )}
                    </div>
                    <div className="image-picker-controls">
                      <input
                        ref={fileRef}
                        type="file"
                        accept="image/*"
                        onChange={(e) => onPickFile(e.target.files?.[0])}
                        style={{ display: 'none' }}
                      />
                      <button
                        type="button"
                        className="btn btn-honey btn-compact"
                        onClick={() => fileRef.current?.click()}
                        disabled={uploading}
                      >
                        {uploading ? 'Uploading…' : '⇪ Upload image'}
                      </button>
                      {draft.image && (
                        <button
                          type="button"
                          className="link-btn"
                          onClick={() => setDraft({ ...draft, image: '' })}
                        >
                          Clear
                        </button>
                      )}
                      <div className="image-picker-or">— or paste a URL —</div>
                      <input
                        value={draft.image?.startsWith('data:') ? '' : draft.image}
                        onChange={(e) => setDraft({ ...draft, image: e.target.value })}
                        placeholder="https://…"
                      />
                      <p className="image-picker-hint">
                        Uploaded images are resized to 900px and saved in your browser only.
                      </p>
                    </div>
                  </div>
                </div>
                <div className="form-group full">
                  <label>Tags (comma separated)</label>
                  <input value={draft.tags} onChange={(e) => setDraft({ ...draft, tags: e.target.value })} placeholder="bestseller, handmade" />
                </div>
                <div className="form-group full">
                  <label>Description</label>
                  <textarea value={draft.description} onChange={(e) => setDraft({ ...draft, description: e.target.value })} />
                </div>
              </div>
              <div className="form-actions">
                <button type="button" className="btn btn-outline" onClick={close}>Cancel</button>
                <button type="submit" className="btn btn-primary">{editing === 'new' ? 'Add product' : 'Save changes'}</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
