import { cn } from "@/utils/helpers";
import { useDemoState } from "@/app/DemoStateContext";
import { Search, Plus, CreditCard, FileText, Clock, AlertCircle } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { Input } from "@/components/ui/Input";
import { EXPENSES } from "@/data/mockData";
import { formatCurrency } from "@/utils/helpers";
import { useState } from "react";

export default function Expenses() {
  const [search, setSearch] = useState<string>("");
  const [categoryFilter, setCategoryFilter] = useState<string>("all");

  const filtered = EXPENSES.filter((e) => {
    const matchCategory = categoryFilter === "all" || e.category === categoryFilter;
    const matchSearch = search === "" || e.description.toLowerCase().includes(search.toLowerCase());
    return matchCategory && matchSearch;
  });

  const total = filtered.reduce((s, e) => s + e.amount, 0);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-deep-green">Expenses</h1>
          <p className="text-gray-600">Track restaurant expenses and spending</p>
        </div>
        <Button onClick={() => {}} className="bg-deep-green text-white flex items-center gap-2">
          <Plus className="h-4 w-4" /> Add Expense
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-6">
        <Card className="p-6">
          <div className="text-xs font-medium text-gray-500 uppercase mb-1">Total This Month</div>
          <div className="text-2xl font-bold text-deep-green">{formatCurrency(total)}</div>
        </Card>
        <Card className="p-6">
          <div className="text-xs font-medium text-gray-500 uppercase mb-1">Expense Count</div>
          <div className="text-2xl font-bold text-deep-green">{filtered.length}</div>
        </Card>
        <Card className="p-6">
          <div className="text-xs font-medium text-gray-500 uppercase mb-1">Average Expense</div>
          <div className="text-2xl font-bold text-deep-green">{filtered.length > 0 ? formatCurrency(total / filtered.length) : "$0.00"}</div>
        </Card>
        <Card className="p-6">
          <div className="text-xs font-medium text-gray-500 uppercase mb-1">Categories</div>
          <div className="text-2xl font-bold text-deep-green">4</div>
        </Card>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
          <Input placeholder="Search expenses..." value={search} onChange={(e) => setSearch(e.target.value)} className="pl-10" />
        </div>
        <select value={categoryFilter} onChange={(e) => setCategoryFilter(e.target.value)} className="w-full pl-4 py-2 rounded-lg border border-gray-300 bg-white text-sm">
          <option value="all">All Categories</option>
          <option value="Utilities">Utilities</option>
          <option value="Rent">Rent</option>
          <option value="Marketing">Marketing</option>
          <option value="Supplies">Supplies</option>
        </select>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b border-gray-200 text-left">
              <th className="pb-3 text-sm font-medium text-gray-500">Date</th>
              <th className="pb-3 text-sm font-medium text-gray-500">Category</th>
              <th className="pb-3 text-sm font-medium text-gray-500">Description</th>
              <th className="pb-3 text-sm font-medium text-gray-500 text-right">Amount</th>
              <th className="pb-3 text-sm font-medium text-gray-500">Payment Method</th>
              <th className="pb-3 text-sm font-medium text-gray-500 text-right">Staff</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {filtered.map((e) => (
              <tr key={e.id} className="hover:bg-gray-50 transition-colors">
                <td className="py-4 text-sm text-gray-600">{e.date}</td>
                <td className="py-4 text-sm text-gray-600">{e.category}</td>
                <td className="py-4 text-sm font-medium text-deep-green">{e.description}</td>
                <td className="py-4 text-sm font-medium text-deep-green text-right">-{formatCurrency(e.amount)}</td>
                <td className="py-4 text-sm text-gray-600 capitalize">{e.paymentMethod}</td>
                <td className="py-4 text-sm text-gray-600 text-right">{e.staffName}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="mt-8 p-6 bg-gray-50 rounded-xl border border-gray-200">
        <h3 className="text-lg font-bold text-deep-green mb-4">Expense Summary by Category</h3>
        <div className="space-y-3">
          {["Utilities", "Rent", "Marketing", "Supplies"].map((cat) => {
            const catTotal = EXPENSES.filter((e) => e.category === cat).reduce((s, e) => s + e.amount, 0);
            const pct = total > 0 ? (catTotal / total) * 100 : 0;
            return (
              <div key={cat} className="flex items-center justify-between p-2">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-full flex items-center justify-center text-xs font-medium bg-gray-100 text-gray-600">
                    {cat.charAt(0)}
                  </div>
                  <span className="text-sm text-gray-600">{cat}</span>
                </div>
                <div className="flex-1 h-1.5 bg-gray-200 rounded mx-4 overflow-hidden">
                  <div className="h-full bg-lime" style={{ width: `${pct}%` }} />
                </div>
                <span className="text-sm font-medium text-deep-green text-right w-20">{formatCurrency(catTotal)}</span>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
