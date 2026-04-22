import Link from 'next/link';
import HeroCarousel from '@/components/HeroCarousel';
import ProductGrid from '@/components/ProductGrid';
import NewsletterSection from '@/components/NewsletterSection';
import { getFeaturedProducts, getTopPicks, CATEGORIES, CATEGORY_EMOJI, formatPrice } from '@/lib/products';

export default function HomePage() {
  const featured = getFeaturedProducts(8);
  const picks = getTopPicks(5);

  return (
    <>
      <HeroCarousel />

      {/* TOP PICKS */}
      <section className="container" style={{ paddingBottom: 16 }}>
        <div className="picks">
          <div className="picks-grid">
            <h2 className="picks-title">TOP-5<br />PICKS</h2>
            <div className="picks-list">
              {picks.map((p, i) => (
                <Link key={p.id} href={`/product/${p.id}/`} className="pick-row">
                  <div className="pick-thumb" style={{
                    background: ['var(--honey)', 'var(--sky)', 'var(--terracotta-light)', 'var(--cream-deep)', 'var(--forest-light)'][i % 5],
                  }}>
                    <img src={p.image} alt="" />
                  </div>
                  <div className="pick-name">{p.name}</div>
                  <div className="pick-desc">{p.desc}</div>
                  <div className="pick-price">
                    {formatPrice(p.price)}
                    <small>each</small>
                  </div>
                  <span className="pick-add" aria-hidden="true">+</span>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CATEGORIES */}
      <section className="section container">
        <div className="section-header">
          <div>
            <span className="section-eyebrow">Browse by craft</span>
            <h2 className="section-title">Find your favourite<br />corner of the bakery</h2>
          </div>
          <Link href="/shop/" className="btn btn-primary">Shop all</Link>
        </div>
        <div className="cat-strip">
          {CATEGORIES.map((c) => (
            <Link key={c} href={`/shop/?category=${encodeURIComponent(c)}`} className="cat-tile">
              <span className="cat-tile-emoji" aria-hidden="true">{CATEGORY_EMOJI[c]}</span>
              <span className="cat-tile-name">{c}</span>
            </Link>
          ))}
        </div>
      </section>

      {/* FEATURED PRODUCTS */}
      <section className="section container">
        <div className="section-header">
          <div>
            <span className="section-eyebrow">From our case</span>
            <h2 className="section-title">This week's freshest bakes</h2>
            <p className="section-desc">Hand-picked by our head baker — small batches, big flavour.</p>
          </div>
          <Link href="/shop/" className="btn btn-outline">See all bakes →</Link>
        </div>
        <ProductGrid products={featured} />
      </section>

      {/* STORY */}
      <section className="section container">
        <div className="story">
          <div className="story-img">
            <img
              src="https://images.unsplash.com/photo-1568376794508-ae52c6ab3929?auto=format&fit=crop&w=900&q=80"
              alt="Baker shaping dough by hand"
            />
            <span className="story-badge">Since 1985</span>
          </div>
          <div>
            <span className="section-eyebrow">Our story</span>
            <h2>Four decades of butter, flour and<br /> patient hands.</h2>
            <p style={{ color: 'var(--ink-soft)', margin: '16px 0 12px', fontSize: '1.02rem' }}>
              Honeycrumb began in a tiny brick oven in Jhamsikhel. Three generations
              later, we're still mixing every dough by hand, fermenting overnight,
              and pulling each loaf from a stone deck before sunrise.
            </p>
            <p style={{ color: 'var(--ink-soft)', marginBottom: '24px', fontSize: '1.02rem' }}>
              No shortcuts. No improvers. Just real ingredients, slow time, and a
              Valley we love feeding.
            </p>
            <Link href="/about/" className="btn btn-primary">Read our story</Link>
          </div>
        </div>
      </section>

      {/* FEATURE STRIP */}
      <section className="container">
        <div className="feature-strip">
          <div className="feature">
            <div className="feature-icon">🌾</div>
            <h4>Stone-milled flour</h4>
            <p>Freshly milled wheat from local farms within 80 miles.</p>
          </div>
          <div className="feature">
            <div className="feature-icon">🕰️</div>
            <h4>24h slow ferment</h4>
            <p>Patience and natural starters, never commercial yeast.</p>
          </div>
          <div className="feature">
            <div className="feature-icon">🚲</div>
            <h4>Same-day delivery</h4>
            <p>Free delivery across the Valley on orders over Rs. 1,500.</p>
          </div>
          <div className="feature">
            <div className="feature-icon">💛</div>
            <h4>Family run</h4>
            <p>Three generations in the same building since 1985.</p>
          </div>
        </div>
      </section>

      <NewsletterSection />
    </>
  );
}
