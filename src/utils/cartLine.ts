import type { CartItem } from "@/types";

export function getUnitPrice(item: CartItem): number {
  return item.unitPrice ?? item.subtotal ?? 0;
}

export function getLineKey(item: CartItem): string {
  const modifierIds = (item.modifiers ?? []).map((modifier) => modifier.id).sort().join("|");
  return `${item.menuItemId ?? item.id}::${item.size?.id ?? "base"}::${modifierIds}`;
}

export function getLineTotal(item: CartItem): number {
  return getUnitPrice(item) * Math.max(1, Math.floor(item.quantity ?? 1));
}

export function normalizeCartItem(item: CartItem): CartItem {
  const unitPrice = getUnitPrice(item);
  const quantity = Math.max(1, Math.floor(item.quantity ?? 1));

  return {
    ...item,
    menuItemId: item.menuItemId ?? item.id,
    unitPrice,
    subtotal: unitPrice,
    quantity,
    lineTotal: unitPrice * quantity,
  };
}