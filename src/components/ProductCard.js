'use client';

import Link from 'next/link';
import { formatPrice, LOW_STOCK_THRESHOLD } from '@/lib/products';
import { addToCart, openCart } from '@/lib/cartStore';
import { showToast } from '@/components/admin/Toast';

export default function ProductCard({ product }) {
  const stockClass = product.stock === 0 ? 'out' : product.stock <= LOW_STOCK_THRESHOLD ? 'low' : '';
  const stockLabel = product.stock === 0
    ? 'Sold out today'
    : product.stock <= LOW_STOCK_THRESHOLD
      ? `Only ${product.stock} left`
      : 'Fresh stock';

  const onAdd = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (product.stock === 0) return;
    addToCart(product, 1);
    showToast(`Added “${product.name}” to your basket`, 'success');
  };

  const onAddAndOpen = (e) => {
    onAdd(e);
    setTimeout(openCart, 150);
  };

  return (
    <Link href={`/product/${product.id}/`} className="product-card">
      <div className="product-card-img">
        <img src={product.image} alt={product.name} loading="lazy" />
        {product.featured && <span className="product-card-badge">Bestseller</span>}
      </div>
      <span className="product-card-category">{product.category}</span>
      <div className="product-card-name">{product.name}</div>
      <span className={`stock-dot ${stockClass}`}>{stockLabel}</span>
      <div className="product-card-foot">
        <span className="product-card-price">{formatPrice(product.price)}</span>
        <button
          className="product-card-cta"
          onClick={onAdd}
          aria-label={`Add ${product.name} to basket`}
          disabled={product.stock === 0}
          title={product.stock === 0 ? 'Sold out' : 'Add to basket'}
        >
          +
        </button>
      </div>
    </Link>
  );
}
