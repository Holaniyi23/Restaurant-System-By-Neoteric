import { Link } from "react-router-dom";
import { useDemoState } from "@/app/DemoStateContext";
import { Check, Printer, CreditCard, Clock, MapPin, Utensils } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { formatCurrency, formatDateTime } from "@/utils/helpers";

export default function PosReceipt() {
  const { orders, cart, clearCart } = useDemoState();
  const lastOrder = orders.length > 0 ? orders[0] : null;

  const handlePrint = () => {
    window.print();
  };

  const handleNewOrder = () => {
    clearCart();
  };

  if (!lastOrder) {
    return (
      <div className="max-w-2xl mx-auto py-8 text-center">
        <p className="text-gray-500 mb-4">No recent order found.</p>
        <Link to="/pos" className="text-deep-green hover:underline">← Back to POS</Link>
      </div>
    );
  }

  const subtotal = lastOrder.subtotal;
  const tax = lastOrder.tax;
  const discount = lastOrder.discount || 0;
  const serviceCharge = lastOrder.serviceCharge || 0;
  const total = lastOrder.total;

  return (
    <div className="max-w-2xl mx-auto py-8">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-xl font-bold text-deep-green">Receipt Preview</h1>
        <Link to="/pos" className="text-sm text-deep-green hover:underline">← Back to POS</Link>
      </div>

      <div className="bg-white border border-gray-200 rounded-xl p-8 print:shadow-none">
        <div className="text-center mb-6">
          <div className="w-16 h-16 rounded-full bg-deep-green flex items-center justify-center text-white font-bold text-2xl mx-auto mb-4">
            H
          </div>
          <h2 className="text-xl font-bold text-deep-green">Harbor &amp; Hearth</h2>
          <p className="text-sm text-gray-500">1247 Seaport Boulevard, Boston, MA 02210</p>
          <p className="text-sm text-gray-500">+1 (617) 555-0142</p>
        </div>

        <div className="flex items-center justify-between text-sm mb-6">
          <div>
            <div className="text-xs text-gray-500 uppercase">Order #</div>
            <div className="font-bold">{lastOrder.orderNumber}</div>
          </div>
          <div className="text-right">
            <div className="text-xs text-gray-500 uppercase">Date & Time</div>
            <div className="font-medium">{formatDateTime(lastOrder.createdAt)}</div>
          </div>
        </div>

        <div className="flex items-center justify-between text-sm mb-4">
          <span className="text-gray-600">Type</span>
          <span className="font-medium capitalize">{lastOrder.type.replace("_", " ")}</span>
        </div>
        {lastOrder.tableNumber && (
          <div className="flex items-center justify-between text-sm mb-4">
            <span className="text-gray-600">Table</span>
            <span className="font-medium">Table {lastOrder.tableNumber}</span>
          </div>
        )}
        <div className="flex items-center justify-between text-sm mb-6">
          <span className="text-gray-600">Payment</span>
          <span className="font-medium capitalize">{lastOrder.paymentMethod?.replace("_", " ")}</span>
        </div>

        {lastOrder.payments && lastOrder.payments.length > 1 && (
          <div className="mb-6">
            <div className="text-xs text-gray-500 uppercase mb-2">Payment Breakdown</div>
            {lastOrder.payments.map((p: any, idx: number) => (
              <div key={idx} className="flex justify-between text-sm">
                <span className="capitalize">{p.method.replace("_", " ")}</span>
                <span>{formatCurrency(p.amount)}</span>
              </div>
            ))}
          </div>
        )}

        <div className="border-t border-gray-200 my-4" />

        <div className="space-y-3 mb-6">
          {lastOrder.items.map((item: any) => (
            <div key={item.id} className="flex items-center justify-between text-sm">
              <div>
                <div className="font-medium text-gray-900">{item.name} × {item.quantity}</div>
                <div className="text-xs text-gray-500">{item.modifiers?.length > 0 ? item.modifiers.map((m: any) => m.name).join(", ") : "No modifiers"}</div>
              </div>
              <div className="font-medium">{formatCurrency(item.subtotal)}</div>
            </div>
          ))}
        </div>

        <div className="border-t border-gray-200 pt-4 space-y-2">
          <div className="flex justify-between text-sm">
            <span className="text-gray-600">Discount</span>
            <span>{formatCurrency(discount)}</span>
          </div>
          <div className="flex justify-between text-sm">
            <span className="text-gray-600">Service Charge</span>
            <span>{formatCurrency(serviceCharge)}</span>
          </div>
          <div className="flex justify-between text-sm">
            <span className="text-gray-600">Discount</span>
            <span>{formatCurrency(lastOrder.discount)}</span>
          </div>
          <div className="flex justify-between text-sm">
            <span className="text-gray-600">Service Charge</span>
            <span>{formatCurrency(lastOrder.serviceCharge)}</span>
          </div>
          <div className="flex justify-between text-lg font-bold text-deep-green">
            <span>Total</span>
            <span>{formatCurrency(total)}</span>
          </div>
        </div>

        <div className="mt-8 pt-8 text-center">
          <div className="flex items-center justify-center gap-2 text-green-600 mb-2">
            <Check className="h-4 w-4" />
            <span className="font-medium">Payment Approved</span>
          </div>
          <div className="text-xs text-gray-500">Thank you for your order!</div>
          <div className="text-xs text-gray-500 mt-1">Tip? Use receipt to send a thank-you tip.</div>
        </div>

        <div className="mt-8 flex gap-3">
          <Button className="flex-1" onClick={handlePrint}>
            <Printer className="h-4 w-4 mr-2" /> Print Receipt
          </Button>
          <Link to="/pos" className="flex-1">
            <Button variant="outline" className="w-full" onClick={handleNewOrder}>
              <CreditCard className="h-4 w-4 mr-2" /> New Order
            </Button>
          </Link>
        </div>
      </div>

      <div className="mt-6 flex items-center gap-2 text-sm text-gray-500">
        <Clock className="h-4 w-4" /> Order completed
      </div>
    </div>
  );
}
