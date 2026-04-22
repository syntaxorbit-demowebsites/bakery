'use client';

const CART_KEY = 'honeycrumb:cart';

const isBrowser = () => typeof window !== 'undefined';

function read() {
  if (!isBrowser()) return [];
  try {
    const raw = window.localStorage.getItem(CART_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

function write(cart) {
  if (!isBrowser()) return;
  window.localStorage.setItem(CART_KEY, JSON.stringify(cart));
  window.dispatchEvent(new Event('honeycrumb:cart-updated'));
}

export function getCart() {
  return read();
}

export function getCartCount() {
  return read().reduce((s, i) => s + i.qty, 0);
}

export function getCartSubtotal() {
  return read().reduce((s, i) => s + i.price * i.qty, 0);
}

export function addToCart(product, qty = 1) {
  const cart = read();
  const idx = cart.findIndex((i) => i.id === product.id);
  if (idx >= 0) {
    cart[idx].qty += qty;
  } else {
    cart.push({
      id: product.id,
      name: product.name,
      price: product.price,
      image: product.image,
      qty,
    });
  }
  write(cart);
}

export function setQty(id, qty) {
  const next = read()
    .map((i) => (i.id === id ? { ...i, qty: Math.max(0, Number(qty) || 0) } : i))
    .filter((i) => i.qty > 0);
  write(next);
}

export function adjustQty(id, delta) {
  const cart = read();
  const idx = cart.findIndex((i) => i.id === id);
  if (idx < 0) return;
  cart[idx] = { ...cart[idx], qty: Math.max(0, cart[idx].qty + delta) };
  write(cart.filter((i) => i.qty > 0));
}

export function removeFromCart(id) {
  write(read().filter((i) => i.id !== id));
}

export function clearCart() {
  write([]);
}

/* UI open/close events (so the header button can trigger the drawer). */
export function openCart() {
  if (!isBrowser()) return;
  window.dispatchEvent(new Event('honeycrumb:cart-open'));
}
