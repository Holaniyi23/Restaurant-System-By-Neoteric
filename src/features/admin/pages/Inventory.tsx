import { cn } from "@/utils/helpers";
import { useDemoState } from "@/app/DemoStateContext";
import { Search, Plus, Box, AlertTriangle, Edit2 } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { Input } from "@/components/ui/Input";
import { INVENTORY } from "@/data/mockData";
import { formatCurrency } from "@/utils/helpers";
import { useState } from "react";

export default function Inventory() {
  const { inventory, adjustInventory } = useDemoState();
  const [search, setSearch] = useState<string>("");

  const filtered = inventory.filter((i) =>
    i.name.toLowerCase().includes(search.toLowerCase()) ||
    i.category.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-deep-green">Inventory Management</h1>
          <p className="text-gray-600">Track stock levels and supplier inventory</p>
        </div>
        <Button onClick={() => {}} className="bg-deep-green text-white flex items-center gap-2">
          <Plus className="h-4 w-4" /> Add Item
        </Button>
      </div>

      <div className="relative max-w-md mb-6">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
        <Input placeholder="Search inventory..." value={search} onChange={(e) => setSearch(e.target.value)} className="pl-10" />
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b border-gray-200 text-left">
              <th className="pb-3 text-sm font-medium text-gray-500">Item</th>
              <th className="pb-3 text-sm font-medium text-gray-500">Category</th>
              <th className="pb-3 text-sm font-medium text-gray-500 text-center">Current Stock</th>
              <th className="pb-3 text-sm font-medium text-gray-500 text-center">Unit</th>
              <th className="pb-3 text-sm font-medium text-gray-500 text-center">Unit Cost</th>
              <th className="pb-3 text-sm font-medium text-gray-500 text-center">Threshold</th>
              <th className="pb-3 text-sm font-medium text-gray-500">Status</th>
              <th className="pb-3 text-sm font-medium text-gray-500 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {filtered.map((item) => (
              <tr key={item.id} className={cn("hover:bg-gray-50 transition-colors", item.isLowStock ? "bg-red-50" : "")}>
                <td className="py-4 text-sm font-medium text-deep-green">{item.name}</td>
                <td className="py-4 text-sm text-gray-600">{item.category}</td>
                <td className={cn("py-4 text-sm text-center font-medium", item.isLowStock ? "text-red-600" : "text-gray-900")}>
                  {item.currentStock}
                </td>
                <td className="py-4 text-sm text-center text-gray-600">{item.unit}</td>
                <td className="py-4 text-sm text-center text-gray-600">{formatCurrency(item.unitCost)}</td>
                <td className="py-4 text-sm text-center text-gray-600">{item.threshold}</td>
                <td className="py-4 text-sm">
                  <Badge variant={item.isLowStock ? "destructive" : "success"} size="sm">
                    {item.isLowStock ? "Low Stock" : "OK"}
                  </Badge>
                </td>
                <td className="py-4 text-right">
                  <Button size="sm" onClick={() => {}} variant="outline">
                    <Edit2 className="h-4 w-4" />
                  </Button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="mt-8 p-6 bg-gray-50 rounded-xl border border-gray-200">
        <h3 className="text-lg font-bold text-deep-green mb-4">Quick Stock Adjustment</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div>
            <label className="block text-xs font-medium text-gray-500 uppercase mb-1">Item</label>
            <select className="w-full py-2 px-3 rounded-lg border border-gray-300 bg-white text-sm">
              {filtered.map((i) => (
                <option key={i.id} value={i.id}>{i.name}</option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-xs font-medium text-gray-500 uppercase mb-1">New Quantity</label>
            <Input type="number" className="w-full py-2 px-3 rounded-lg border border-gray-300" />
          </div>
          <Button className="w-full bg-deep-green text-white">Adjust Stock</Button>
        </div>
      </div>
    </div>
  );
}
