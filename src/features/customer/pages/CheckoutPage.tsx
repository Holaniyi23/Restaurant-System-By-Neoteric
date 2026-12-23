import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, ArrowRight, CheckCircle2, CreditCard, LockKeyhole, MapPin, ShoppingBag, Wallet } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Input, Label } from "@/components/ui/Input";
import { useDemoState } from "@/app/DemoStateContext";
import { RESTAURANT } from "@/data/mockData";
import { calculateCartTotals } from "@/utils/cartPricing";
import { formatCents, formatCurrency } from "@/utils/helpers";
import type { Order } from "@/types";

type OrderType = "delivery" | "pickup";
type PaymentMethod = "card" | "cash" | "wallet";

interface FormData {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  address: string;
  instructions: string;
}

const EMPTY_FORM: FormData = {
  firstName: "",
  lastName: "",
  email: "",
  phone: "",
  address: "",
  instructions: "",
};

export default function CheckoutPage() {
  const { cart, addOrder, clearCart, orders, setCartOrderType } = useDemoState();
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [orderType, setOrderType] = useState<OrderType>(cart.orderType === "pickup" ? "pickup" : "delivery");
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>("card");
  const [formData, setFormData] = useState<FormData>(EMPTY_FORM);
  const [errors, setErrors] = useState<Partial<Record<keyof FormData, string>>>({});
  const [placedOrder, setPlacedOrder] = useState<Order | null>(null);
  const [submitError, setSubmitError] = useState("");

  const pricingCart = { ...cart, orderType };
  const totals = calculateCartTotals(pricingCart, RESTAURANT);
  const lineTotals = new Map(totals.lineItems.map((line) => [line.lineKey, line.lineTotalCents]));

  const updateField = (key: keyof FormData, value: string) => {
    setFormData((current) => ({ ...current, [key]: value }));
    setErrors((current) => ({ ...current, [key]: undefined }));
  };

  const handleOrderTypeChange = (next: OrderType) => {
    setOrderType(next);
    setCartOrderType(next);
  };

  const validateDetails = () => {
    const nextErrors: Partial<Record<keyof FormData, string>> = {};
    if (!formData.firstName.trim()) nextErrors.firstName = "Please enter your first name.";
    if (!formData.lastName.trim()) nextErrors.lastName = "Please enter your last name.";
    if (!formData.email.trim()) nextErrors.email = "Please enter your email.";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) nextErrors.email = "Please enter a valid email address.";
    if (!formData.phone.trim()) nextErrors.phone = "Please enter your phone number.";
    if (orderType === "delivery" && !formData.address.trim()) nextErrors.address = "Please enter a delivery address.";
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const createOrder = (): Order | null => {
    if (cart.items.length === 0) {
      setSubmitError("Your cart is empty. Add an item before placing an order.");
      return null;
    }

    const currentTotals = calculateCartTotals(pricingCart, RESTAURANT);
    const maxOrderNumber = orders.reduce((max, order) => Math.max(max, Number(order.orderNumber) || 0), 1000);
    const orderNumber = String(maxOrderNumber + 1);
    const now = new Date().toISOString();

    const order: Order = {
      id: `ord_web_${Date.now()}`,
      orderNumber,
      type: orderType === "delivery" ? "delivery" : "takeaway",
      status: "received",
      paymentStatus: "pending",
      paymentMethod: paymentMethod === "wallet" ? "mobile_wallet" : paymentMethod,
      tableId: null,
      tableNumber: null,
      customerId: null,
      customerName: `${formData.firstName.trim()} ${formData.lastName.trim()}`.trim(),
      customerPhone: formData.phone.trim(),
      staffId: null,
      staffName: null,
      items: cart.items.map((item, index) => ({
        id: `orditem_${Date.now()}_${index}`,
        menuItemId: item.menuItemId ?? item.id,
        name: item.name,
        quantity: item.quantity,
        unitPrice: item.unitPrice,
        size: item.size?.name ?? null,
        modifiers: item.modifiers,
        specialInstructions: item.specialInstructions,
        subtotal: item.unitPrice * item.quantity,
        kitchenStatus: "new",
        station: null,
        printCount: 1,
      })),
      subtotal: currentTotals.subtotalCents / 100,
      tax: currentTotals.taxCents / 100,
      discount: currentTotals.discountCents / 100,
      serviceCharge: currentTotals.serviceChargeCents / 100,
      deliveryFee: currentTotals.deliveryFeeCents / 100,
      total: currentTotals.totalCents / 100,
      tip: 0,
      specialInstructions: formData.instructions.trim() || null,
      orderSource: "website",
      createdAt: now,
      updatedAt: now,
      confirmedAt: null,
      readyAt: null,
      completedAt: null,
      estimatedReadyMinutes: 30,
      channel: orderType === "delivery" ? "delivery" : "takeaway",
    };

    return order;
  };

  const handleContinueToPayment = (event: React.FormEvent) => {
    event.preventDefault();
    if (!validateDetails()) return;
    setSubmitError("");
    setStep(2);
  };

  const handlePlaceOrder = () => {
    const order = createOrder();
    if (!order) return;
    addOrder(order);
    clearCart();
    setPlacedOrder(order);
    setStep(3);
  };

  if (step === 3 && placedOrder) {
    return (
      <div className="bg-[#f8f2e8]">
        <section className="mx-auto max-w-3xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
          <div className="text-center">
            <span className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-[#4e6b57] text-white">
              <CheckCircle2 className="h-8 w-8" />
            </span>
            <p className="mt-6 text-[11px] font-semibold uppercase tracking-[0.24em] text-[#8a5a36]">Order received</p>
            <h1 className="mt-3 font-serif text-4xl leading-tight text-[#1e2923] sm:text-5xl">Thank you. Your order is in.</h1>
            <p className="mx-auto mt-4 max-w-xl text-base leading-7 text-[#554d41]">
              This was a demo checkout. No payment was collected, and the order is stored in the demo
              state. The restaurant would normally confirm and prepare it next.
            </p>
          </div>

          <div className="mt-10 border border-[#d8c7ae] bg-[#fbf7ee] p-6 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#8a7a66]">Order number</p>
                <p className="mt-1 font-mono text-lg text-[#1e2923]">#{placedOrder.orderNumber}</p>
              </div>
              <span className="rounded-full border border-[#cdbb9f] px-4 py-2 text-xs font-semibold uppercase tracking-[0.14em] text-[#5d5549]">
                Demo status: {placedOrder.status}
              </span>
            </div>

            <div className="mt-6 grid gap-4 sm:grid-cols-3">
              <div className="border border-[#dfd2bf] bg-white p-4">
                <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#8a7a66]">Items</p>
                <p className="mt-2 text-sm font-medium text-[#1e2923]">{placedOrder.items.reduce((sum, item) => sum + item.quantity, 0)} items</p>
              </div>
              <div className="border border-[#dfd2bf] bg-white p-4">
                <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#8a7a66]">Order type</p>
                <p className="mt-2 text-sm font-medium text-[#1e2923]">
                  {placedOrder.type === "delivery" ? "Delivery" : "Pickup"}
                </p>
              </div>
              <div className="border border-[#dfd2bf] bg-white p-4">
                <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#8a7a66]">Total</p>
                <p className="mt-2 font-serif text-xl text-[#1e2923]">{formatCurrency(placedOrder.total)}</p>
              </div>
            </div>

            <div className="mt-6 border-t border-[#dfd2bf] pt-5">
              <h2 className="text-sm font-semibold text-[#1e2923]">Items</h2>
              <ul className="mt-3 space-y-3 text-sm">
                {placedOrder.items.map((item) => (
                  <li key={item.id} className="flex items-start justify-between gap-4">
                    <span className="text-[#3b342b]">
                      {item.name} <span className="text-[#7c7163]">× {item.quantity}</span>
                      {item.size && <span className="text-[#7c7163]"> · {item.size}</span>}
                      {item.modifiers.length > 0 && (
                        <span className="text-[#7c7163]"> · {item.modifiers.map((modifier) => modifier.name).join(", ")}</span>
                      )}
                    </span>
                    <span className="shrink-0 font-medium text-[#1e2923]">{formatCurrency(item.subtotal)}</span>
                  </li>
                ))}
              </ul>
              <dl className="mt-5 space-y-2 border-t border-[#dfd2bf] pt-4 text-sm">
                <div className="flex justify-between gap-4">
                  <dt className="text-[#5d5549]">Subtotal</dt>
                  <dd>{formatCurrency(placedOrder.subtotal)}</dd>
                </div>
                {placedOrder.discount > 0 && (
                  <div className="flex justify-between gap-4">
                    <dt className="text-[#5d5549]">Discount</dt>
                    <dd className="text-[#2f4635]">-{formatCurrency(placedOrder.discount)}</dd>
                  </div>
                )}
                <div className="flex justify-between gap-4">
                  <dt className="text-[#5d5549]">Tax</dt>
                  <dd>{formatCurrency(placedOrder.tax)}</dd>
                </div>
                {placedOrder.serviceCharge > 0 && (
                  <div className="flex justify-between gap-4">
                    <dt className="text-[#5d5549]">Service charge</dt>
                    <dd>{formatCurrency(placedOrder.serviceCharge)}</dd>
                  </div>
                )}
                <div className="flex justify-between gap-4">
                  <dt className="text-[#5d5549]">Delivery fee</dt>
                  <dd>{formatCurrency(placedOrder.deliveryFee)}</dd>
                </div>
                <div className="flex justify-between gap-4 border-t border-[#dfd2bf] pt-3 font-semibold text-[#1e2923]">
                  <dt>Total</dt>
                  <dd>{formatCurrency(placedOrder.total)}</dd>
                </div>
              </dl>
            </div>

            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <Link
                to={`/track-order/${placedOrder.id}`}
                className="inline-flex items-center justify-center gap-2 rounded-full bg-[#1e2923] px-7 py-3.5 text-sm font-semibold text-[#f7f1e6]"
              >
                Track your order
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                to="/menu"
                className="inline-flex items-center justify-center rounded-full border border-[#cdbb9f] px-7 py-3.5 text-sm font-semibold text-[#1e2923]"
              >
                Continue shopping
              </Link>
            </div>
          </div>
        </section>
      </div>
    );
  }

  if (cart.items.length === 0) {
    return (
      <div className="bg-[#f8f2e8]">
        <section className="mx-auto flex min-h-[70vh] max-w-2xl flex-col items-center justify-center px-4 py-20 text-center sm:px-6">
          <span className="grid h-20 w-20 place-items-center rounded-full bg-[#ece2d2] text-[#8a5a36]">
            <ShoppingBag className="h-8 w-8" />
          </span>
          <h1 className="mt-8 font-serif text-4xl text-[#1e2923]">Your cart is empty.</h1>
          <p className="mt-4 max-w-md text-base leading-7 text-[#554d41]">
            Add a few plates before you check out. Your cart is ready when you are.
          </p>
          <Link
            to="/menu"
            className="mt-8 inline-flex items-center gap-2 rounded-full bg-[#1e2923] px-7 py-3.5 text-sm font-semibold text-[#f7f1e6]"
          >
            Browse the menu
            <ArrowRight className="h-4 w-4" />
          </Link>
        </section>
      </div>
    );
  }

  return (
    <div className="bg-[#f8f2e8]">
      <section className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8 lg:py-14">
        <Link to="/cart" className="inline-flex items-center gap-2 text-sm font-medium text-[#5d5549] hover:text-[#1e2923]">
          <ArrowLeft className="h-4 w-4" /> Back to cart
        </Link>

        <div className="mt-8 grid gap-10 lg:grid-cols-[1.4fr_0.9fr] lg:items-start">
          <div>
            <div className="flex flex-wrap items-center gap-3 text-sm">
              {[1, 2, 3].map((stepNumber) => {
                const active = step === stepNumber;
                const complete = step > stepNumber;
                return (
                  <div key={stepNumber} className="flex items-center gap-2">
                    <span
                      className={`grid h-8 w-8 place-items-center rounded-full border text-xs font-semibold ${
                        active || complete
                          ? "border-[#1e2923] bg-[#1e2923] text-[#f7f1e6]"
                          : "border-[#cdbb9f] bg-[#fbf7ee] text-[#7c7163]"
                      }`}
                    >
                      {complete ? <CheckCircle2 className="h-4 w-4" /> : stepNumber}
                    </span>
                    <span className={active ? "font-semibold text-[#1e2923]" : "text-[#7c7163]"}>
                      {stepNumber === 1 ? "Details" : stepNumber === 2 ? "Payment" : "Confirmation"}
                    </span>
                  </div>
                );
              })}
            </div>

            {step === 1 ? (
              <form onSubmit={handleContinueToPayment} className="mt-8 space-y-8">
                <div className="border-b border-[#dfd2bf] pb-8">
                  <h2 className="font-serif text-3xl text-[#1e2923]">Your details</h2>
                  <p className="mt-2 text-sm text-[#5d5549]">
                    Tell us where to send the order and how to reach you.
                  </p>

                  <div className="mt-6 grid gap-3 sm:grid-cols-2">
                    <button
                      type="button"
                      onClick={() => handleOrderTypeChange("delivery")}
                      aria-pressed={orderType === "delivery"}
                      className={`flex items-center gap-3 border p-4 text-left transition-colors ${
                        orderType === "delivery" ? "border-[#1e2923] bg-[#fbf7ee]" : "border-[#cdbb9f] bg-white"
                      }`}
                    >
                      <MapPin className="h-5 w-5 text-[#8a5a36]" />
                      <span>
                        <span className="block font-medium text-[#1e2923]">Delivery</span>
                        <span className="block text-xs text-[#7c7163]">{formatCents(totals.deliveryFeeCents)} fee</span>
                      </span>
                    </button>
                    <button
                      type="button"
                      onClick={() => handleOrderTypeChange("pickup")}
                      aria-pressed={orderType === "pickup"}
                      className={`flex items-center gap-3 border p-4 text-left transition-colors ${
                        orderType === "pickup" ? "border-[#1e2923] bg-[#fbf7ee]" : "border-[#cdbb9f] bg-white"
                      }`}
                    >
                      <ShoppingBag className="h-5 w-5 text-[#8a5a36]" />
                      <span>
                        <span className="block font-medium text-[#1e2923]">Pickup</span>
                        <span className="block text-xs text-[#7c7163]">No delivery fee</span>
                      </span>
                    </button>
                  </div>
                </div>

                <fieldset className="border-b border-[#dfd2bf] pb-8">
                  <legend className="mb-4 font-serif text-2xl text-[#1e2923]">Contact information</legend>
                  <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                      <Label htmlFor="firstName">First name</Label>
                      <Input
                        id="firstName"
                        autoComplete="given-name"
                        value={formData.firstName}
                        onChange={(event) => updateField("firstName", event.target.value)}
                        className="mt-2"
                        aria-invalid={Boolean(errors.firstName)}
                      />
                      {errors.firstName && <p className="mt-1 text-xs text-[#8a2f2f]">{errors.firstName}</p>}
                    </div>
                    <div>
                      <Label htmlFor="lastName">Last name</Label>
                      <Input
                        id="lastName"
                        autoComplete="family-name"
                        value={formData.lastName}
                        onChange={(event) => updateField("lastName", event.target.value)}
                        className="mt-2"
                        aria-invalid={Boolean(errors.lastName)}
                      />
                      {errors.lastName && <p className="mt-1 text-xs text-[#8a2f2f]">{errors.lastName}</p>}
                    </div>
                    <div>
                      <Label htmlFor="email">Email</Label>
                      <Input
                        id="email"
                        type="email"
                        autoComplete="email"
                        value={formData.email}
                        onChange={(event) => updateField("email", event.target.value)}
                        className="mt-2"
                        aria-invalid={Boolean(errors.email)}
                      />
                      {errors.email && <p className="mt-1 text-xs text-[#8a2f2f]">{errors.email}</p>}
                    </div>
                    <div>
                      <Label htmlFor="phone">Phone</Label>
                      <Input
                        id="phone"
                        type="tel"
                        autoComplete="tel"
                        value={formData.phone}
                        onChange={(event) => updateField("phone", event.target.value)}
                        className="mt-2"
                        aria-invalid={Boolean(errors.phone)}
                      />
                      {errors.phone && <p className="mt-1 text-xs text-[#8a2f2f]">{errors.phone}</p>}
                    </div>
                    {orderType === "delivery" && (
                      <div className="sm:col-span-2">
                        <Label htmlFor="address">Delivery address</Label>
                        <Input
                          id="address"
                          autoComplete="street-address"
                          value={formData.address}
                          onChange={(event) => updateField("address", event.target.value)}
                          placeholder="123 Main Street, Apt 4B, Boston, MA"
                          className="mt-2"
                          aria-invalid={Boolean(errors.address)}
                        />
                        {errors.address && <p className="mt-1 text-xs text-[#8a2f2f]">{errors.address}</p>}
                      </div>
                    )}
                    <div className="sm:col-span-2">
                      <Label htmlFor="instructions">Special instructions (optional)</Label>
                      <Input
                        id="instructions"
                        value={formData.instructions}
                        onChange={(event) => updateField("instructions", event.target.value)}
                        placeholder="Leave at door, ring doorbell, dietary notes..."
                        className="mt-2"
                      />
                    </div>
                  </div>
                </fieldset>

                <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                  <Link to="/cart" className="text-sm font-medium text-[#1e2923] underline-offset-4 hover:underline">
                    Back to cart
                  </Link>
                  <Button type="submit" size="lg">
                    Continue to payment
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                </div>
              </form>
            ) : (
              <div className="mt-8 space-y-8">
                <div className="border-b border-[#dfd2bf] pb-8">
                  <h2 className="font-serif text-3xl text-[#1e2923]">Payment method</h2>
                  <p className="mt-2 text-sm text-[#5d5549]">
                    This demo does not process payments. Choose a method for the order record.
                  </p>

                  <div className="mt-5 grid gap-3 sm:grid-cols-3">
                    {[
                      { id: "card" as const, label: "Card", icon: CreditCard, note: "Card on file" },
                      { id: "cash" as const, label: "Cash", icon: MapPin, note: "At pickup or delivery" },
                      { id: "wallet" as const, label: "Wallet", icon: Wallet, note: "Mobile wallet" },
                    ].map((method) => {
                      const Icon = method.icon;
                      const selected = paymentMethod === method.id;
                      return (
                        <button
                          key={method.id}
                          type="button"
                          onClick={() => setPaymentMethod(method.id)}
                          aria-pressed={selected}
                          className={`flex items-start gap-3 border p-4 text-left transition-colors ${
                            selected ? "border-[#1e2923] bg-[#fbf7ee]" : "border-[#cdbb9f] bg-white hover:border-[#1e2923]"
                          }`}
                        >
                          <Icon className="mt-0.5 h-5 w-5 shrink-0 text-[#8a5a36]" />
                          <span>
                            <span className="block text-sm font-semibold text-[#1e2923]">{method.label}</span>
                            <span className="mt-1 block text-xs leading-5 text-[#7c7163]">{method.note}</span>
                          </span>
                        </button>
                      );
                    })}
                  </div>

                  <div className="mt-6 flex items-start gap-3 border border-[#e5d6c2] bg-[#f7f0e4] p-4 text-sm text-[#5d5549]">
                    <LockKeyhole className="mt-0.5 h-4 w-4 shrink-0 text-[#8a5a36]" />
                    <p>
                      <span className="font-medium text-[#1e2923]">Demo checkout:</span> no card details are
                      collected and no charge is made.
                    </p>
                  </div>
                </div>

                <div className="border-b border-[#dfd2bf] pb-8">
                  <h2 className="font-serif text-3xl text-[#1e2923]">Review order</h2>
                  <ul className="mt-5 divide-y divide-[#dfd2bf] border-y border-[#dfd2bf]">
                    {cart.items.map((item) => (
                      <li key={item.id} className="flex items-start justify-between gap-4 py-4 text-sm">
                        <span className="text-[#3b342b]">
                          {item.name} <span className="text-[#7c7163]">× {item.quantity}</span>
                          {item.size && <span className="text-[#7c7163]"> · {item.size.name}</span>}
                          {item.modifiers.length > 0 && (
                            <span className="text-[#7c7163]"> · {item.modifiers.map((modifier) => modifier.name).join(", ")}</span>
                          )}
                        </span>
                        <span className="shrink-0 font-medium text-[#1e2923]">
                          {formatCents(lineTotals.get(item.id) ?? 0)}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                  <Button variant="outline" onClick={() => setStep(1)}>
                    Back
                  </Button>
                  <Button size="lg" onClick={handlePlaceOrder}>
                    Place order · {formatCents(totals.totalCents)}
                  </Button>
                </div>
                {submitError && (
                  <p role="alert" className="text-sm text-[#8a2f2f]">
                    {submitError}
                  </p>
                )}
              </div>
            )}
          </div>

          <aside className="border border-[#d8c7ae] bg-[#fbf7ee] lg:sticky lg:top-24">
            <div className="p-5 sm:p-6">
              <h2 className="font-serif text-2xl text-[#1e2923]">Your order</h2>
              <dl className="mt-5 space-y-3 text-sm">
                <div className="flex items-center justify-between gap-4">
                  <dt className="text-[#5d5549]">Items ({totals.itemCount})</dt>
                  <dd className="font-medium text-[#1e2923]">{formatCents(totals.subtotalCents)}</dd>
                </div>
                {totals.discountCents > 0 && (
                  <div className="flex items-center justify-between gap-4">
                    <dt className="text-[#5d5549]">Discount</dt>
                    <dd className="font-medium text-[#2f4635]">-{formatCents(totals.discountCents)}</dd>
                  </div>
                )}
                {totals.serviceChargeCents > 0 && (
                  <div className="flex items-center justify-between gap-4">
                    <dt className="text-[#5d5549]">Service charge</dt>
                    <dd className="font-medium text-[#1e2923]">{formatCents(totals.serviceChargeCents)}</dd>
                  </div>
                )}
                <div className="flex items-center justify-between gap-4">
                  <dt className="text-[#5d5549]">Tax ({Math.round(RESTAURANT.taxRate * 10000) / 100}%)</dt>
                  <dd className="font-medium text-[#1e2923]">{formatCents(totals.taxCents)}</dd>
                </div>
                <div className="flex items-center justify-between gap-4">
                  <dt className="text-[#5d5549]">{orderType === "delivery" ? "Delivery fee" : "Delivery fee"}</dt>
                  <dd className="font-medium text-[#1e2923]">{formatCents(totals.deliveryFeeCents)}</dd>
                </div>
                <div className="flex items-center justify-between gap-4 border-t border-[#dfd2bf] pt-3">
                  <dt className="font-semibold text-[#1e2923]">Total</dt>
                  <dd className="font-serif text-2xl text-[#1e2923]">{formatCents(totals.totalCents)}</dd>
                </div>
              </dl>

              <div className="mt-5 flex items-center justify-between border-t border-[#dfd2bf] pt-4 text-sm">
                <span className="text-[#5d5549]">Order type</span>
                <span className="font-medium text-[#1e2923]">{orderType === "delivery" ? "Delivery" : "Pickup"}</span>
              </div>
              <div className="mt-2 flex items-center justify-between text-sm">
                <span className="text-[#5d5549]">Preferred time</span>
                <span className="font-medium text-[#1e2923]">ASAP</span>
              </div>

              <p className="mt-4 text-xs leading-5 text-[#7c7163]">
                Totals are calculated from your current cart in real time. Delivery includes a $3.99 fee;
                pickup has none.
              </p>
            </div>
          </aside>
        </div>
      </section>
    </div>
  );
}