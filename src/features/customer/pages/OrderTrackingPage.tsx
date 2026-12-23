import { cn, formatCurrency, formatDateTime } from "@/utils/helpers";
import { useParams, useNavigate } from "react-router-dom";
import { Link } from "react-router-dom";
import { Clock, CheckCircle2, Utensils, MapPin, ArrowLeft } from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import { Card } from "@/components/ui/Card";
import { ORDERS } from "@/data/mockData";
import { useDemoState } from "@/app/DemoStateContext";

const STATUS_STEPS: { id: string; label: string; icon: any }[] = [
  { id: "received", label: "Order Received", icon: Clock },
  { id: "confirmed", label: "Confirmed", icon: CheckCircle2 },
  { id: "preparing", label: "Preparing", icon: Utensils },
  { id: "ready", label: "Ready for Pickup", icon: MapPin },
  { id: "completed", label: "Completed", icon: CheckCircle2 },
];

export default function OrderTrackingPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { orders } = useDemoState();

  const order = orders.find((o) => o.id === id || o.orderNumber === id);
  if (!order) {
    return (
      <div className="min-h-screen bg-gray-50 flex flex-col items-center justify-center py-20">
        <div className="text-gray-400 text-6xl mb-6">⚠️</div>
        <h2 className="text-2xl font-bold text-navy-900 mb-2">Order Not Found</h2>
        <p className="text-gray-600 mb-8">We couldn't find an order with that number.</p>
        <Link to="/" className="px-8 py-3 bg-navy-900 text-white rounded-xl font-medium hover:bg-navy-800">
          Back to Home
        </Link>
      </div>
    );
  }

  const currentStepIndex = STATUS_STEPS.findIndex((s) => s.id === order.status);
  const currentStep = STATUS_STEPS[Math.max(0, currentStepIndex)];

  return (
    <div className="min-h-screen bg-white text-shadow">
      <nav className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-6 py-3">
          <Link to="/account" className="flex items-center gap-2 text-sm text-gray-600 hover:text-navy-900">
            <ArrowLeft className="h-4 w-4" /> My Orders
          </Link>
        </div>
      </nav>

      <div className="max-w-3xl mx-auto px-6 py-12">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 className="text-2xl font-bold text-navy-900">Order Tracking</h2>
            <div className="flex items-center gap-2 mt-1">
              <span className="text-xs font-bold text-navy-900">#{order.orderNumber}</span>
              <Badge variant={order.status === "completed" || order.status === "ready" ? "success" : "warning"}>
                {order.status.charAt(0).toUpperCase() + order.status.slice(1)}
              </Badge>
            </div>
          </div>
          <Link to="/account" className="text-sm text-gray-600 hover:text-navy-900">
            View All Orders
          </Link>
        </div>

        <Card className="mb-8">
          <div className="p-6 border-b border-gray-200">
            <h3 className="text-lg font-bold text-navy-900 mb-2">Order Summary</h3>
            <div className="grid grid-cols-2 gap-4 text-sm">
              <div>
                <div className="text-gray-500 text-xs uppercase">Order Type</div>
                <div className="font-medium capitalize">{order.type.replace("_", " ")}</div>
              </div>
              <div>
                <div className="text-gray-500 text-xs uppercase">Total</div>
                <div className="font-bold">{formatCurrency(order.total)}</div>
              </div>
              <div>
                <div className="text-gray-500 text-xs uppercase">Placed</div>
                <div className="font-medium">{formatDateTime(order.createdAt)}</div>
              </div>
              <div>
                <div className="text-gray-500 text-xs uppercase">Payment</div>
                <div className="font-medium">{order.paymentStatus}</div>
              </div>
            </div>
          </div>
          <div className="p-6">
            <h4 className="text-sm font-semibold text-navy-900 mb-3">Items</h4>
            <div className="space-y-3">
              {order.items.map((item) => (
                <div key={item.id} className="flex justify-between items-center">
                  <div className="flex items-center gap-3">
                    <span className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center text-sm">×{item.quantity}</span>
                    <div>
                      <div className="text-sm font-medium text-gray-900">{item.name}</div>
                      {item.specialInstructions && (
                        <div className="text-xs text-gray-500 italic">{item.specialInstructions}</div>
                      )}
                    </div>
                  </div>
                  <div className="text-sm font-bold text-gray-900">{formatCurrency(item.subtotal)}</div>
                </div>
              ))}
            </div>
          </div>
        </Card>

        <div className="space-y-3">
          <h3 className="text-lg font-bold text-navy-900 mb-6">Order Status</h3>
          <div className="relative">
            <div className="absolute left-3 top-6 bottom-6 w-0.5 bg-gray-200" />
            {STATUS_STEPS.map((step, index) => (
              <div key={step.id} className="relative z-10 flex items-center gap-3">
                <div
                  className={cn(
                    "w-10 h-10 rounded-full flex items-center justify-center text-sm font-bold transition-colors",
                    index < currentStepIndex
                      ? "bg-green-500 text-white"
                      : index === currentStepIndex
                      ? "bg-brand-blue text-white"
                      : "bg-gray-100 text-gray-400"
                  )}
                >
                  <step.icon className="h-4 w-4" />
                </div>
                <div>
                  <div className={cn("text-sm font-medium", index <= currentStepIndex ? "text-navy-900" : "text-gray-400")}>
                    {step.label}
                  </div>
                  {index === currentStepIndex && (
                    <div className="text-xs text-gray-500 mt-0.5">
                      {order.status === "preparing" && order.estimatedReadyMinutes
                        ? `Estimated ready in ~${order.estimatedReadyMinutes} minutes`
                        : order.status === "received"
                        ? "Order received, being confirmed"
                        : order.status === "confirmed"
                        ? "Being prepared in the kitchen"
                        : order.status === "ready"
                        ? "Ready for pickup"
                        : order.status === "completed"
                        ? "Order completed"
                        : ""}
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-12 p-6 bg-blue-50 rounded-xl border border-blue-100">
          <div className="flex items-start gap-3">
            <Clock className="h-5 w-5 text-blue-600 mt-0.5" />
            <div>
              <h4 className="font-bold text-navy-900 mb-1">Need Help?</h4>
              <p className="text-sm text-gray-600 mb-2">
                Questions about your order? Contact us at <span className="font-medium">+1 (617) 555-0142</span> or email <span className="font-medium">hello@harborandhearth.com</span>.
              </p>
              {order.type === "delivery" && (
                <p className="text-sm text-gray-600">Your delivery is on the way. Track the driver in real-time.</p>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
