import { cn } from "@/utils/helpers";
import { useDemoState } from "@/app/DemoStateContext";
import { Search, Plus, User, Truck, Phone, Mail } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { Input } from "@/components/ui/Input";
import { formatCurrency } from "@/utils/helpers";
import { SUPPLIERS } from "@/data/mockData";
import { useState } from "react";

export default function Suppliers() {
  const { suppliers } = useDemoState();
  const [search, setSearch] = useState<string>("");

  const filtered = suppliers.filter((s) =>
    s.name.toLowerCase().includes(search.toLowerCase()) ||
    s.category.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-deep-green">Supplier Management</h1>
          <p className="text-gray-600">Manage suppliers and purchasing relationships</p>
        </div>
        <Button onClick={() => {}} className="bg-deep-green text-white flex items-center gap-2">
          <Plus className="h-4 w-4" /> Add Supplier
        </Button>
      </div>

      <div className="relative max-w-md mb-6">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
        <Input placeholder="Search suppliers..." value={search} onChange={(e) => setSearch(e.target.value)} className="pl-10" />
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b border-gray-200 text-left">
              <th className="pb-3 text-sm font-medium text-gray-500">Supplier</th>
              <th className="pb-3 text-sm font-medium text-gray-500">Category</th>
              <th className="pb-3 text-sm font-medium text-gray-500">Contact</th>
              <th className="pb-3 text-sm font-medium text-gray-500">Phone</th>
              <th className="pb-3 text-sm font-medium text-gray-500 text-right">Total Purchases</th>
              <th className="pb-3 text-sm font-medium text-gray-500 text-right">Last Order</th>
              <th className="pb-3 text-sm font-medium text-gray-500 text-right">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {filtered.map((s) => (
              <tr key={s.id} className="hover:bg-gray-50 transition-colors">
                <td className="py-4 text-sm font-medium text-deep-green">{s.name}</td>
                <td className="py-4 text-sm text-gray-600">{s.category}</td>
                <td className="py-4 text-sm text-gray-600">{s.contactName}</td>
                <td className="py-4 text-sm text-gray-600">{s.phone}</td>
                <td className="py-4 text-sm font-medium text-deep-green text-right">{formatCurrency(s.totalPurchases)}</td>
                <td className="py-4 text-sm text-gray-600 text-right">{s.lastOrderAt ? new Date(s.lastOrderAt).toLocaleDateString() : "—"}</td>
                <td className="py-4 text-sm text-right">
                  <Badge variant="success" size="sm">Active</Badge>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
