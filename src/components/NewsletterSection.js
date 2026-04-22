'use client';

import { useState } from 'react';

export default function NewsletterSection() {
  const [done, setDone] = useState(false);
  return (
    <section className="container">
      <div className="newsletter">
        <span className="section-eyebrow" style={{ color: 'var(--honey)' }}>Stay in the loop</span>
        <h2>Warm bakes, straight to your inbox</h2>
        <p>
          Recipes, weekend specials and first dibs on seasonal collections.
          No spam — just the good crumbs.
        </p>
        {done ? (
          <div style={{ fontFamily: 'var(--font-display)', fontSize: '1.1rem', color: 'var(--honey)' }}>
            ✓ You're on the list — check your inbox!
          </div>
        ) : (
          <form
            className="newsletter-form"
            onSubmit={(e) => {
              e.preventDefault();
              setDone(true);
            }}
          >
            <input type="email" placeholder="your@email.com" required />
            <button type="submit">Subscribe</button>
          </form>
        )}
      </div>
    </section>
  );
}
