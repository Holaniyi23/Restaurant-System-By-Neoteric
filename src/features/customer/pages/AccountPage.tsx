import { Link } from "react-router-dom";
import { User, Clock, CreditCard, Star, ArrowRight, Settings } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { formatCurrency } from "@/utils/helpers";
import { CUSTOMERS, ORDERS } from "@/data/mockData";
import { useDemoState } from "@/app/DemoStateContext";

export default function AccountPage() {
  const { customers } = useDemoState();
  const customer = customers[0]; // Demo: use first customer

  return (
    <div className="min-h-screen bg-gray-50 text-shadow">
      <nav className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-6 py-3">
          <Link to="/" className="flex items-center gap-2 text-sm text-gray-600 hover:text-navy-900">
            <span className="h-4 w-4">←</span> Back to Home
          </Link>
        </div>
      </nav>

      <div className="max-w-7xl mx-auto px-6 py-12">
        <div className="grid lg:grid-cols-4 gap-8">
          <aside className="lg:col-span-1">
            <Card className="p-6">
              <div className="flex items-center gap-3 mb-6">
                <div className="h-12 w-12 rounded-full bg-navy-900 flex items-center justify-center text-white font-bold text-xl">
                  {customer.firstName[0]}{customer.lastName[0]}
                </div>
                <div>
                  <div className="text-lg font-bold text-navy-900">{customer.firstName} {customer.lastName}</div>
                  <div className="text-sm text-gray-500">{customer.email}</div>
                </div>
              </div>
              <Badge variant="secondary" className="mb-4">
                {customer.loyaltyTier} Member
              </Badge>
              <div className="flex items-center gap-2 text-sm mb-4">
                <Star className="h-4 w-4 fill-yellow-400 text-yellow-500" />
                <span className="font-bold">{customer.loyaltyPoints}</span> Loyalty Points
              </div>
              <div className="space-y-3">
                <Link to="#" className="flex items-center gap-2 text-sm text-gray-600 hover:text-navy-900">
                  <User className="h-4 w-4" /> Profile
                </Link>
                <Link to="#" className="flex items-center gap-2 text-sm text-gray-600 hover:text-navy-900">
                  <CreditCard className="h-4 w-4" /> Payment Methods
                </Link>
                <Link to="#" className="flex items-center gap-2 text-sm text-gray-600 hover:text-navy-900">
                  <Settings className="h-4 w-4" /> Account Settings
                </Link>
              </div>
            </Card>
          </aside>

          <main className="lg:col-span-3">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold text-navy-900">Order History</h2>
              <span className="text-sm text-gray-500">{customer.orderCount} orders</span>
            </div>

            <div className="space-y-4">
              {customer.orderCount > 0 ? (
                ORDERS.filter((o) => o.customerId === customer.id).map((order) => (
                  <Card key={order.id} className="p-4">
                    <div className="flex justify-between items-start mb-4">
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="text-xs font-bold text-navy-900">#{order.orderNumber}</span>
                          <Badge variant="success">{order.status}</Badge>
                        </div>
                        <div className="text-sm text-gray-500 mt-1">{formatDateTime(order.createdAt)}</div>
                      </div>
                      <div className="text-right">
                        <div className="text-lg font-bold text-navy-900">{formatCurrency(order.total)}</div>
                        <div className="text-sm text-gray-500">{order.type.replace("_", " ")}</div>
                      </div>
                    </div>
                    <div className="grid grid-cols-4 gap-4 text-sm">
                      <div>
                        <div className="text-gray-500 text-xs uppercase">Items</div>
                        <div className="font-medium">{order.items.reduce((s, i) => s + i.quantity, 0)}</div>
                      </div>
                      <div>
                        <div className="text-gray-500 text-xs uppercase">Status</div>
                        <div className="font-medium capitalize">{order.status}</div>
                      </div>
                      <div>
                        <div className="text-gray-500 text-xs uppercase">Payment</div>
                        <div className="font-medium">{order.paymentStatus}</div>
                      </div>
                      <div>
                        <div className="text-gray-500 text-xs uppercase">Total</div>
                        <div className="font-medium">{formatCurrency(order.total)}</div>
                      </div>
                    </div>
                  </Card>
                ))
              ) : (
                <div className="text-center py-20">
                  <div className="text-gray-400 text-4xl mb-4">📦</div>
                  <h3 className="text-lg font-medium text-navy-900 mb-2">No orders yet</h3>
                  <p className="text-gray-600 mb-6">Start ordering to see your order history here.</p>
                  <Link to="/menu" className="px-6 py-2 bg-navy-900 text-white rounded-lg font-medium hover:bg-navy-800">
                    Browse Menu
                  </Link>
                </div>
              )}
            </div>
          </main>
        </div>
      </div>
    </div>
  );
}

function formatDateTime(dateString: string) {
  return new Date(dateString).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}
