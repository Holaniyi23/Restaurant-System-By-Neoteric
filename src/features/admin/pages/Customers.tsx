import { cn } from "@/utils/helpers";
import { useDemoState } from "@/app/DemoStateContext";
import { Search, Plus, User, Star, CreditCard, Clock } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { Input } from "@/components/ui/Input";
import { CUSTOMERS, ORDERS } from "@/data/mockData";
import { formatCurrency } from "@/utils/helpers";
import { useState } from "react";

export default function Customers() {
  const { customers } = useDemoState();
  const [search, setSearch] = useState<string>("");

  const filtered = customers.filter((c) =>
    c.firstName.toLowerCase().includes(search.toLowerCase()) ||
    c.lastName.toLowerCase().includes(search.toLowerCase()) ||
    c.email.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-deep-green">Customer Management</h1>
          <p className="text-gray-600">Manage customer directory and loyalty program</p>
        </div>
        <Button onClick={() => {}} className="bg-deep-green text-white flex items-center gap-2">
          <Plus className="h-4 w-4" /> Add Customer
        </Button>
      </div>

      <div className="relative max-w-md mb-6">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
        <Input placeholder="Search customers..." value={search} onChange={(e) => setSearch(e.target.value)} className="pl-10" />
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b border-gray-200 text-left">
              <th className="pb-3 text-sm font-medium text-gray-500">Customer</th>
              <th className="pb-3 text-sm font-medium text-gray-500">Contact</th>
              <th className="pb-3 text-sm font-medium text-gray-500">Tier</th>
              <th className="pb-3 text-sm font-medium text-gray-500">Points</th>
              <th className="pb-3 text-sm font-medium text-gray-500 text-right">Total Spent</th>
              <th className="pb-3 text-sm font-medium text-gray-500 text-right">Orders</th>
              <th className="pb-3 text-sm font-medium text-gray-500 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {filtered.map((c) => (
              <tr key={c.id} className="hover:bg-gray-50 transition-colors">
                <td className="py-4">
                  <div className="flex items-center gap-3">
                    <div className="h-8 w-8 rounded-full bg-deep-green flex items-center justify-center text-white text-sm font-medium">
                      {c.firstName[0]}{c.lastName[0]}
                    </div>
                    <div>
                      <div className="text-sm font-medium text-deep-green">{c.firstName} {c.lastName}</div>
                      <div className="text-xs text-gray-500">{c.email}</div>
                    </div>
                  </div>
                </td>
                <td className="py-4 text-sm text-gray-600">{c.phone}</td>
                <td className="py-4 text-sm">
                  <Badge variant={c.loyaltyTier === "Platinum" ? "success" : c.loyaltyTier === "Gold" ? "default" : c.loyaltyTier === "Silver" ? "warning" : "outline"} size="sm">
                    {c.loyaltyTier}
                  </Badge>
                </td>
                <td className="py-4 text-sm font-medium text-deep-green">{c.loyaltyPoints}</td>
                <td className="py-4 text-sm font-medium text-deep-green text-right">{formatCurrency(c.totalSpent)}</td>
                <td className="py-4 text-sm text-gray-600 text-right">{c.orderCount}</td>
                <td className="py-4 text-right">
                  <Button size="sm" variant="outline" onClick={() => {}}>
                    <User className="h-4 w-4 mr-1" /> Profile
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
