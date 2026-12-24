import { useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { ArrowLeft, ArrowRight, Minus, Plus, ShoppingBag, Trash2 } from "lucide-react";
import { useDemoState } from "@/app/DemoStateContext";
import { MenuItemImage } from "@/components/customer/MenuItemImage";
import { Button } from "@/components/ui/Button";
import { RESTAURANT } from "@/data/mockData";
import { calculateCartTotals } from "@/utils/cartPricing";
import { formatCents, formatCurrency } from "@/utils/helpers";

export default function CartPage() {
  const { cart, updateCartQuantity, removeFromCart, setCartOrderType, clearCart } = useDemoState();
  const navigate = useNavigate();
  const totals = calculateCartTotals(cart, RESTAURANT);

  useEffect(() => {
    if (!cart.orderType) setCartOrderType("delivery");
  }, [cart.orderType, setCartOrderType]);

  if (cart.items.length === 0) {
    return (
    <div className="bg-white">
        <section className="mx-auto flex min-h-[70vh] max-w-3xl flex-col items-center justify-center px-4 py-20 text-center sm:px-6 lg:px-8">
          <span className="grid h-20 w-20 place-items-center rounded-full bg-deep-green/10 text-terracotta">
            <ShoppingBag className="h-8 w-8" />
          </span>
          <p className="mt-8 text-[11px] font-semibold uppercase tracking-[0.24em] text-terracotta">Your cart</p>
          <h1 className="mt-4 font-serif text-4xl leading-tight text-[#1a1814] sm:text-5xl">Your cart is empty.</h1>
          <p className="mt-4 max-w-md text-base leading-7 text-[#4a4438]">
            When you are ready, browse the menu and add a few plates. Everything stays here as you shop.
          </p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <Link
              to="/menu"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-lime px-7 py-3.5 text-sm font-semibold text-deep-green transition-colors hover:bg-lime/90"
            >
              Browse the menu
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              to="/reservations"
              className="inline-flex items-center justify-center rounded-full border border-warm-cream/30 px-7 py-3.5 text-sm font-semibold text-[#1a1814] transition-colors hover:border-deep-green hover:text-lime"
            >
              Reserve a table
            </Link>
          </div>
        </section>
      </div>
    );
  }

  const isDelivery = cart.orderType !== "pickup";

  return (
    <div className="bg-white">
      <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8 lg:py-14">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <Link to="/menu" className="inline-flex items-center gap-2 text-sm font-medium text-[#4a4438] hover:text-lime">
              <ArrowLeft className="h-4 w-4" /> Back to menu
            </Link>
            <p className="mt-6 text-[11px] font-semibold uppercase tracking-[0.24em] text-terracotta">Your cart</p>
            <h1 className="mt-3 font-serif text-4xl leading-tight text-[#1a1814] sm:text-5xl">
              {totals.itemCount} {totals.itemCount === 1 ? "item" : "items"}
            </h1>
          </div>
          <button
            type="button"
            onClick={() => {
              if (window.confirm("Clear your entire cart?")) clearCart();
            }}
            className="self-start text-sm font-medium text-[#7c7163] underline-offset-4 hover:text-terracotta hover:underline sm:self-auto"
          >
            Clear cart
          </button>
        </div>

        <div className="mt-8 grid gap-8 lg:grid-cols-[1.5fr_0.9fr] lg:items-start">
          <div>
            <div className="divide-y divide-warm-cream/30 border-y border-warm-cream/30">
              {cart.items.map((item) => {
                const line = totals.lineItems.find((entry) => entry.lineKey === item.id);
                const lineTotalCents = line?.lineTotalCents ?? Math.round((item.unitPrice ?? 0) * item.quantity * 100);
                return (
                  <article key={item.id} className="grid gap-4 py-6 sm:grid-cols-[110px_1fr_auto] sm:gap-5">
                    <MenuItemImage itemId={item.menuItemId ?? item.id} alt={item.name} className="h-28 w-full sm:h-24" />

                    <div className="min-w-0">
                      <div className="flex items-start justify-between gap-4">
                        <div className="min-w-0">
                          <h2 className="font-serif text-2xl leading-tight text-[#1a1814]">{item.name}</h2>
                          <div className="mt-1 flex flex-wrap items-center gap-x-2 gap-y-1 text-sm text-[#4a4438]">
                            {item.size && <span>Size: {item.size.name}</span>}
                            {item.size && item.modifiers.length > 0 && <span aria-hidden="true">·</span>}
                            {item.modifiers.length > 0 && (
                              <span>Modifiers: {item.modifiers.map((modifier) => modifier.name).join(", ")}</span>
                            )}
                          </div>
                          {item.specialInstructions && (
                            <p className="mt-2 text-sm italic text-[#4a4438]">Note: {item.specialInstructions}</p>
                          )}
                          <p className="mt-2 text-sm text-[#4a4438]">
                            Unit price: {formatCurrency(item.unitPrice)}
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={() => removeFromCart(item.id)}
                          className="grid h-9 w-9 shrink-0 place-items-center text-[#7c7163] transition-colors hover:bg-deep-green/10 hover:text-terracotta"
                          aria-label={`Remove ${item.name} from cart`}
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>

                      <div className="mt-4 flex flex-wrap items-center justify-between gap-4">
                        <div className="flex items-center border border-deep-green/30 bg-warm-cream">
                          <button
                            type="button"
                            onClick={() => updateCartQuantity(item.id, item.quantity - 1)}
                            className="grid h-11 w-11 place-items-center text-[#1a1814] transition-colors hover:bg-deep-green/50"
                            aria-label={`Decrease quantity of ${item.name}`}
                          >
                            <Minus className="h-4 w-4" />
                          </button>
                          <span className="w-10 text-center font-medium text-[#1a1814]" aria-live="polite">
                            {item.quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() => updateCartQuantity(item.id, item.quantity + 1)}
                            className="grid h-11 w-11 place-items-center text-[#1a1814] transition-colors hover:bg-deep-green/50"
                            aria-label={`Increase quantity of ${item.name}`}
                          >
                            <Plus className="h-4 w-4" />
                          </button>
                        </div>
                        <div className="text-right">
                          <p className="font-serif text-xl text-[#1a1814]">{formatCents(lineTotalCents)}</p>
                          <p className="text-xs text-[#4a4438]">Line total</p>
                        </div>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>

            <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <p className="text-sm text-[#4a4438]">Need to change something? Adjust quantities or remove items.</p>
              <Link to="/menu" className="text-sm font-semibold text-[#1a1814] underline-offset-4 hover:underline hover:text-lime">
                Add more items
              </Link>
            </div>
          </div>

          <aside className="border border-warm-cream/30 bg-warm-cream/[0.04] lg:sticky lg:top-24">
            <div className="p-5 sm:p-6">
              <h2 className="font-serif text-2xl text-[#1a1814]">Order summary</h2>

              <div className="mt-5 grid gap-2">
                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => setCartOrderType("delivery")}
                    aria-pressed={isDelivery}
                    className={`px-4 py-3 text-left text-sm transition-colors rounded-md border ${
                      isDelivery
                        ? "bg-deep-green text-warm-cream border-deep-green"
                        : "border-deep-green/30 bg-warm-cream text-[#1a1814] hover:bg-deep-green/50"
                    }`}
                  >
                    <span className="block font-medium">Delivery</span>
                    <span className={`mt-0.5 block text-xs ${isDelivery ? "text-lime" : "text-[#7c7163]"}`}>
                      {formatCents(totals.deliveryFeeCents)} fee
                    </span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setCartOrderType("pickup")}
                    aria-pressed={!isDelivery}
                    className={`px-4 py-3 text-left text-sm transition-colors rounded-md border ${
                      !isDelivery
                        ? "bg-deep-green text-warm-cream border-deep-green"
                        : "border-deep-green/30 bg-warm-cream text-[#1a1814] hover:bg-deep-green/50"
                    }`}
                  >
                    <span className="block font-medium">Pickup</span>
                    <span className={`mt-0.5 block text-xs ${!isDelivery ? "text-lime" : "text-[#7c7163]"}`}>
                      No delivery fee
                    </span>
                  </button>
                </div>
              </div>

              <dl className="mt-5 space-y-3 text-sm">
                <div className="flex items-center justify-between gap-4">
                  <dt className="text-[#4a4438]">Subtotal</dt>
                  <dd className="font-medium text-[#1a1814]">{formatCents(totals.subtotalCents)}</dd>
                </div>
                {totals.discountCents > 0 && (
                  <div className="flex items-center justify-between gap-4">
                    <dt className="text-[#4a4438]">Discount</dt>
                    <dd className="font-medium text-lime">-{formatCents(totals.discountCents)}</dd>
                  </div>
                )}
                {totals.serviceChargeCents > 0 && (
                  <div className="flex items-center justify-between gap-4">
                    <dt className="text-[#4a4438]">Service charge</dt>
                    <dd className="font-medium text-[#1a1814]">{formatCents(totals.serviceChargeCents)}</dd>
                  </div>
                )}
                <div className="flex items-center justify-between gap-4">
                  <dt className="text-[#4a4438]">Tax ({Math.round(RESTAURANT.taxRate * 10000) / 100}%)</dt>
                  <dd className="font-medium text-[#1a1814]">{formatCents(totals.taxCents)}</dd>
                </div>
                <div className="flex items-center justify-between gap-4">
                  <dt className="text-[#4a4438]">Delivery fee</dt>
                  <dd className="font-medium text-[#1a1814]">{formatCents(totals.deliveryFeeCents)}</dd>
                </div>
                <div className="flex items-center justify-between gap-4 border-t border-deep-green/20 pt-3">
                  <dt className="font-semibold text-[#1a1814]">Total</dt>
                  <dd className="font-serif text-2xl text-[#1a1814]">{formatCents(totals.totalCents)}</dd>
                </div>
              </dl>

              <p className="mt-4 text-xs leading-5 text-[#4a4438]">
                {isDelivery
                  ? "Delivery includes a $3.99 fee. Prices are in USD."
                  : "Pickup has no delivery fee. Prices are in USD."}
              </p>

              <Button
                onClick={() => navigate("/checkout")}
                size="lg"
                className="mt-5 w-full bg-lime text-deep-green hover:bg-lime/90"
              >
                Proceed to Checkout
              </Button>
              <Link
                to="/menu"
                className="mt-3 block text-center text-sm font-semibold text-[#1a1814] underline-offset-4 hover:underline hover:text-lime"
              >
                Continue shopping
              </Link>
            </div>
          </aside>
        </div>
      </section>
    </div>
  );
}
