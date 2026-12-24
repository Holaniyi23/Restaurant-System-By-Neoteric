import { useState } from "react";
import { useDemoState } from "@/app/DemoStateContext";
import { Link, useNavigate } from "react-router-dom";
import { Plus, Minus, Trash2, CreditCard, MapPin, Home, Clock, Utensils, Truck, ShoppingCart } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Input, Label } from "@/components/ui/Input";
import { formatCurrency, toCents, fromCents } from "@/utils/helpers";
import { TABLES } from "@/data/mockData";

export default function PosCart() {
  const { cart, restoreCart, updateCartQuantity, removeFromCart, clearCart, setCartOrderType, setCartTable, updateCartDiscount, updateCartServiceCharge, heldOrders, holdOrder, recallHeldOrder, removeHeldOrder } = useDemoState();
  const navigate = useNavigate();
  const [orderType, setOrderType] = useState<string>(cart.orderType || "dine_in");
  const [selectedTable, setSelectedTable] = useState<string | null>(cart.tableId);
  const [discount, setDiscount] = useState<string>("0");
  const [discountType, setDiscountType] = useState<"percent" | "fixed">("percent");
  const [showHeldOrders, setShowHeldOrders] = useState(false);
  const [specialInstructions, setSpecialInstructions] = useState<string>("");
  const [serviceChargeEnabled, setServiceChargeEnabled] = useState(false);
  const [serviceChargeType, setServiceChargeType] = useState<"percent" | "fixed">("percent");
  const [serviceChargeValue, setServiceChargeValue] = useState<string>("0");

  const handleOrderTypeChange = (type: string) => {
    setOrderType(type);
    setCartOrderType(type);
  };

  const handleTableSelect = (tableId: string | null) => {
    setSelectedTable(tableId);
    setCartTable(tableId);
  };

  const subtotalCents = cart.items.reduce((s, i) => s + toCents((i.subtotal ?? i.unitPrice ?? 0) * i.quantity), 0);
  const discountVal = parseFloat(discount || "0");
  const discountCents = discountType === "percent"
    ? Math.round(subtotalCents * (discountVal / 100))
    : toCents(discountVal);
  const serviceChargeVal = parseFloat(serviceChargeValue || "0");
  const serviceChargeCents = serviceChargeEnabled
    ? serviceChargeType === "percent"
      ? Math.round((subtotalCents - discountCents) * (serviceChargeVal / 100))
      : toCents(serviceChargeVal)
    : 0;
  const taxCents = Math.round((subtotalCents - discountCents) * 0.0625);
  const deliveryFeeCents = orderType === "delivery" ? toCents(3.99) : 0;
  const totalCents = subtotalCents - discountCents + taxCents + deliveryFeeCents + serviceChargeCents;

  const subtotal = fromCents(subtotalCents);
  const discountValue = fromCents(discountCents);
  const serviceCharge = fromCents(serviceChargeCents);
  const tax = fromCents(taxCents);
  const deliveryFee = fromCents(deliveryFeeCents);
  const total = fromCents(totalCents);

  const handleClearCart = () => {
    if (window.confirm("Clear the entire cart?")) {
      clearCart();
    }
  };

  const handleProceed = () => {
    if (cart.items.length === 0) return;
    navigate("/pos/payment");
  };

  const handleDiscountChange = (val: string) => {
    setDiscount(val);
    updateCartDiscount(val, discountType);
  };

  const handleDiscountTypeChange = (type: "percent" | "fixed") => {
    setDiscountType(type);
    updateCartDiscount(discount, type);
  };

  const handleServiceChargeToggle = (enabled: boolean) => {
    setServiceChargeEnabled(enabled);
    updateCartServiceCharge(enabled, serviceChargeType, serviceChargeValue);
  };

  const handleServiceChargeTypeChange = (type: "percent" | "fixed") => {
    setServiceChargeType(type);
    updateCartServiceCharge(serviceChargeEnabled, type, serviceChargeValue);
  };

  const handleServiceChargeValueChange = (val: string) => {
    setServiceChargeValue(val);
    updateCartServiceCharge(serviceChargeEnabled, serviceChargeType, val);
  };

  const handleHoldOrder = () => {
    if (cart.items.length === 0) return;
    const heldOrder = {
      id: `held_${Date.now()}`,
      items: cart.items.map((item: any) => ({ ...item })),
      orderType,
      tableId: selectedTable,
      discount,
      discountType,
      serviceChargeEnabled,
      serviceChargeType,
      serviceChargeValue,
      specialInstructions,
      createdAt: new Date().toISOString(),
    };
    holdOrder(heldOrder);
    clearCart();
    setDiscount("0");
    setDiscountType("percent");
    setServiceChargeEnabled(false);
    setServiceChargeType("percent");
    setServiceChargeValue("0");
    setSpecialInstructions("");
    setSelectedTable(null);
  };

  const handleRecallOrder = (heldOrder: any) => {
    // Restore exact cart snapshot
    restoreCart({
      items: heldOrder.items.map((item: any) => ({ ...item })),
      orderType: heldOrder.orderType,
      tableId: heldOrder.tableId,
      serviceChargeEnabled: heldOrder.serviceChargeEnabled || false,
      serviceChargeType: heldOrder.serviceChargeType || "percent",
      serviceChargeValue: heldOrder.serviceChargeValue || "0",
      discount: heldOrder.discount || "0",
      discountType: heldOrder.discountType || "percent",
    });
    setOrderType(heldOrder.orderType);
    setCartOrderType(heldOrder.orderType);
    if (heldOrder.tableId) {
      setSelectedTable(heldOrder.tableId);
      setCartTable(heldOrder.tableId);
    } else {
      setSelectedTable(null);
    }
    setDiscount(heldOrder.discount || "0");
    setDiscountType(heldOrder.discountType || "percent");
    setServiceChargeEnabled(heldOrder.serviceChargeEnabled || false);
    setServiceChargeType(heldOrder.serviceChargeType || "percent");
    setServiceChargeValue(heldOrder.serviceChargeValue || "0");
    setSpecialInstructions(heldOrder.specialInstructions || "");
    removeHeldOrder(heldOrder.id);
    setShowHeldOrders(false);
  };

  const availableTables = TABLES.filter((t) => t.status === "available");

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-xl font-bold text-deep-green">Order Cart</h1>
        <div className="flex gap-2">
          <button
            onClick={() => setShowHeldOrders(!showHeldOrders)}
            className="px-4 py-2 rounded-xl text-sm font-medium bg-white border border-gray-200 text-gray-700 hover:bg-gray-100 transition-colors"
          >
            Held Orders ({heldOrders.length})
          </button>
          {[
            { id: "dine_in", label: "Dine-in", icon: Utensils },
            { id: "takeaway", label: "Takeaway", icon: Home },
            { id: "delivery", label: "Delivery", icon: Truck },
          ].map((order) => (
            <button
              key={order.id}
              onClick={() => handleOrderTypeChange(order.id)}
              className={`px-4 py-2 rounded-xl text-sm font-medium transition-colors ${
                orderType === order.id ? "bg-deep-green text-white" : "bg-white border border-gray-200 text-gray-700 hover:bg-gray-100"
              }`}
            >
              {order.label}
            </button>
          ))}
        </div>
      </div>

      {showHeldOrders && heldOrders.length > 0 && (
        <div className="bg-white border border-gray-200 rounded-xl p-4">
          <h3 className="font-bold text-deep-green mb-3">Held Orders</h3>
          <div className="space-y-2">
            {heldOrders.map((ho: any) => (
              <div key={ho.id} className="flex items-center justify-between p-3 border border-gray-100 rounded-lg">
                <div>
                  <div className="text-sm font-medium text-gray-900">{ho.items.length} items · {ho.orderType}</div>
                  <div className="text-xs text-gray-500">{new Date(ho.createdAt).toLocaleString()}</div>
                </div>
                <div className="flex gap-2">
                  <button
                    onClick={() => handleRecallOrder(ho)}
                    className="px-3 py-1 text-sm bg-deep-green text-white rounded-lg hover:bg-deep-green"
                  >
                    Recall
                  </button>
                  <button
                    onClick={() => {
                      if (window.confirm("Cancel this held order?")) removeHeldOrder(ho.id);
                    }}
                    className="px-3 py-1 text-sm text-red-500 hover:text-red-700"
                  >
                    Cancel
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {orderType === "dine_in" && (
        <div className="bg-white border border-gray-200 rounded-xl p-4">
          <Label className="text-sm font-medium text-gray-700 mb-2 block">Select Table</Label>
          <div className="flex gap-2 flex-wrap">
            {TABLES.map((table) => (
              <button
                key={table.id}
                onClick={() => table.status === "available" && handleTableSelect(table.id)}
                disabled={table.status !== "available"}
                className={`px-3 py-2 rounded-lg text-sm font-medium border transition-colors ${
                  selectedTable === table.id
                    ? "bg-deep-green text-white border-deep-green"
                    : table.status === "available"
                    ? "bg-white border-gray-200 text-gray-700 hover:border-gray-300"
                    : "bg-gray-100 border-gray-200 text-gray-400 cursor-not-allowed"
                }`}
              >
                Table {table.number}
                <span className="text-xs ml-1">({table.status})</span>
              </button>
            ))}
          </div>
        </div>
      )}

      <div className="grid lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <div className="bg-white border border-gray-200 rounded-xl">
            <div className="p-4 border-b border-gray-200 flex items-center justify-between">
              <h2 className="font-bold text-deep-green">Items ({cart.items.length})</h2>
              {cart.items.length > 0 && (
                <button onClick={handleClearCart} className="text-sm text-red-500 hover:text-red-700 font-medium">
                  Clear Cart
                </button>
              )}
            </div>
            <div className="p-4 space-y-3">
              {cart.items.length === 0 ? (
                <div className="text-center text-gray-500 py-8">
                  <p className="text-gray-400 mb-2">Your cart is empty</p>
                  <Link to="/pos" className="text-deep-green text-sm hover:underline">Go back to menu</Link>
                </div>
              ) : (
                cart.items.map((item) => (
                  <div key={item.id} className="flex items-center gap-3 p-3 border border-gray-100 rounded-lg">
                    <div className="flex-1">
                      <div className="text-sm font-medium text-gray-900">{item.name}</div>
                      <div className="text-xs text-gray-500">{item.size ? `Size: ${item.size.name}` : ""} {item.modifiers?.length > 0 ? `· ${item.modifiers.map((m: any) => m.name).join(", ")}` : ""}</div>
                      <div className="text-xs text-gray-500">×{item.quantity} · {formatCurrency(item.subtotal)}</div>
                    </div>
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => updateCartQuantity(item.id, item.quantity - 1)}
                        className="w-8 h-8 rounded-lg border border-gray-200 flex items-center justify-center hover:bg-gray-100"
                      >
                        <Minus className="h-3 w-3" />
                      </button>
                      <span className="w-8 text-center font-medium">{item.quantity}</span>
                      <button
                        onClick={() => updateCartQuantity(item.id, item.quantity + 1)}
                        className="w-8 h-8 rounded-lg border border-gray-200 flex items-center justify-center hover:bg-gray-100"
                      >
                        <Plus className="h-3 w-3" />
                      </button>
                    </div>
                    <div className="text-sm font-bold text-deep-green w-20 text-right">{formatCurrency(item.subtotal * item.quantity)}</div>
                    <button onClick={() => removeFromCart(item.id)} className="p-1 text-gray-400 hover:text-red-500 ml-2">
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>

        <div className="lg:col-span-1">
          <div className="bg-white border border-gray-200 rounded-xl p-4 space-y-4">
            <h2 className="font-bold text-deep-green">Order Summary</h2>
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span className="text-gray-600">Subtotal</span>
                <span>{formatCurrency(subtotal)}</span>
              </div>
              <div className="flex gap-2 items-center">
                <select
                  value={discountType}
                  onChange={(e) => handleDiscountTypeChange(e.target.value as "percent" | "fixed")}
                  className="text-sm border border-gray-200 rounded px-2 py-1"
                >
                  <option value="percent">%</option>
                  <option value="fixed">$</option>
                </select>
                <Input
                  type="number"
                  value={discount}
                  onChange={(e) => handleDiscountChange(e.target.value)}
                  placeholder="Discount"
                  className="flex-1"
                />
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-gray-600">Discount</span>
                <span className="text-red-500">-{formatCurrency(discountValue)}</span>
              </div>
              <div className="flex items-center gap-2">
                <label className="flex items-center gap-1 text-sm text-gray-600">
                  <input
                    type="checkbox"
                    checked={serviceChargeEnabled}
                    onChange={(e) => handleServiceChargeToggle(e.target.checked)}
                    className="rounded"
                  />
                  Service Charge
                </label>
                {serviceChargeEnabled && (
                  <>
                    <select
                      value={serviceChargeType}
                      onChange={(e) => handleServiceChargeTypeChange(e.target.value as "percent" | "fixed")}
                      className="text-sm border border-gray-200 rounded px-2 py-1"
                    >
                      <option value="percent">%</option>
                      <option value="fixed">$</option>
                    </select>
                    <Input
                      type="number"
                      value={serviceChargeValue}
                      onChange={(e) => handleServiceChargeValueChange(e.target.value)}
                      placeholder="0"
                      className="flex-1"
                    />
                  </>
                )}
              </div>
              {serviceChargeEnabled && (
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Service Charge</span>
                  <span>{formatCurrency(serviceCharge)}</span>
                </div>
              )}
              <div className="flex justify-between text-sm">
                <span className="text-gray-600">Tax (6.25%)</span>
                <span>{formatCurrency(tax)}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-gray-600">Delivery Fee</span>
                <span>{formatCurrency(deliveryFee)}</span>
              </div>
            </div>
            <div className="border-t border-gray-200 pt-4">
              <div className="flex justify-between text-lg font-bold text-deep-green">
                <span>Total</span>
                <span>{formatCurrency(total)}</span>
              </div>
            </div>
            <div>
              <Label className="text-sm font-medium text-gray-700 mb-1 block">Special Instructions</Label>
              <Input
                value={specialInstructions}
                onChange={(e) => setSpecialInstructions(e.target.value)}
                placeholder="No onions, extra sauce..."
              />
            </div>
            <Button
              onClick={handleProceed}
              className="w-full bg-deep-green text-white"
              disabled={cart.items.length === 0}
            >
              <CreditCard className="h-4 w-4 mr-2" /> Proceed to Payment
            </Button>
            <Button
              variant="outline"
              onClick={handleHoldOrder}
              className="w-full"
              disabled={cart.items.length === 0}
            >
              Hold Order
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
