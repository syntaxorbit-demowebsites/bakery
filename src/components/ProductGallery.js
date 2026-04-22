'use client';

import { useState } from 'react';
import { formatPrice } from '@/lib/products';

export default function ProductGallery({ images, name, price }) {
  const list = images?.length ? images : [];
  const [active, setActive] = useState(0);
  return (
    <div className="gallery">
      <div className="gallery-thumbs">
        {list.map((src, i) => (
          <button
            key={i}
            className={`gallery-thumb${i === active ? ' active' : ''}`}
            onClick={() => setActive(i)}
            aria-label={`View image ${i + 1}`}
          >
            <img src={src} alt="" />
          </button>
        ))}
      </div>
      <div className="gallery-main">
        <img src={list[active]} alt={name} />
        {price != null && (
          <div className="price-badge" style={{ position: 'absolute', bottom: '8%', right: '8%' }}>
            <small>FROM</small>
            <strong>{formatPrice(price).replace('.00', '')}</strong>
          </div>
        )}
      </div>
    </div>
  );
}
