import { cn } from "@/utils/helpers";
import { useDemoState } from "@/app/DemoStateContext";
import { Search, Plus, Receipt, DollarSign, Clock, CreditCard } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { Input } from "@/components/ui/Input";
import { ORDERS, SHIFTS } from "@/data/mockData";
import { formatCurrency } from "@/utils/helpers";
import { useState } from "react";

export default function CashManagement() {
  const { orders } = useDemoState();
  const [search, setSearch] = useState<string>("");

  const todayOrders = orders.filter((o) => o.createdAt.startsWith("2026-12-21"));
  const expectedCash = todayOrders.reduce((s, o) => s + o.total, 0);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-deep-green">Cash Management</h1>
          <p className="text-gray-600">Track cash drawers, floats, and shift summaries</p>
        </div>
        <div className="flex gap-2">
          <Button onClick={() => {}} variant="outline">Open Register</Button>
          <Button onClick={() => {}} className="bg-deep-green text-white flex items-center gap-2">
            <Plus className="h-4 w-4" /> Cash Out
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-6">
        <Card className="p-6">
          <div className="text-xs font-medium text-gray-500 uppercase mb-1">Register Status</div>
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-green-500" />
            <span className="text-sm font-medium text-green-700">Register 1 - Open</span>
          </div>
        </Card>
        <Card className="p-6">
          <div className="text-xs font-medium text-gray-500 uppercase mb-1">Opening Float</div>
          <div className="text-2xl font-bold text-deep-green">{formatCurrency(550.00)}</div>
        </Card>
        <Card className="p-6">
          <div className="text-xs font-medium text-gray-500 uppercase mb-1">Expected Cash</div>
          <div className="text-2xl font-bold text-deep-green">{formatCurrency(expectedCash)}</div>
        </Card>
        <Card className="p-6">
          <div className="text-xs font-medium text-gray-500 uppercase mb-1">Cash Variance</div>
          <div className="text-2xl font-bold text-green-600">$0.00</div>
        </Card>
      </div>

      <div className="relative max-w-md mb-6">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
        <Input placeholder="Search transactions..." value={search} onChange={(e) => setSearch(e.target.value)} className="pl-10" />
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b border-gray-200 text-left">
              <th className="pb-3 text-sm font-medium text-gray-500">Transaction</th>
              <th className="pb-3 text-sm font-medium text-gray-500">Order #</th>
              <th className="pb-3 text-sm font-medium text-gray-500">Type</th>
              <th className="pb-3 text-sm font-medium text-gray-500 text-right">Amount</th>
              <th className="pb-3 text-sm font-medium text-gray-500">Staff</th>
              <th className="pb-3 text-sm font-medium text-gray-500">Time</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {todayOrders.map((o) => (
              <tr key={o.id} className="hover:bg-gray-50 transition-colors">
                <td className="py-4 text-sm font-medium text-deep-green">Sale</td>
                <td className="py-4 text-sm text-gray-600">#{o.orderNumber}</td>
                <td className="py-4 text-sm text-gray-600 capitalize">{o.paymentMethod}</td>
                <td className="py-4 text-sm font-medium text-deep-green text-right">{formatCurrency(o.total)}</td>
                <td className="py-4 text-sm text-gray-600">{o.staffName}</td>
                <td className="py-4 text-sm text-gray-500">{new Date(o.createdAt).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="mt-8 p-6 bg-gray-50 rounded-xl border border-gray-200">
        <h3 className="text-lg font-bold text-deep-green mb-4">Shift Reports</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <div className="text-sm font-medium text-gray-500 uppercase mb-2">X-Report (Current Shift)</div>
            <div className="space-y-2">
              <div className="flex justify-between text-sm"><span>Gross Sales</span><span className="font-medium">{formatCurrency(expectedCash)}</span></div>
              <div className="flex justify-between text-sm"><span>Cash Sales</span><span className="font-medium">{formatCurrency(expectedCash * 0.6)}</span></div>
              <div className="flex justify-between text-sm"><span>Card Sales</span><span className="font-medium">{formatCurrency(expectedCash * 0.4)}</span></div>
            </div>
          </div>
          <div>
            <div className="text-sm font-medium text-gray-500 uppercase mb-2">Z-Report (Last Closed Shift)</div>
            <div className="space-y-2">
              <div className="flex justify-between text-sm"><span>Gross Sales</span><span className="font-medium">{formatCurrency(1240.50)}</span></div>
              <div className="flex justify-between text-sm"><span>Cash Variance</span><span className="font-medium text-red-600">+$5.00</span></div>
              <div className="flex justify-between text-sm"><span>Transactions</span><span className="font-medium">42</span></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
