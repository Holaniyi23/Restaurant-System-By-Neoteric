import { cn } from "@/utils/helpers";
import { Link, useNavigate } from "react-router-dom";
import { Trash2, Plus, Minus, Truck, CreditCard, MapPin, Clock } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { Input } from "@/components/ui/Input";
import { formatCurrency } from "@/utils/helpers";
import { RESTAURANT } from "@/data/mockData";
import { useDemoState } from "@/app/DemoStateContext";

export default function CartPage() {
  const { cart, updateCartQuantity, removeFromCart, setCartOrderType, clearCart } = useDemoState();
  const navigate = useNavigate();

  const taxRate = RESTAURANT.taxRate;
  const subtotal = cart.items.reduce((sum, item) => sum + item.subtotal, 0);
  const tax = subtotal * taxRate;
  const deliveryFee = RESTAURANT.deliveryFee;
  const discount = 0;
  const serviceCharge = 0;
  const total = subtotal + tax + deliveryFee + serviceCharge - discount;

  if (cart.items.length === 0) {
    return (
      <div className="min-h-screen bg-gray-50 text-shadow flex flex-col items-center justify-center py-20">
        <div className="text-gray-400 text-6xl mb-6">🛒</div>
        <h2 className="text-2xl font-bold text-navy-900 mb-2">Your cart is empty</h2>
        <p className="text-gray-600 mb-8">Looks like you haven't added anything yet.</p>
        <Link to="/menu" className="px-8 py-3 bg-navy-900 text-white rounded-xl font-medium hover:bg-navy-800">
          Browse Menu
        </Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 text-shadow">
      <nav className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-6 py-3">
          <Link to="/menu" className="flex items-center gap-2 text-sm text-gray-600 hover:text-navy-900">
            <span className="h-4 w-4">←</span> Back to Menu
          </Link>
        </div>
      </nav>

      <div className="max-w-7xl mx-auto px-6 py-12">
        <div className="grid lg:grid-cols-3 gap-8">
          <main className="lg:col-span-2">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold text-navy-900">Your Cart</h2>
              <span className="text-sm text-gray-500">{cart.items.length} item(s)</span>
            </div>

            <div className="space-y-4">
              {cart.items.map((item) => (
                <Card key={item.id} className="p-4">
                  <div className="flex gap-4">
                    <div className="h-20 w-20 rounded-lg bg-gray-100 flex items-center justify-center">
                      <span className="text-gray-400">🍽️</span>
                    </div>
                    <div className="flex-1">
                      <div className="flex justify-between items-start">
                        <h3 className="text-lg font-bold text-navy-900">{item.name}</h3>
                        <button
                          onClick={() => removeFromCart(item.id)}
                          className="p-1 text-gray-400 hover:text-red-500"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                      {item.size && (
                        <p className="text-sm text-gray-500 mb-2">Size: {item.size.name}</p>
                    )}
                      {item.modifiers.length > 0 && (
                        <p className="text-sm text-gray-600 mb-2">
                          {item.modifiers.map((m: any) => m.name).join(", ")}
                        </p>
                      )}
                      {item.specialInstructions && (
                        <p className="text-sm text-gray-600 italic mb-2">Note: {item.specialInstructions}</p>
                      )}
                      <div className="flex items-center gap-4">
                        <button
                          onClick={() => updateCartQuantity(item.id, Math.max(1, (item.quantity || 1) - 1))}
                          className="p-2 bg-white border border-gray-200 rounded-lg text-gray-600 hover:bg-gray-50"
                        >
                          <Minus className="h-4 w-4" />
                        </button>
                        <span className="font-medium text-gray-900">{item.quantity}</span>
                        <button
                          onClick={() => updateCartQuantity(item.id, (item.quantity || 1) + 1)}
                          className="p-2 bg-white border border-gray-200 rounded-lg text-gray-600 hover:bg-gray-50"
                        >
                          <Plus className="h-4 w-4" />
                        </button>
                        <span className="font-bold text-navy-900">{formatCurrency(item.subtotal * item.quantity)}</span>
                      </div>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          </main>

          <aside className="lg:col-span-1">
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Order Summary</CardTitle>
              </CardHeader>
              <CardContent className="p-0">
                <div className="space-y-4 p-6">
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">Subtotal</span>
                    <span>{formatCurrency(subtotal)}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">Tax ({Math.round(taxRate * 100)}%)</span>
                    <span>{formatCurrency(tax)}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">Delivery Fee</span>
                    <span>{formatCurrency(deliveryFee)}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">Service Charge</span>
                    <span>{formatCurrency(serviceCharge)}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">Discount</span>
                    <span>-{formatCurrency(discount)}</span>
                  </div>
                  <div className="border-t pt-4 flex justify-between text-lg font-bold text-navy-900">
                    <span>Total</span>
                    <span>{formatCurrency(total)}</span>
                  </div>
                </div>
              </CardContent>
              <div className="p-6 border-t border-gray-200">
                <div className="space-y-3">
                  <div>
                    <p className="text-xs font-medium text-gray-500 uppercase mb-2">Order Type</p>
                    <button
                      onClick={() => setCartOrderType("delivery")}
                      className={cn(
                        "w-full flex items-center justify-between px-3 py-2 rounded-lg border transition-colors",
                        "bg-gray-100 border-gray-200 text-gray-700"
                      )}
                    >
                      <span className="flex items-center gap-2">
                        <Truck className="h-4 w-4" /> Delivery
                      </span>
                    </button>
                    <button
                      onClick={() => setCartOrderType("pickup")}
                      className={cn(
                        "w-full flex items-center justify-between px-3 py-2 rounded-lg border transition-colors mt-2",
                        "bg-white border-gray-200 text-gray-700 hover:bg-gray-50"
                      )}
                    >
                      <span className="flex items-center gap-2">
                        <MapPin className="h-4 w-4" /> Pickup
                      </span>
                    </button>
                  </div>
                  <Button
                    onClick={() => navigate("/checkout")}
                    className="w-full py-3 bg-navy-900 text-white font-medium hover:bg-navy-800 transition-colors"
                  >
                    Proceed to Checkout
                  </Button>
                </div>
              </div>
            </Card>
          </aside>
        </div>
      </div>
    </div>
  );
}
