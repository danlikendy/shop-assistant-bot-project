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

function isCartItem(item: unknown): item is CartItem {
  if (!item || typeof item !== "object") return false;
  const row = item as Partial<CartItem>;
  return [row.productId, row.sku, row.slug, row.name, row.imageUrl, row.size]
    .every((value) => typeof value === "string")
    && typeof row.priceRub === "number" && Number.isFinite(row.priceRub)
    && row.priceRub >= 0 && typeof row.qty === "number"
    && Number.isSafeInteger(row.qty) && row.qty > 0;
}

export function getCart(): CartItem[] {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return [];
    const items: unknown = JSON.parse(raw);
    if (!Array.isArray(items)) return [];
    return items.filter(isCartItem);
  } catch {
    return [];
  }
}

function save(items: CartItem[]) {
  localStorage.setItem(KEY, JSON.stringify(items));
  window.dispatchEvent(new CustomEvent("cart:changed"));
}

export function addToCart(item: CartItem): void {
  if (!isCartItem(item)) return;
  const items = getCart();
  const found = items.find((i) => i.sku === item.sku && i.size === item.size);
  if (found) {
    if (!Number.isSafeInteger(found.qty + item.qty)) return;
    found.qty += item.qty;
  } else {
    items.push(item);
  }
  save(items);
}

export function updateQty(sku: string, size: string, qty: number): void {
  if (!Number.isSafeInteger(qty) || qty < 0) return;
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
