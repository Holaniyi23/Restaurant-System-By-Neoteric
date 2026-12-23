import { cn } from "@/utils/helpers";
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { MapPin, CreditCard, Phone, Clock, Truck, Home, ArrowLeft, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { Input, Label } from "@/components/ui/Input";
import { formatCurrency } from "@/utils/helpers";
import { RESTAURANT } from "@/data/mockData";
import { useDemoState } from "@/app/DemoStateContext";

export default function CheckoutPage() {
  const { cart, clearCart } = useDemoState();
  const navigate = useNavigate();

  const subtotal = cart.items.reduce((sum, item) => sum + item.subtotal, 0);
  const tax = subtotal * RESTAURANT.taxRate;
  const deliveryFee = RESTAURANT.deliveryFee;
  const total = subtotal + tax + deliveryFee;

  const [step, setStep] = useState(1);
  const [orderType, setOrderType] = useState<"delivery" | "pickup">("delivery");
  const [paymentMethod, setPaymentMethod] = useState<string>("card");
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    address: "",
    instructions: "",
  });

  const isDelivery = orderType === "delivery";

  const handlePlaceOrder = (e: React.FormEvent) => {
    e.preventDefault();
    setStep(3);
  };

  return (
    <div className="min-h-screen bg-gray-50 text-shadow">
      <nav className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-6 py-3">
          <Link to="/cart" className="flex items-center gap-2 text-sm text-gray-600 hover:text-navy-900">
            <span className="h-4 w-4">←</span> Back to Cart
          </Link>
        </div>
      </nav>

      <div className="max-w-4xl mx-auto px-6 py-8">
        {step === 1 ? (
          <CheckoutForm
            step={step}
            orderType={orderType}
            setOrderType={setOrderType}
            formData={formData}
            setFormData={setFormData}
            isDelivery={isDelivery}
            navigate={navigate}
            setStep={setStep}
          />
        ) : step === 2 ? (
          <CheckoutPayment
            step={step}
            paymentMethod={paymentMethod}
            setPaymentMethod={setPaymentMethod}
            cart={cart}
            subtotal={subtotal}
            tax={tax}
            deliveryFee={deliveryFee}
            total={total}
            isDelivery={isDelivery}
            navigate={navigate}
            setStep={setStep}
          />
        ) : (
          <CheckoutSuccess
            cart={cart}
            total={total}
            onContinue={() => { clearCart(); navigate("/"); }}
          />
        )}
      </div>
    </div>
  );
}

function CheckoutForm({
  step,
  orderType,
  setOrderType,
  formData,
  setFormData,
  isDelivery,
  navigate,
  setStep,
}: {
  step: number;
  orderType: string;
  setOrderType: (v: "delivery" | "pickup") => void;
  formData: any;
  setFormData: (v: any) => void;
  isDelivery: boolean;
  navigate: (to: string) => void;
  setStep: (v: number) => void;
}) {
  return (
    <div className="space-y-8">
      <div className="flex items-center gap-4 mb-8">
        <div className="w-8 h-8 rounded-full bg-brand-blue text-white flex items-center justify-center text-sm font-bold">1</div>
        <div className="text-sm font-medium text-gray-600">Customer Information</div>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Order Details</CardTitle>
        </CardHeader>
        <CardContent className="p-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <Label>Order Type</Label>
              <div className="flex gap-3">
                <button
                  onClick={() => setOrderType("delivery")}
                  className={cn(
                    "flex-1 py-3 rounded-lg border font-medium transition-colors",
                    orderType === "delivery" ? "bg-navy-900 border-navy-900 text-white" : "bg-white border-gray-200 text-gray-700"
                  )}
                >
                  <Truck className="h-4 w-4 mr-2" /> Delivery
                </button>
                <button
                  onClick={() => setOrderType("pickup")}
                  className={cn(
                    "flex-1 py-3 rounded-lg border font-medium transition-colors",
                    orderType === "pickup" ? "bg-navy-900 border-navy-900 text-white" : "bg-white border-gray-200 text-gray-700"
                  )}
                >
                  <Home className="h-4 w-4 mr-2" /> Pickup
                </button>
              </div>
            </div>
            <div className="space-y-2">
              <Label>Preferred Time</Label>
              <select className="w-full py-2 px-3 rounded-lg border border-gray-300 bg-white">
                <option>ASAP</option>
                <option>In 30 minutes</option>
                <option>In 1 hour</option>
                <option>Custom time</option>
              </select>
            </div>
          </div>
          {isDelivery && (
            <div className="mt-6 space-y-2">
              <Label>Delivery Address</Label>
              <Input
                placeholder="123 Main Street, Apt 4B"
                value={formData.address}
                onChange={(e) => setFormData({ ...formData, address: e.target.value })}
              />
            </div>
          )}
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Contact Information</CardTitle>
        </CardHeader>
        <CardContent className="p-6 space-y-6">
          <div>
            <Label>First Name</Label>
            <Input
              value={formData.firstName}
              onChange={(e) => setFormData({ ...formData, firstName: e.target.value })}
            />
          </div>
          <div>
            <Label>Last Name</Label>
            <Input
              value={formData.lastName}
              onChange={(e) => setFormData({ ...formData, lastName: e.target.value })}
            />
          </div>
          <div>
            <Label>Email</Label>
            <Input
              type="email"
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
            />
          </div>
          <div>
            <Label>Phone</Label>
            <Input
              type="tel"
              value={formData.phone}
              onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
            />
          </div>
          <div>
            <Label>Special Instructions (optional)</Label>
            <Input
              placeholder="Leave at door, ring doorbell..."
              value={formData.instructions}
              onChange={(e) => setFormData({ ...formData, instructions: e.target.value })}
            />
          </div>
        </CardContent>
      </Card>

      <div className="flex justify-between">
        <Button variant="outline" onClick={() => navigate("/cart")}>
          Back to Cart
        </Button>
        <Button onClick={() => setStep(2)} className="bg-navy-900 text-white">
          Continue to Payment <span className="h-4 w-4">→</span>
        </Button>
      </div>
    </div>
  );
}

