'use client';

import { useEffect, useState } from 'react';

let listener = null;

export function showToast(message, type = 'success') {
  if (typeof window === 'undefined') return;
  const detail = { message, type, id: Date.now() + Math.random() };
  window.dispatchEvent(new CustomEvent('honeycrumb:toast', { detail }));
}

export default function Toast() {
  const [toasts, setToasts] = useState([]);

  useEffect(() => {
    const handle = (e) => {
      const t = e.detail;
      setToasts((cur) => [...cur, t]);
      setTimeout(() => {
        setToasts((cur) => cur.filter((x) => x.id !== t.id));
      }, 2800);
    };
    window.addEventListener('honeycrumb:toast', handle);
    return () => window.removeEventListener('honeycrumb:toast', handle);
  }, []);

  if (!toasts.length) return null;
  return (
    <div style={{ position: 'fixed', top: 24, right: 24, display: 'flex', flexDirection: 'column', gap: 8, zIndex: 200 }}>
      {toasts.map((t) => (
        <div key={t.id} className={`toast ${t.type}`} style={{ position: 'relative', top: 0, right: 0 }}>
          <span aria-hidden="true">{t.type === 'success' ? '✓' : t.type === 'error' ? '✕' : 'i'}</span>
          {t.message}
        </div>
      ))}
    </div>
  );
}
