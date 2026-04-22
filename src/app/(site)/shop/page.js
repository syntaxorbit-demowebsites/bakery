import { Suspense } from 'react';
import ShopClient from '@/components/ShopClient';
import { getAllProducts } from '@/lib/products';

export const metadata = {
  title: 'Shop — Honeycrumb Bakery',
  description: 'Breads, cakes, pastries, cookies, donuts and seasonal bakes — fresh from our oven.',
};

export default function ShopPage() {
  const products = getAllProducts();
  return (
    <section className="container">
      <div className="shop-hero">
        <span className="section-eyebrow" style={{ color: 'var(--forest)' }}>The full case</span>
        <h1>Shop the bakery</h1>
        <p>Every bake on the shelf today — filter by category, search by flavour, and add what's calling your name.</p>
      </div>

      <Suspense fallback={<div className="empty">Loading the case…</div>}>
        <ShopClient products={products} />
      </Suspense>
    </section>
  );
}