function CheckoutPayment({
  step,
  paymentMethod,
  setPaymentMethod,
  cart,
  subtotal,
  tax,
  deliveryFee,
  total,
  isDelivery,
  navigate,
  setStep,
}: {
  step: number;
  paymentMethod: string;
  setPaymentMethod: (v: string) => void;
  cart: any;
  subtotal: number;
  tax: number;
  deliveryFee: number;
  total: number;
  isDelivery: boolean;
  navigate: (to: string) => void;
  setStep: (v: number) => void;
}) {
  return (
    <div className="space-y-8">
      <div className="flex items-center gap-4 mb-8">
        <div className="w-8 h-8 rounded-full bg-brand-blue text-white flex items-center justify-center text-sm font-bold">2</div>
        <div className="text-sm font-medium text-gray-600">Payment Method</div>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Choose Payment Method</CardTitle>
        </CardHeader>
        <CardContent className="p-6 space-y-4">
          {[["card", "Credit/Debit Card", CreditCardIcon, "Pay securely with your card"], ["cash", "Cash", CashIcon, "Pay with cash on delivery/pickup"], ["wallet", "Mobile Wallet", WalletIcon, "Apple Pay, Google Pay"]].map(([id, name, Icon, desc]) => (
            <button
              key={id as string}
              onClick={() => setPaymentMethod(id as any)}
              className={cn(
                "flex items-center justify-between w-full px-4 py-4 rounded-lg border transition-colors",
                paymentMethod === id
                  ? "bg-blue-50 border-blue-200 text-blue-900"
                  : "bg-white border-gray-200 text-gray-700 hover:border-gray-300"
              )}
            >
              <div className="flex items-center gap-3">
                <Icon className="h-5 w-5" />
                <div>
                  <div className="font-medium text-gray-900">{name as string}</div>
                  <div className="text-xs text-gray-500">{desc as string}</div>
                </div>
              </div>
              {paymentMethod === id && <CheckCircle2 className="h-4 w-4 text-blue-500" />}
            </button>
          ))}
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Order Summary</CardTitle>
        </CardHeader>
        <CardContent className="p-6">
          <div className="space-y-4">
            <div className="flex justify-between text-sm">
              <span className="text-gray-600">Items ({cart.itemCount})</span>
              <span>{formatCurrency(subtotal)}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-gray-600">Tax</span>
              <span>{formatCurrency(tax)}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-gray-600">{isDelivery ? "Delivery Fee" : "Packaging Fee"}</span>
              <span>{formatCurrency(deliveryFee)}</span>
            </div>
            <div className="border-t pt-2 flex justify-between text-lg font-bold text-navy-900">
              <span>Total</span>
              <span>{formatCurrency(total)}</span>
            </div>
          </div>
        </CardContent>
      </Card>

      <div className="flex justify-between pt-4">
        <Button variant="outline" onClick={() => setStep(1)}>
          Back
        </Button>
        <button
          onClick={(e) => { e.preventDefault(); setStep(3); }}
          className="w-full py-3 bg-navy-900 text-white font-medium hover:bg-navy-800 transition-colors"
        >
          Place Order - {formatCurrency(total)}
        </button>
      </div>
    </div>
  );
}

function CreditCardIcon({ className }: { className?: string }) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <rect x="1" y="4" width="22" height="16" rx="2" ry="2" />
      <line x1="1" y1="10" x2="7" y2="10" />
      <line x1="1" y1="14" x2="12" y2="14" />
    </svg>
  );
}

function CashIcon({ className }: { className?: string }) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <line x1="12" y1="1" x2="12" y2="23" />
      <path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" />
    </svg>
  );
}

function WalletIcon({ className }: { className?: string }) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <rect x="2" y="1" width="20" height="22" rx="2" ry="2" />
      <line x1="16" y1="11" x2="8" y2="11" />
      <line x1="12" y1="11" x2="12" y2="21" />
      <line x1="16" y1="21" x2="8" y2="21" />
    </svg>
  );
}

function CheckoutSuccess({
  cart,
  total,
  onContinue,
}: { cart: any; total: number; onContinue: () => void }) {
  const orderNumber = "1006";

  return (
    <div className="text-center py-20">
      <div className="w-16 h-16 rounded-full bg-green-100 flex items-center justify-center text-green-600 mx-auto mb-6">
        <CheckCircle2 className="h-8 w-8" />
      </div>
      <h2 className="text-3xl font-bold text-navy-900 mb-4">Order Placed!</h2>
      <p className="text-gray-600 mb-8">Thank you for your order. We're preparing your food with care.</p>

      <Card className="max-w-md mx-auto mb-10">
        <CardContent className="p-8">
          <div className="flex justify-between items-center mb-6">
            <div>
              <div className="text-xs font-medium text-gray-500 uppercase">Order Number</div>
              <div className="text-lg font-bold text-navy-900">#{orderNumber}</div>
            </div>
            <Badge variant="success">Confirmed</Badge>
          </div>
          <div className="space-y-4 text-sm">
            <div className="flex justify-between">
              <span className="text-gray-600">Items</span>
              <span>{cart.itemCount}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Total</span>
              <span className="font-bold">{formatCurrency(total)}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Estimated Time</span>
              <span>30-45 minutes</span>
            </div>
          </div>
        </CardContent>
      </Card>

      <Button onClick={onContinue} className="w-full">
        Back to Home
      </Button>
    </div>
  );
}
