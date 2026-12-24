import { cn } from "@/utils/helpers";
import { useDemoState } from "@/app/DemoStateContext";
import { Search, Plus, CreditCard, Box, Truck } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { Input } from "@/components/ui/Input";
import { formatCurrency } from "@/utils/helpers";
import { PURCHASE_ORDERS } from "@/data/mockData";
import { useState } from "react";

export default function Purchases() {
  const [search, setSearch] = useState<string>("");
  const [statusFilter, setStatusFilter] = useState<string>("all");

  const filtered = PURCHASE_ORDERS.filter((po) => {
    const matchStatus = statusFilter === "all" || po.status === statusFilter;
    const matchSearch = search === "" || po.supplierName.toLowerCase().includes(search.toLowerCase());
    return matchStatus && matchSearch;
  });

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-deep-green">Purchase Orders</h1>
          <p className="text-gray-600">Manage supplier purchase orders and receiving</p>
        </div>
        <Button onClick={() => {}} className="bg-deep-green text-white flex items-center gap-2">
          <Plus className="h-4 w-4" /> New Purchase Order
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
          <Input placeholder="Search POs..." value={search} onChange={(e) => setSearch(e.target.value)} className="pl-10" />
        </div>
        <select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)} className="w-full pl-4 py-2 rounded-lg border border-gray-300 bg-white text-sm">
          <option value="all">All Statuses</option>
          <option value="draft">Draft</option>
          <option value="sent">Sent</option>
          <option value="received">Received</option>
          <option value="cancelled">Cancelled</option>
        </select>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b border-gray-200 text-left">
              <th className="pb-3 text-sm font-medium text-gray-500">PO #</th>
              <th className="pb-3 text-sm font-medium text-gray-500">Supplier</th>
              <th className="pb-3 text-sm font-medium text-gray-500">Date</th>
              <th className="pb-3 text-sm font-medium text-gray-500 text-right">Total</th>
              <th className="pb-3 text-sm font-medium text-gray-500">Status</th>
              <th className="pb-3 text-sm font-medium text-gray-500 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {filtered.map((po) => (
              <tr key={po.id} className="hover:bg-gray-50 transition-colors">
                <td className="py-4 text-sm font-medium text-deep-green">{po.id.toUpperCase()}</td>
                <td className="py-4 text-sm text-gray-900">{po.supplierName}</td>
                <td className="py-4 text-sm text-gray-600">{po.orderDate}</td>
                <td className="py-4 text-sm font-medium text-deep-green text-right">{formatCurrency(po.total)}</td>
                <td className="py-4 text-sm">
                  <Badge variant={po.status === "received" ? "success" : po.status === "sent" ? "default" : po.status === "draft" ? "outline" : "destructive"} size="sm">
                    {po.status}
                  </Badge>
                </td>
                <td className="py-4 text-right">
                  <Button size="sm" variant="outline" onClick={() => {}}>
                    <Truck className="h-4 w-4 mr-1" /> Receive
                  </Button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
