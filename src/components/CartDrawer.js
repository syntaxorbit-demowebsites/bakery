'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import {
  getCart,
  getCartSubtotal,
  adjustQty,
  removeFromCart,
  clearCart,
} from '@/lib/cartStore';
import {
  CONTACT,
  formatPrice,
  buildOrderMessage,
  whatsappUrl,
  viberUrl,
  instagramUrl,
  messengerUrl,
  telUrl,
} from '@/lib/contact';
import { showToast } from '@/components/admin/Toast';

export default function CartDrawer() {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [items, setItems] = useState([]);
  const [copied, setCopied] = useState(false);

  const goToShop = () => {
    setOpen(false);
    router.push('/shop/');
  };

  const refresh = () => setItems(getCart());

  useEffect(() => {
    refresh();
    const onOpen = () => { refresh(); setOpen(true); };
    const onUpdate = () => refresh();
    window.addEventListener('honeycrumb:cart-open', onOpen);
    window.addEventListener('honeycrumb:cart-updated', onUpdate);
    return () => {
      window.removeEventListener('honeycrumb:cart-open', onOpen);
      window.removeEventListener('honeycrumb:cart-updated', onUpdate);
    };
  }, []);

  useEffect(() => {
    if (open) document.body.style.overflow = 'hidden';
    else document.body.style.overflow = '';
    return () => { document.body.style.overflow = ''; };
  }, [open]);

  const subtotal = getCartSubtotal();
  const message = buildOrderMessage(items);

  const onCopy = async () => {
    try {
      await navigator.clipboard.writeText(message);
      setCopied(true);
      showToast('Order details copied to clipboard', 'info');
      setTimeout(() => setCopied(false), 2000);
    } catch {
      showToast('Could not copy — your browser may have blocked it', 'error');
    }
  };

  const onClearAll = () => {
    if (items.length && confirm('Remove all items from your basket?')) {
      clearCart();
      showToast('Basket cleared', 'info');
    }
  };

  return (
    <>
      <div
        className={`drawer-overlay${open ? ' show' : ''}`}
        onClick={() => setOpen(false)}
        aria-hidden={!open}
      />
      <aside
        className={`cart-drawer${open ? ' open' : ''}`}
        aria-hidden={!open}
        aria-label="Your basket"
      >
        <header className="cart-head">
          <div>
            <h3>Your basket</h3>
            <p>
              {items.length === 0
                ? 'No bakes yet'
                : `${items.reduce((s, i) => s + i.qty, 0)} items · ${items.length} ${items.length === 1 ? 'bake' : 'different bakes'}`}
            </p>
          </div>
          <button className="drawer-close" onClick={() => setOpen(false)} aria-label="Close">✕</button>
        </header>

        {items.length === 0 ? (
          <div className="cart-empty">
            <div className="cart-empty-emoji">🥖</div>
            <h4>The basket is empty</h4>
            <p>Add a bake from the shop — our bakers are warming up the oven.</p>
            <a href="/shop/" className="btn btn-primary" onClick={() => setOpen(false)}>
              Browse the case
            </a>
          </div>
        ) : (
          <>
            <div className="cart-items">
              {items.map((it) => (
                <div className="cart-item" key={it.id}>
                  <img src={it.image} alt="" className="cart-item-img" />
                  <div className="cart-item-body">
                    <div className="cart-item-name">{it.name}</div>
                    <div className="cart-item-price">{formatPrice(it.price)} each</div>
                    <div className="cart-item-controls">
                      <div className="stock-stepper">
                        <button onClick={() => adjustQty(it.id, -1)} aria-label="Decrease">−</button>
                        <span className="val">{it.qty}</span>
                        <button onClick={() => adjustQty(it.id, 1)} aria-label="Increase">+</button>
                      </div>
                      <button className="link-btn" onClick={() => removeFromCart(it.id)}>Remove</button>
                    </div>
                  </div>
                  <div className="cart-item-sub">{formatPrice(it.price * it.qty)}</div>
                </div>
              ))}
            </div>

            <div className="cart-totals">
              <div className="cart-totals-row">
                <span>Subtotal</span>
                <strong>{formatPrice(subtotal)}</strong>
              </div>
              <p className="cart-totals-note">
                Delivery & payment are confirmed over chat — no online payment at this demo bakery.
              </p>
              <div className="cart-totals-actions">
                <button type="button" className="btn btn-honey btn-compact" onClick={goToShop}>
                  + Add more bakes
                </button>
                <button className="link-btn" onClick={onClearAll}>Clear basket</button>
              </div>
            </div>
          </>
        )}

        <footer className="cart-foot">
          <div className="cart-foot-lead">
            <span className="section-eyebrow" style={{ color: 'var(--terracotta)' }}>Order directly with us</span>
            <h4>Send your basket to the bakery</h4>
            <p>
              Pick a channel below — your items and total are attached.
              We'll confirm availability and delivery within the hour.
            </p>
          </div>

          <div className="contact-btns">
            <a
              href={whatsappUrl(message)}
              target="_blank"
              rel="noopener noreferrer"
              className="contact-btn wa"
            >
              <span className="contact-ico" aria-hidden="true">💬</span>
              <span>
                <strong>WhatsApp</strong>
                <small>{CONTACT.phoneDisplay}</small>
              </span>
            </a>
            <a
              href={viberUrl(message)}
              className="contact-btn viber"
            >
              <span className="contact-ico" aria-hidden="true">V</span>
              <span>
                <strong>Viber</strong>
                <small>{CONTACT.phoneDisplay}</small>
              </span>
            </a>
            <a
              href={instagramUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="contact-btn ig"
              onClick={onCopy}
            >
              <span className="contact-ico" aria-hidden="true">◉</span>
              <span>
                <strong>Instagram DM</strong>
                <small>@{CONTACT.instagram} · copies your order</small>
              </span>
            </a>
            <a href={messengerUrl()} target="_blank" rel="noopener noreferrer" className="contact-btn msg">
              <span className="contact-ico" aria-hidden="true">f</span>
              <span>
                <strong>Messenger</strong>
                <small>m.me/{CONTACT.facebook}</small>
              </span>
            </a>
            <a href={telUrl()} className="contact-btn call">
              <span className="contact-ico" aria-hidden="true">📞</span>
              <span>
                <strong>Call the bakery</strong>
                <small>{CONTACT.phoneDisplay}</small>
              </span>
            </a>
          </div>

          <button className="copy-btn" onClick={onCopy}>
            {copied ? '✓ Copied to clipboard' : '📋 Copy order details'}
          </button>

          <p className="cart-disclaimer">
            Demo bakery — this is a live contact demo, not a real checkout.
            Links open the channel you pick with your order pre-filled.
          </p>
        </footer>
      </aside>
    </>
  );
}
