'use client';

import { useState } from 'react';
import { addToCart, openCart } from '@/lib/cartStore';
import { showToast } from '@/components/admin/Toast';

export default function AddToCart({ product }) {
  const [qty, setQty] = useState(1);
  const disabled = product.stock === 0;

  const onAdd = () => {
    if (disabled) return;
    addToCart(product, qty);
    showToast(`Added ${qty} × ${product.name} to your basket`, 'success');
  };

  const onBuy = () => {
    if (disabled) return;
    addToCart(product, qty);
    showToast(`Added ${qty} × ${product.name} — opening basket`, 'success');
    setTimeout(openCart, 180);
  };

  return (
    <>
      <div className="qty-row">
        <span className="qty-label">QTY</span>
        <div className="qty-ctrl">
          <button onClick={() => setQty((q) => Math.max(1, q - 1))} aria-label="Decrease">−</button>
          <span>{qty}</span>
          <button onClick={() => setQty((q) => Math.min(product.stock || 99, q + 1))} aria-label="Increase">+</button>
        </div>
      </div>
      <div className="action-row">
        <button className="btn btn-primary" onClick={onBuy} disabled={disabled}>
          {disabled ? 'Sold out' : 'Order via WhatsApp →'}
        </button>
        <button className="btn btn-outline" onClick={onAdd} disabled={disabled}>
          {disabled ? '—' : '+ Add to basket'}
        </button>
      </div>
    </>
  );
}
