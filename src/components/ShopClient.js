'use client';

import { useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import ProductGrid from '@/components/ProductGrid';
import { CATEGORIES } from '@/lib/products';

const SORTS = [
  { value: 'featured', label: 'Featured' },
  { value: 'price-asc', label: 'Price: low to high' },
  { value: 'price-desc', label: 'Price: high to low' },
  { value: 'name-asc', label: 'Name: A → Z' },
];

export default function ShopClient({ products }) {
  const searchParams = useSearchParams();
  const initialCat = searchParams?.get('category') || 'All';
  const [category, setCategory] = useState(initialCat);
  const [query, setQuery] = useState('');
  const [sort, setSort] = useState('featured');

  useEffect(() => {
    const p = searchParams?.get('category');
    if (p) setCategory(p);
  }, [searchParams]);

  const filtered = useMemo(() => {
    let list = [...products];
    if (category !== 'All') list = list.filter((p) => p.category === category);
    if (query.trim()) {
      const q = query.toLowerCase();
      list = list.filter(
        (p) => p.name.toLowerCase().includes(q) || p.description.toLowerCase().includes(q),
      );
    }
    switch (sort) {
      case 'price-asc': list.sort((a, b) => a.price - b.price); break;
      case 'price-desc': list.sort((a, b) => b.price - a.price); break;
      case 'name-asc': list.sort((a, b) => a.name.localeCompare(b.name)); break;
      default: list.sort((a, b) => Number(b.featured) - Number(a.featured));
    }
    return list;
  }, [products, category, query, sort]);

  return (
    <>
      <div className="shop-toolbar">
        <div className="search-box">
          <input
            placeholder="Search bakes, flavours, ingredients…"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </div>
        <select className="sort-select" value={sort} onChange={(e) => setSort(e.target.value)}>
          {SORTS.map((s) => <option key={s.value} value={s.value}>{s.label}</option>)}
        </select>
        <span style={{ fontFamily: 'var(--font-display)', letterSpacing: '0.5px' }}>
          {filtered.length} {filtered.length === 1 ? 'bake' : 'bakes'}
        </span>
      </div>

      <div className="chip-row">
        <button
          className={`chip${category === 'All' ? ' active' : ''}`}
          onClick={() => setCategory('All')}
        >
          All
        </button>
        {CATEGORIES.map((c) => (
          <button
            key={c}
            className={`chip${category === c ? ' active' : ''}`}
            onClick={() => setCategory(c)}
          >
            {c}
          </button>
        ))}
      </div>

      <ProductGrid products={filtered} />
    </>
  );
}
