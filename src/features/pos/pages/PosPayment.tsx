import { useState } from "react";
import { useDemoState } from "@/app/DemoStateContext";
import { Link, useNavigate } from "react-router-dom";
import { CreditCard, Banknote, Smartphone, Wallet, Check, Plus, X } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { formatCurrency, toCents, fromCents } from "@/utils/helpers";

interface PaymentAllocation {
  method: string;
  amount: string;
}

export default function PosPayment() {
  const { cart, addOrder, clearCart } = useDemoState();
  const navigate = useNavigate();
  const [paymentMethod, setPaymentMethod] = useState<string>("card");
  const [amountReceived, setAmountReceived] = useState<string>("");
  const [processing, setProcessing] = useState(false);
  const [error, setError] = useState<string>("");
  const [splitPayments, setSplitPayments] = useState<PaymentAllocation[]>([]);
  const [splitMode, setSplitMode] = useState(false);

  const subtotalCents = cart.items.reduce((s, i) => s + toCents((i.subtotal ?? i.unitPrice ?? 0) * i.quantity), 0);
  const discountType = cart.discountType || "percent";
  const discountVal = parseFloat(cart.discount || "0");
  const discountCents = discountType === "percent"
    ? Math.round(subtotalCents * (discountVal / 100))
    : toCents(discountVal);
  const serviceChargeEnabled = cart.serviceChargeEnabled || false;
  const serviceChargeType = cart.serviceChargeType || "percent";
  const serviceChargeVal = parseFloat(cart.serviceChargeValue || "0");
  const serviceChargeCents = serviceChargeEnabled
    ? serviceChargeType === "percent"
      ? Math.round((subtotalCents - discountCents) * (serviceChargeVal / 100))
      : toCents(serviceChargeVal)
    : 0;
  const taxCents = Math.round((subtotalCents - discountCents) * 0.0625);
  const totalCents = subtotalCents - discountCents + taxCents + serviceChargeCents;

  const subtotal = fromCents(subtotalCents);
  const discountValue = fromCents(discountCents);
  const serviceCharge = fromCents(serviceChargeCents);
  const tax = fromCents(taxCents);
  const total = fromCents(totalCents);

  const paidSoFarCents = splitPayments.reduce((s, p) => s + toCents(parseFloat(p.amount) || 0), 0);
  const remainingCents = Math.max(0, totalCents - paidSoFarCents);
  const paidSoFar = fromCents(paidSoFarCents);
  const remaining = fromCents(remainingCents);

  const changeDue = paymentMethod === "cash" && !splitMode
    ? fromCents(Math.max(0, toCents(parseFloat(amountReceived || "0")) - totalCents))
    : 0;

  const handleAddSplitPayment = () => {
    const amount = parseFloat(amountReceived || "0");
    const amountCents = toCents(amount);
    if (amountCents <= 0) {
      setError("Enter a valid amount");
      return;
    }
    if (amountCents > remainingCents) {
      setError("Amount exceeds remaining balance");
      return;
    }
    setError("");
    setSplitPayments([...splitPayments, { method: paymentMethod, amount: amountReceived }]);
    setAmountReceived("");
  };

  const handleRemoveSplitPayment = (index: number) => {
    setSplitPayments(splitPayments.filter((_, i) => i !== index));
  };

  const handleProcessPayment = () => {
    if (cart.items.length === 0) {
      setError("Cart is empty");
      return;
    }

    let payments: { method: string; amount: number }[] = [];

    if (splitMode) {
      if (paidSoFarCents < totalCents) {
        setError("Total not fully covered");
        return;
      }
      payments = splitPayments.map((p) => ({ method: p.method, amount: parseFloat(p.amount) }));
    } else {
      if (paymentMethod === "cash") {
        const receivedCents = toCents(parseFloat(amountReceived || "0"));
        if (receivedCents < totalCents) {
          setError("Amount received is less than total");
          return;
        }
        payments = [{ method: "cash", amount: total }];
      } else {
        payments = [{ method: paymentMethod, amount: total }];
      }
    }

    setError("");
    setProcessing(true);

    setTimeout(() => {
      const orderNumber = String(1000 + Math.floor(Math.random() * 9000));
      const newOrder = {
        id: `ord_${Date.now()}`,
        orderNumber,
        type: (cart.orderType || "dine_in") as any,
        status: "received" as const,
        paymentStatus: "paid" as const,
        paymentMethod: (payments[0]?.method === "cash" ? "cash" : payments[0]?.method === "mobile" ? "mobile_wallet" : "card") as any,
        tableId: cart.tableId,
        tableNumber: cart.tableId ? cart.tableId.replace("tbl_", "") : null,
        customerId: null,
        customerName: "Walk-in Guest",
        customerPhone: null,
        staffId: "staff_003",
        staffName: "Marcus Johnson",
        items: cart.items.map((item, idx) => ({
          id: `orditem_${Date.now()}_${idx}`,
          menuItemId: item.id,
          name: item.name,
          quantity: item.quantity,
          unitPrice: item.subtotal,
          size: item.size?.name ?? null,
          modifiers: item.modifiers || [],
          specialInstructions: item.specialInstructions,
          subtotal: item.subtotal * item.quantity,
          kitchenStatus: "new" as const,
          station: null,
          printCount: 1,
        })),
        subtotal,
        tax,
        discount: discountValue,
        serviceCharge,
        serviceChargeType: (serviceChargeEnabled ? serviceChargeType : undefined) as "percent" | "fixed" | undefined,
        serviceChargeRate: serviceChargeEnabled ? serviceChargeVal : undefined,
        deliveryFee: 0,
        total,
        tip: 0,
        specialInstructions: null,
        orderSource: "pos" as const,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
        confirmedAt: new Date().toISOString(),
        readyAt: null,
        completedAt: null,
        estimatedReadyMinutes: 15,
        channel: (cart.orderType || "dine_in") as any,
        payments,
      };

      addOrder(newOrder);
      clearCart();
      setProcessing(false);
      navigate("/pos/receipt");
    }, 500);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-xl font-bold text-deep-green">Payment</h1>
        <Link to="/pos/cart" className="text-sm text-deep-green hover:underline">← Back to Cart</Link>
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        <div className="bg-white border border-gray-200 rounded-xl p-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-bold text-deep-green">Payment Method</h2>
            <button
              onClick={() => setSplitMode(!splitMode)}
              className={`text-sm px-3 py-1 rounded-lg border transition-colors ${
                splitMode ? "bg-deep-green text-white border-deep-green" : "bg-white border-gray-200 text-gray-700"
              }`}
            >
              {splitMode ? "Split Mode ON" : "Split Payment"}
            </button>
          </div>

          {!splitMode && (
            <div className="space-y-3">
              {[
                { id: "card", label: "Credit/Debit Card", icon: CreditCard, desc: "Tap or insert card" },
                { id: "cash", label: "Cash", icon: Banknote, desc: "Pay in person" },
                { id: "mobile", label: "Mobile Wallet", icon: Smartphone, desc: "Apple Pay, Google Pay" },
                { id: "other", label: "Other", icon: Wallet, desc: "Gift card, check" },
              ].map((method) => (
                <button
                  key={method.id}
                  onClick={() => setPaymentMethod(method.id)}
                  className={`flex items-center justify-between w-full px-4 py-4 rounded-lg border transition-colors ${
                    paymentMethod === method.id
                      ? "bg-blue-50 border-blue-200 text-blue-900"
                      : "bg-white border-gray-200 text-gray-700 hover:border-gray-300"
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <method.icon className="h-5 w-5" />
                    <div className="text-left">
                      <div className="font-medium text-gray-900">{method.label}</div>
                      <div className="text-xs text-gray-500">{method.desc}</div>
                    </div>
                  </div>
                  {paymentMethod === method.id && <span className="text-blue-500">✓</span>}
                </button>
              ))}
            </div>
          )}

          {splitMode && (
            <div className="space-y-3">
              <div className="flex gap-2">
                <select
                  value={paymentMethod}
                  onChange={(e) => setPaymentMethod(e.target.value)}
                  className="px-3 py-2 border border-gray-200 rounded-lg text-sm"
                >
                  <option value="card">Card</option>
                  <option value="cash">Cash</option>
                  <option value="mobile">Mobile Wallet</option>
                  <option value="other">Other</option>
                </select>
                <Input
                  type="number"
                  value={amountReceived}
                  onChange={(e) => setAmountReceived(e.target.value)}
                  placeholder="Amount"
                  className="flex-1"
                />
                <Button onClick={handleAddSplitPayment} className="bg-deep-green text-white">
                  <Plus className="h-4 w-4" />
                </Button>
              </div>
              {splitPayments.length > 0 && (
                <div className="space-y-2">
                  {splitPayments.map((p, idx) => (
                    <div key={idx} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                      <span className="text-sm font-medium capitalize">{p.method}</span>
                      <div className="flex items-center gap-2">
                        <span className="text-sm font-bold">{formatCurrency(parseFloat(p.amount))}</span>
                        <button onClick={() => handleRemoveSplitPayment(idx)} className="text-red-500 hover:text-red-700">
                          <X className="h-4 w-4" />
                        </button>
                      </div>
                    </div>
                  ))}
                  <div className="flex justify-between text-sm font-bold pt-2 border-t">
                    <span>Paid</span>
                    <span>{formatCurrency(paidSoFar)}</span>
                  </div>
                  <div className="flex justify-between text-sm font-bold">
                    <span>Remaining</span>
                    <span className={remaining > 0 ? "text-red-500" : "text-green-600"}>{formatCurrency(remaining)}</span>
                  </div>
                </div>
              )}
            </div>
          )}

          {!splitMode && paymentMethod === "cash" && (
            <div className="mt-6">
              <label className="block text-sm font-medium text-gray-700 mb-2">Amount Received</label>
              <Input
                type="number"
                value={amountReceived}
                onChange={(e) => setAmountReceived(e.target.value)}
                placeholder="0.00"
              />
              <div className="mt-3 flex items-center justify-between">
                <span className="text-gray-600">Total</span>
                <span className="font-bold">{formatCurrency(total)}</span>
              </div>
              <div className="mt-1 flex items-center justify-between">
                <span className="text-gray-600">Change Due</span>
                <span className="font-bold text-green-600">{formatCurrency(changeDue)}</span>
              </div>
            </div>
          )}

          {error && (
            <div className="mt-4 text-sm text-red-500 bg-red-50 p-3 rounded-lg">{error}</div>
          )}

          <div className="mt-6">
            <Button
              className="w-full bg-deep-green text-white"
              onClick={handleProcessPayment}
              disabled={processing || cart.items.length === 0}
            >
              {processing ? "Processing..." : "Process Payment"}
            </Button>
          </div>
        </div>

        <div className="bg-white border border-gray-200 rounded-xl p-6">
          <h2 className="font-bold text-deep-green mb-4">Order Summary</h2>
          <div className="space-y-3">
            {cart.items.map((item) => (
              <div key={item.id} className="flex items-center justify-between text-sm">
                <span className="text-gray-600">{item.name} × {item.quantity}</span>
                <span>{formatCurrency(item.subtotal * item.quantity)}</span>
              </div>
            ))}
          </div>
          <div className="border-t border-gray-200 mt-4 pt-4 space-y-2">
            <div className="flex justify-between text-sm">
              <span className="text-gray-600">Subtotal</span>
              <span>{formatCurrency(subtotal)}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-gray-600">Discount</span>
              <span className="text-red-500">-{formatCurrency(discountValue)}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-gray-600">Tax (6.25%)</span>
              <span>{formatCurrency(tax)}</span>
            </div>
            {serviceChargeEnabled && (
              <div className="flex justify-between text-sm">
                <span className="text-gray-600">Service Charge</span>
                <span>{formatCurrency(serviceCharge)}</span>
              </div>
            )}
            <div className="border-t border-gray-200 pt-2 flex justify-between text-lg font-bold text-deep-green">
              <span>Amount Due</span>
              <span>{formatCurrency(total)}</span>
            </div>
            {splitMode && splitPayments.length > 0 && (
              <>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Paid So Far</span>
                  <span>{formatCurrency(paidSoFar)}</span>
                </div>
                <div className="flex justify-between text-sm font-bold">
                  <span>Remaining</span>
                  <span className={remainingCents > 0 ? "text-red-500" : "text-green-600"}>{formatCurrency(remaining)}</span>
                </div>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
