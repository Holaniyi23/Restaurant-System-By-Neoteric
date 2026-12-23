import type { CartItem, Restaurant } from "@/types";
import { toCents } from "@/utils/helpers";
import { getLineKey, getUnitPrice, normalizeCartItem } from "@/utils/cartLine";

export interface PricingCart {
  items: CartItem[];
  orderType: string | null;
  serviceChargeEnabled: boolean;
  serviceChargeType: string;
  serviceChargeValue: string;
  discount: string;
  discountType: string;
}

export interface CartLineTotal {
  item: CartItem;
  lineKey: string;
  unitPriceCents: number;
  lineTotalCents: number;
}

export interface CartTotals {
  subtotalCents: number;
  discountCents: number;
  serviceChargeCents: number;
  taxCents: number;
  deliveryFeeCents: number;
  totalCents: number;
  itemCount: number;
  lineItems: CartLineTotal[];
}

function parseAmount(value: string | undefined): number {
  const parsed = Number.parseFloat(value ?? "");
  return Number.isFinite(parsed) ? Math.max(0, parsed) : 0;
}

export function calculateCartTotals(cart: PricingCart, restaurant: Restaurant): CartTotals {
  const items = cart.items.map(normalizeCartItem);
  const lineItems = items.map((item) => {
    const unitPriceCents = toCents(getUnitPrice(item));
    return {
      item,
      lineKey: getLineKey(item),
      unitPriceCents,
      lineTotalCents: unitPriceCents * item.quantity,
    };
  });

  const subtotalCents = lineItems.reduce((sum, line) => sum + line.lineTotalCents, 0);

  const discountValue = parseAmount(cart.discount);
  const discountCents =
    cart.discountType === "fixed"
      ? Math.min(subtotalCents, toCents(discountValue))
      : Math.min(subtotalCents, Math.round((subtotalCents * discountValue) / 100));

  const discountableCents = subtotalCents - discountCents;

  const serviceChargeValue = parseAmount(cart.serviceChargeValue);
  const serviceChargeCents = cart.serviceChargeEnabled
    ? cart.serviceChargeType === "fixed"
      ? toCents(serviceChargeValue)
      : Math.round((discountableCents * serviceChargeValue) / 100)
    : 0;

  const serviceChargeCentsFinal = Math.max(0, serviceChargeCents);
  const taxCents = Math.round(discountableCents * restaurant.taxRate);
  const deliveryFeeCents = cart.orderType === "delivery" ? toCents(restaurant.deliveryFee) : 0;
  const totalCents = Math.max(0, discountableCents + serviceChargeCentsFinal + taxCents + deliveryFeeCents);
  const itemCount = items.reduce((sum, item) => sum + item.quantity, 0);

  return {
    subtotalCents,
    discountCents,
    serviceChargeCents: serviceChargeCentsFinal,
    taxCents,
    deliveryFeeCents,
    totalCents,
    itemCount,
    lineItems,
  };
}

export function getCartItemCount(items: CartItem[]): number {
  return items.reduce((sum, item) => sum + Math.max(1, Math.floor(item.quantity ?? 1)), 0);
}