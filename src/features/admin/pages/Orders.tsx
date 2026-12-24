import { cn } from "@/utils/helpers";
import { useState } from "react";
import { useDemoState } from "@/app/DemoStateContext";
import { Search, Filter, Plus, Trash2, Edit3, Eye, Clock, CreditCard, Truck, Home } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { Input } from "@/components/ui/Input";
import { formatCurrency, getOrderStatusColor } from "@/utils/helpers";
import { ORDERS } from "@/data/mockData";

const STATUS_ORDER = ["received", "confirmed", "preparing", "ready", "completed", "cancelled"];

export default function Orders() {
  const { orders, updateOrderStatus } = useDemoState();
  const [statusFilter, setStatusFilter] = useState<string>("all");
  const [search, setSearch] = useState<string>("");

  const filtered = orders.filter((o) => {
    const matchStatus = statusFilter === "all" || o.status === statusFilter;
    const matchSearch = search === "" ||
      o.orderNumber.toLowerCase().includes(search.toLowerCase()) ||
      o.customerName.toLowerCase().includes(search.toLowerCase());
    return matchStatus && matchSearch;
  });

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-deep-green">Order Management</h1>
          <p className="text-gray-600">View and manage all restaurant orders</p>
        </div>
        <Button onClick={() => {}} className="bg-deep-green text-white flex items-center gap-2">
          <Plus className="h-4 w-4" /> New Order
        </Button>
      </div>

      <div className="flex gap-4 mb-6">
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
          <Input
            placeholder="Search orders..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pl-10"
          />
        </div>
        <div className="relative">
          <Filter className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="w-full pl-10 pr-4 py-2 rounded-lg border border-gray-300 bg-white text-sm"
          >
            <option value="all">All Statuses</option>
            {STATUS_ORDER.map((s) => (
              <option key={s} value={s}>
                {s.charAt(0).toUpperCase() + s.slice(1)}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b border-gray-200 text-left">
              <th className="pb-3 text-sm font-medium text-gray-500">Order #</th>
              <th className="pb-3 text-sm font-medium text-gray-500">Customer</th>
              <th className="pb-3 text-sm font-medium text-gray-500">Type</th>
              <th className="pb-3 text-sm font-medium text-gray-500">Status</th>
              <th className="pb-3 text-sm font-medium text-gray-500">Payment</th>
              <th className="pb-3 text-sm font-medium text-gray-500 text-right">Total</th>
              <th className="pb-3 text-sm font-medium text-gray-500">Time</th>
              <th className="pb-3 text-sm font-medium text-gray-500 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {filtered.length === 0 ? (
              <tr>
                <td colSpan={8} className="text-center py-12 text-gray-500">
                  No orders found matching your filters.
                </td>
              </tr>
            ) : (
              filtered.map((order) => (
                <tr key={order.id} className="hover:bg-gray-50 transition-colors">
                  <td className="py-4 text-sm font-medium text-deep-green">
                    #{order.orderNumber}
                  </td>
                  <td className="py-4 text-sm text-gray-900">{order.customerName}</td>
                  <td className="py-4 text-sm text-gray-600 capitalize">
                    {order.type.replace("_", " ")}
                  </td>
                  <td className="py-4 text-sm">
                    <Badge variant={getBadgeVariant(order.status)} className="capitalize">
                      {order.status}
                    </Badge>
                  </td>
                  <td className="py-4 text-sm text-gray-600">
                    {order.paymentMethod ? order.paymentMethod : "Pending"}
                  </td>
                  <td className="py-4 text-sm font-medium text-deep-green text-right">
                    {formatCurrency(order.total)}
                  </td>
                  <td className="py-4 text-sm text-gray-500">
                    {new Date(order.createdAt).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}
                  </td>
                  <td className="py-4 text-right">
                    <Button size="sm" variant="outline" onClick={() => {}}>
                      <Eye className="h-4 w-4 mr-1" /> View
                    </Button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      <div className="flex items-center justify-between py-4 border-t border-gray-200">
        <span className="text-sm text-gray-600">{filtered.length} orders</span>
        <div className="flex items-center gap-2 text-sm text-gray-600">
          <button className="text-deep-green hover:underline">1</button>
          <span>of 3</span>
          <button className="text-gray-400 hover:text-deep-green">Next</button>
        </div>
      </div>
    </div>
  );
}

function getBadgeVariant(status: string) {
  switch (status) {
    case "completed": return "success";
    case "preparing": return "warning";
    case "received": return "default";
    case "confirmed": return "default";
    case "ready": return "success";
    case "cancelled": return "destructive";
    default: return "default";
  }
}
