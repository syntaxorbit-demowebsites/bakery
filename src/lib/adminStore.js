'use client';

import seed from '../../public/data/products.json';

const STORAGE_KEY = 'honeycrumb:products';
const AUTH_KEY = 'honeycrumb:admin';
const POPUP_KEY = 'honeycrumb:newsletter-shown';

const isBrowser = () => typeof window !== 'undefined';

function readStore() {
  if (!isBrowser()) return null;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

function writeStore(items) {
  if (!isBrowser()) return;
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
  window.dispatchEvent(new Event('honeycrumb:products-updated'));
}

export function loadProducts() {
  const stored = readStore();
  if (stored && Array.isArray(stored)) return stored;
  if (isBrowser()) {
    writeStore(seed);
  }
  return [...seed];
}

export function resetProducts() {
  writeStore(seed);
  return [...seed];
}

export function saveProduct(product) {
  const items = loadProducts();
  const idx = items.findIndex((p) => p.id === product.id);
  if (idx >= 0) {
    items[idx] = { ...items[idx], ...product };
  } else {
    items.unshift(product);
  }
  writeStore(items);
  return items;
}

export function deleteProduct(id) {
  const items = loadProducts().filter((p) => p.id !== id);
  writeStore(items);
  return items;
}

export function adjustStock(id, delta) {
  const items = loadProducts();
  const idx = items.findIndex((p) => p.id === id);
  if (idx >= 0) {
    items[idx] = { ...items[idx], stock: Math.max(0, items[idx].stock + delta) };
    writeStore(items);
  }
  return items;
}

export function setStock(id, value) {
  const items = loadProducts();
  const idx = items.findIndex((p) => p.id === id);
  if (idx >= 0) {
    items[idx] = { ...items[idx], stock: Math.max(0, Number(value) || 0) };
    writeStore(items);
  }
  return items;
}

export function generateId(name) {
  const slug = (name || 'product')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '')
    .slice(0, 40);
  return `${slug}-${Math.random().toString(36).slice(2, 6)}`;
}

/* ---------------- AUTH ---------------- */
export const ADMIN_PASSWORD = 'bakery123';

export function isAuthed() {
  if (!isBrowser()) return false;
  return window.localStorage.getItem(AUTH_KEY) === 'ok';
}
export function login(pw) {
  if (pw === ADMIN_PASSWORD) {
    window.localStorage.setItem(AUTH_KEY, 'ok');
    return true;
  }
  return false;
}
export function logout() {
  if (!isBrowser()) return;
  window.localStorage.removeItem(AUTH_KEY);
}

/* ---------------- NEWSLETTER POPUP ---------------- */
export function shouldShowPopup() {
  if (!isBrowser()) return false;
  return window.sessionStorage.getItem(POPUP_KEY) !== '1';
}
export function markPopupShown() {
  if (!isBrowser()) return;
  window.sessionStorage.setItem(POPUP_KEY, '1');
}
