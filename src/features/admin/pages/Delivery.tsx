import { cn } from "@/utils/helpers";
import { useDemoState } from "@/app/DemoStateContext";
import { Search, Truck, Plus, MapPin, Clock, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { Input } from "@/components/ui/Input";
import { ORDERS } from "@/data/mockData";
import { useState } from "react";
import { formatCurrency } from "@/utils/helpers";

export default function Delivery() {
  const { orders } = useDemoState();
  const [search, setSearch] = useState<string>("");

  const deliveryOrders = orders.filter((o) => o.type === "delivery");
  const filtered = deliveryOrders.filter((o) =>
    o.customerName.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-deep-green">Delivery Management</h1>
          <p className="text-gray-600">Track delivery orders and driver assignments</p>
        </div>
        <Button onClick={() => {}} className="bg-deep-green text-white flex items-center gap-2">
          <Truck className="h-4 w-4" /> New Delivery
        </Button>
      </div>

      <div className="relative max-w-md mb-6">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
        <Input placeholder="Search deliveries..." value={search} onChange={(e) => setSearch(e.target.value)} className="pl-10" />
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b border-gray-200 text-left">
              <th className="pb-3 text-sm font-medium text-gray-500">Order #</th>
              <th className="pb-3 text-sm font-medium text-gray-500">Customer</th>
              <th className="pb-3 text-sm font-medium text-gray-500">Address</th>
              <th className="pb-3 text-sm font-medium text-gray-500">Driver</th>
              <th className="pb-3 text-sm font-medium text-gray-500">Fee</th>
              <th className="pb-3 text-sm font-medium text-gray-500">Status</th>
              <th className="pb-3 text-sm font-medium text-gray-500 text-right">Total</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {filtered.map((order) => (
              <tr key={order.id} className="hover:bg-gray-50 transition-colors">
                <td className="py-4 text-sm font-medium text-deep-green">#{order.orderNumber}</td>
                <td className="py-4 text-sm text-gray-900">{order.customerName}</td>
                <td className="py-4 text-sm text-gray-600">1247 Seaport Blvd, Boston, MA</td>
                <td className="py-4 text-sm text-gray-600">Unassigned</td>
                <td className="py-4 text-sm text-gray-600">{formatCurrency(order.deliveryFee)}</td>
                <td className="py-4 text-sm">
                  <Badge variant={order.status === "ready" ? "success" : order.status === "preparing" ? "warning" : "default"} size="sm">{order.status}</Badge>
                </td>
                <td className="py-4 text-sm font-medium text-deep-green text-right">{formatCurrency(order.total)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card className="p-6">
          <div className="text-xs font-medium text-gray-500 uppercase mb-1">Active Deliveries</div>
          <div className="text-2xl font-bold text-deep-green">{filtered.filter((o) => o.status === "preparing" || o.status === "ready").length}</div>
        </Card>
        <Card className="p-6">
          <div className="text-xs font-medium text-gray-500 uppercase mb-1">Completed Today</div>
          <div className="text-2xl font-bold text-deep-green">{filtered.filter((o) => o.status === "completed").length}</div>
        </Card>
        <Card className="p-6">
          <div className="text-xs font-medium text-gray-500 uppercase mb-1">Total Delivery Fees</div>
          <div className="text-2xl font-bold text-deep-green">{formatCurrency(deliveryOrders.reduce((s, o) => s + o.deliveryFee, 0))}</div>
        </Card>
        <Card className="p-6">
          <div className="text-xs font-medium text-gray-500 uppercase mb-1">Drivers On Duty</div>
          <div className="text-2xl font-bold text-deep-green">2</div>
        </Card>
      </div>
    </div>
  );
}
