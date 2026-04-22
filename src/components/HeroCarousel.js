'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';

const SLIDES = [
  {
    title: 'SWEEEEET!',
    subtitle: 'Freshly crafted treats from our Lalitpur kitchen',
    price: { from: 'FROM', value: 'Rs. 110' },
    rating: '4.8',
    since: 'since 1985',
    image: 'https://images.unsplash.com/photo-1551024506-0bccd828d307?auto=format&fit=crop&w=900&q=80',
    bg: 'var(--honey)',
    thumbs: [
      'https://images.unsplash.com/photo-1499636136210-6f4ee915583e?auto=format&fit=crop&w=200&q=80',
      'https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=200&q=80',
      'https://images.unsplash.com/photo-1555507036-ab1f4038808a?auto=format&fit=crop&w=200&q=80',
    ],
  },
  {
    title: 'WARM BAKES',
    subtitle: 'Stone-oven breads pulled fresh every morning',
    price: { from: 'FROM', value: 'Rs. 220' },
    rating: '4.9',
    since: 'every dawn',
    image: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=900&q=80',
    bg: 'var(--honey)',
    thumbs: [
      'https://images.unsplash.com/photo-1568471173242-461f0a730452?auto=format&fit=crop&w=200&q=80',
      'https://images.unsplash.com/photo-1586444248890-a2f94229b58a?auto=format&fit=crop&w=200&q=80',
      'https://images.unsplash.com/photo-1608198093002-ad4e005484ec?auto=format&fit=crop&w=200&q=80',
    ],
  },
];

export default function HeroCarousel() {
  const [i, setI] = useState(0);

  useEffect(() => {
    const t = setInterval(() => setI((p) => (p + 1) % SLIDES.length), 6500);
    return () => clearInterval(t);
  }, []);

  const slide = SLIDES[i];

  return (
    <section className="hero">
      <div className="container hero-grid">
        <div className="bento-card bento-main" style={{ background: slide.bg }}>
          <span className="sparkle sparkle-1" aria-hidden="true">✦ ✦</span>
          <span className="sparkle sparkle-2" aria-hidden="true">✦</span>

          <div className="hero-copy">
            <h1 className="hero-title">{slide.title}</h1>
            <p className="hero-subtitle">{slide.subtitle}</p>
          </div>

          <div className="hero-product" aria-hidden="true">
            <img src={slide.image} alt="" />
          </div>

          <div className="price-badge hero-price" aria-label={`From ${slide.price.value}`}>
            <small>{slide.price.from}</small>
            <strong>{slide.price.value}</strong>
          </div>

          <div className="hero-footer">
            <div className="rating">
              <div>
                <div className="rating-stars">★★★★★</div>
              </div>
              <div>
                <div className="rating-num">{slide.rating}</div>
                <div className="rating-sub">{slide.since}</div>
              </div>
            </div>
            <div className="hero-thumbs">
              {slide.thumbs.map((t, k) => (
                <button
                  key={k}
                  className="hero-thumb"
                  aria-label={`Slide ${k + 1}`}
                  onClick={() => setI(k % SLIDES.length)}
                >
                  <img src={t} alt="" />
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="bento-side">
          <div className="bento-card bento-card-sm bento-sky">
            <div>
              <h3>SCHOOL</h3>
              <p className="card-sub">Learn to bake deliciously</p>
            </div>
            <span className="join-now" aria-hidden="true">join now ↘</span>
            <div className="card-img" aria-hidden="true">
              <img
                src="https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?auto=format&fit=crop&w=600&q=80"
                alt=""
              />
            </div>
            <Link href="/about/" className="btn btn-primary" style={{ alignSelf: 'flex-start', position: 'relative', zIndex: 2 }}>
              Explore
            </Link>
          </div>

          <div className="bento-card bento-card-sm bento-terracotta">
            <div>
              <h3>EVERYDAY</h3>
              <p className="card-sub">Freshly baked, delivered daily right to your door!</p>
            </div>
            <div className="card-img" aria-hidden="true">
              <img
                src="https://images.unsplash.com/photo-1488477181946-6428a0291777?auto=format&fit=crop&w=600&q=80"
                alt=""
              />
            </div>
            <span className="card-badge" aria-hidden="true">Rs. 150</span>
          </div>
        </div>
      </div>
    </section>
  );
}
