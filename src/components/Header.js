'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { getCartCount, openCart } from '@/lib/cartStore';

const links = [
  { href: '/', label: 'Home' },
  { href: '/shop/', label: 'Shop' },
  { href: '/about/', label: 'About' },
];

export default function Header() {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  const [count, setCount] = useState(0);

  useEffect(() => {
    setCount(getCartCount());
    const handle = () => setCount(getCartCount());
    window.addEventListener('honeycrumb:cart-updated', handle);
    return () => window.removeEventListener('honeycrumb:cart-updated', handle);
  }, []);

  const onCart = (e) => {
    e.preventDefault();
    openCart();
    setOpen(false);
  };

  return (
    <header className="site-header">
      <div className="container site-header-inner">
        <Link href="/" className="brand" onClick={() => setOpen(false)}>
          <span className="brand-mark" aria-hidden="true">H</span>
          Honeycrumb
        </Link>

        <nav className={`nav${open ? ' open' : ''}`}>
          {links.map((l) => {
            const active = l.href === '/' ? path === '/' : path.startsWith(l.href);
            return (
              <Link
                key={l.href}
                href={l.href}
                className={active ? 'active' : ''}
                onClick={() => setOpen(false)}
              >
                {l.label}
              </Link>
            );
          })}
        </nav>

        <button type="button" className="cart-btn" onClick={onCart} aria-label={`Open basket — ${count} items`}>
          CART
          {count > 0 && <span className="cart-badge">{count}</span>}
        </button>

        <button
          className="nav-toggle"
          aria-label="Toggle menu"
          onClick={() => setOpen((o) => !o)}
        >
          ☰
        </button>
      </div>
    </header>
  );
}
