export interface CartItem {
  productId: string;
  sku: string;
  slug: string;
  name: string;
  imageUrl: string;
  priceRub: number;
  size: string;
  qty: number;
}

const KEY = "ssk-cart-v2";

export function getCart(): CartItem[] {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return [];
    return JSON.parse(raw) as CartItem[];
  } catch {
    return [];
  }
}

function save(items: CartItem[]) {
  localStorage.setItem(KEY, JSON.stringify(items));
  window.dispatchEvent(new CustomEvent("cart:changed"));
}

export function addToCart(item: CartItem): void {
  const items = getCart();
  const found = items.find((i) => i.sku === item.sku && i.size === item.size);
  if (found) {
    found.qty += item.qty;
  } else {
    items.push(item);
  }
  save(items);
}

export function updateQty(sku: string, size: string, qty: number): void {
  const items = getCart()
    .map((i) => (i.sku === sku && i.size === size ? { ...i, qty } : i))
    .filter((i) => i.qty > 0);
  save(items);
}

export function removeFromCart(sku: string, size: string): void {
  const items = getCart().filter((i) => !(i.sku === sku && i.size === size));
  save(items);
}

export function clearCart(): void {
  save([]);
}

export function cartTotal(): number {
  return getCart().reduce((s, i) => s + i.priceRub * i.qty, 0);
}

export function cartCount(): number {
  return getCart().reduce((s, i) => s + i.qty, 0);
}
