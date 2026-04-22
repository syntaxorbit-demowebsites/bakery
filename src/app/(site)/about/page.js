import Link from 'next/link';
import NewsletterSection from '@/components/NewsletterSection';
import { CONTACT } from '@/lib/contact';

export const metadata = {
  title: 'About — Honeycrumb Bakery',
  description: 'Three generations of butter, flour and patient hands. Meet the family behind Honeycrumb.',
};

export default function AboutPage() {
  return (
    <>
      <section className="container">
        <div className="about-hero">
          <div>
            <span className="section-eyebrow" style={{ color: 'var(--honey-light)' }}>Est. 1985</span>
            <h1>Baked the slow way,<br /> the only way we know.</h1>
            <p>
              From a brick oven in Jhamsikhel to breakfast tables across the
              Kathmandu Valley — Honeycrumb is a small family bakery devoted to
              honest ingredients, long fermentations and the simple joy of warm bread.
            </p>
            <div style={{ marginTop: 24, display: 'flex', gap: 12, flexWrap: 'wrap' }}>
              <Link href="/shop/" className="btn btn-honey">Shop the bakery</Link>
              <a href="#story" className="btn btn-outline" style={{ borderColor: 'var(--cream)', color: 'var(--cream)' }}>Our story ↓</a>
            </div>
          </div>
          <div className="about-hero-img">
            <img
              src="https://images.unsplash.com/photo-1568376794508-ae52c6ab3929?auto=format&fit=crop&w=900&q=80"
              alt="Baker shaping a loaf"
            />
          </div>
        </div>
      </section>

      <section id="story" className="container section">
        <div className="section-header">
          <div>
            <span className="section-eyebrow">What we believe</span>
            <h2 className="section-title">Three things we'll never<br /> compromise on.</h2>
          </div>
        </div>
        <div className="values">
          <div className="value-card">
            <span className="emoji">🌾</span>
            <h3>Real ingredients</h3>
            <p>Stone-milled local flour, cultured butter, free-range eggs. If it doesn't grow on a farm or come from a friend, it doesn't go in the dough.</p>
          </div>
          <div className="value-card">
            <span className="emoji">⏰</span>
            <h3>Slow time</h3>
            <p>Every loaf is fermented at least 18 hours. Flavour is built by patience, not shortcuts or improvers.</p>
          </div>
          <div className="value-card">
            <span className="emoji">🤲</span>
            <h3>Made by hand</h3>
            <p>Mixing, shaping, scoring, glazing — every step is human. We think you can taste the difference.</p>
          </div>
        </div>
      </section>

      <section className="container section">
        <div className="section-header">
          <div>
            <span className="section-eyebrow">Our journey</span>
            <h2 className="section-title">Forty years on Bakers Lane</h2>
          </div>
        </div>
        <div className="timeline">
          <div className="timeline-item">
            <div className="timeline-year">1985</div>
            <h4>The first loaf</h4>
            <p>Aama Sita lights the brick oven in Jhamsikhel and bakes her first batch of sourdough for the neighbourhood.</p>
          </div>
          <div className="timeline-item">
            <div className="timeline-year">2001</div>
            <h4>The pastry case</h4>
            <p>Her daughter Pramila returns from pastry training in Paris and adds croissants and danishes to the line.</p>
          </div>
          <div className="timeline-item">
            <div className="timeline-year">2014</div>
            <h4>Stone deck oven</h4>
            <p>We expand the back kitchen with a custom stone deck oven that still bakes every loaf today.</p>
          </div>
          <div className="timeline-item">
            <div className="timeline-year">2024</div>
            <h4>Valley-wide delivery</h4>
            <p>Grandson Aarav launches Kathmandu Valley delivery so warm bakes reach more breakfast tables.</p>
          </div>
        </div>
      </section>

      <section className="container section">
        <div className="story">
          <div>
            <span className="section-eyebrow">Visit us</span>
            <h2>Come for the bread,<br /> stay for the chat.</h2>
            <p style={{ color: 'var(--ink-soft)', margin: '16px 0 12px', fontSize: '1.02rem' }}>
              Our doors open at 7 AM sharp every weekday — that's when the first
              loaves come out of the oven. Stop by, pull up a stool by the window,
              and let us toast you a slice with cultured butter.
            </p>
            <p style={{ fontFamily: 'var(--font-display)', letterSpacing: 1, color: 'var(--forest)', fontSize: '1.1rem' }}>
              {CONTACT.address}, {CONTACT.city}
            </p>
            <p style={{ color: 'var(--ink-soft)', marginBottom: 8 }}>
              {CONTACT.hours}
            </p>
            <p style={{ color: 'var(--ink-soft)', marginBottom: 24 }}>
              Call us: <a href={`tel:+${CONTACT.phoneRaw}`} style={{ color: 'var(--forest)', fontWeight: 700 }}>{CONTACT.phoneDisplay}</a>
            </p>
            <Link href="/shop/" className="btn btn-primary">Browse the case</Link>
          </div>
          <div className="story-img">
            <img
              src="https://images.unsplash.com/photo-1517433367423-c7e5b0f35086?auto=format&fit=crop&w=900&q=80"
              alt="The bakery storefront"
            />
            <span className="story-badge">Open daily</span>
          </div>
        </div>
      </section>

      <NewsletterSection />
    </>
  );
}
