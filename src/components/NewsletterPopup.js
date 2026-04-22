'use client';

import { useEffect, useState } from 'react';
import { shouldShowPopup, markPopupShown } from '@/lib/adminStore';

export default function NewsletterPopup() {
  const [show, setShow] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (!shouldShowPopup()) return;
    const t = setTimeout(() => setShow(true), 4000);
    return () => clearTimeout(t);
  }, []);

  const close = () => {
    markPopupShown();
    setShow(false);
  };

  if (!show) return null;
  return (
    <div className="popup-overlay" onClick={close}>
      <div className="popup" onClick={(e) => e.stopPropagation()}>
        <button className="popup-close" onClick={close} aria-label="Close">✕</button>
        <div className="popup-emoji">🥐</div>
        <h3>Get 10% off your first order</h3>
        <p>Join the Honeycrumb crew for fresh-from-the-oven offers, recipes and early access to seasonal bakes.</p>
        {submitted ? (
          <div style={{ fontFamily: 'var(--font-display)', color: 'var(--forest)', padding: '12px 0' }}>
            ✓ Welcome aboard!
          </div>
        ) : (
          <form
            className="popup-form"
            onSubmit={(e) => {
              e.preventDefault();
              setSubmitted(true);
              setTimeout(close, 1200);
            }}
          >
            <input type="email" placeholder="your@email.com" required />
            <button type="submit">Claim</button>
          </form>
        )}
      </div>
    </div>
  );
}
