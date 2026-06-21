/**
 * Minimal cart store. In-memory only (per frontend-design guidance for artifacts,
 * but this is a real Vite app, not an artifact — feel free to swap to localStorage
 * in production by adding a save/load pair around `items`).
 */
const listeners = new Set();
let items = []; // { id, name, price, qty, category }

function emit() {
  listeners.forEach((fn) => fn(items));
}

export function subscribe(fn) {
  listeners.add(fn);
  fn(items);
  return () => listeners.delete(fn);
}

export function addToCart(product) {
  const existing = items.find((i) => i.id === product.id);
  if (existing) {
    existing.qty += 1;
  } else {
    items.push({ ...product, qty: 1 });
  }
  emit();
}

export function removeFromCart(id) {
  items = items.filter((i) => i.id !== id);
  emit();
}

export function setQty(id, qty) {
  const item = items.find((i) => i.id === id);
  if (!item) return;
  item.qty = Math.max(1, qty);
  emit();
}

export function getCount() {
  return items.reduce((sum, i) => sum + i.qty, 0);
}

export function getTotal() {
  return items.reduce((sum, i) => sum + i.qty * i.price, 0);
}

export function getItems() {
  return items;
}