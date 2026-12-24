import { cn } from "@/utils/helpers";
import { Search, Plus, BarChart3, FileText, Clock, Filter, Box, Truck, Star, CreditCard, AlertCircle } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { Input } from "@/components/ui/Input";
import { ORDERS, DASHBOARD_STATS } from "@/data/mockData";
import { formatCurrency } from "@/utils/helpers";
import { useState } from "react";

const REPORTS = [
  { name: "Sales Report", description: "Daily, weekly, and monthly sales summary", icon: BarChart3 },
  { name: "Revenue Report", description: "Revenue breakdown by channel and payment method", icon: FileText },
  { name: "Order Report", description: "Order volume and status trends", icon: Clock },
  { name: "Product Performance", description: "Top-selling menu items and categories", icon: BarChart3 },
  { name: "Category Performance", description: "Sales by menu category", icon: BarChart3 },
  { name: "Payment Methods", description: "Breakdown of cash, card, and wallet payments", icon: FileText },
  { name: "Tax Report", description: "Tax collected by period", icon: FileText },
  { name: "Staff Performance", description: "Sales and orders by staff member", icon: Clock },
  { name: "Shift Report", description: "Shift summaries and cash variances", icon: Clock },
  { name: "Discounts", description: "Discounts and promotions applied", icon: FileText },
  { name: "Voids and Refunds", description: "Voided orders and issued refunds", icon: AlertCircle },
  { name: "Inventory Report", description: "Stock levels and valuation", icon: Box },
  { name: "Stock Wastage", description: "Wasted and spoiled inventory items", icon: AlertCircle },
  { name: "Supplier Purchases", description: "Purchase order history and totals", icon: Truck },
  { name: "Customer Loyalty", description: "Loyalty points earned and redeemed", icon: Star },
  { name: "Customer Balances", description: "Outstanding customer balances", icon: CreditCard },
  { name: "Expense Report", description: "Spending by category and period", icon: FileText },
  { name: "Profit & Loss", description: "Profit and loss overview", icon: BarChart3 },
];

export default function Reports() {
  const [search, setSearch] = useState<string>("");
  const [dateRange, setDateRange] = useState<string>("last_30_days");

  const filtered = REPORTS.filter((r) =>
    r.name.toLowerCase().includes(search.toLowerCase()) ||
    r.description.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-deep-green">Reports & Analytics</h1>
          <p className="text-gray-600">View business reports and export data</p>
        </div>
        <div className="flex gap-2">
          <select value={dateRange} onChange={(e) => setDateRange(e.target.value)} className="pl-4 pr-10 py-2 rounded-lg border border-gray-300 bg-white text-sm">
            <option value="last_30_days">Last 30 Days</option>
            <option value="last_7_days">Last 7 Days</option>
            <option value="this_month">This Month</option>
            <option value="this_year">This Year</option>
            <option value="custom">Custom Range</option>
          </select>
          <Button onClick={() => {}} className="bg-deep-green text-white flex items-center gap-2">
            <BarChart3 className="h-4 w-4" /> Export Report
          </Button>
        </div>
      </div>

      <div className="relative max-w-md mb-6">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
        <Input placeholder="Search reports..." value={search} onChange={(e) => setSearch(e.target.value)} className="pl-10" />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {filtered.map((report) => (
          <Card key={report.name} className="p-5 hover:shadow-md transition-shadow cursor-pointer group">
            <div className="flex items-center justify-between mb-3">
              <div className="w-10 h-10 rounded-lg bg-blue-50 flex items-center justify-center text-blue-600 group-hover:bg-blue-100 transition-colors">
                <report.icon className="h-5 w-5" />
              </div>
              <Badge variant="outline" size="sm">Prototype</Badge>
            </div>
            <h3 className="text-lg font-bold text-deep-green mb-1">{report.name}</h3>
            <p className="text-sm text-gray-600">{report.description}</p>
            <div className="mt-4 pt-4 border-t border-gray-100 flex items-center justify-between">
              <span className="text-xs font-medium text-gray-500 uppercase">View Report</span>
              <span className="text-xs font-medium text-deep-green">→</span>
            </div>
          </Card>
        ))}
      </div>

      <div className="mt-8 p-6 bg-gray-50 rounded-xl border border-gray-200">
        <h3 className="text-lg font-bold text-deep-green mb-4">Quick Stats (Today)</h3>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div>
            <div className="text-xs font-medium text-gray-500 uppercase mb-1">Sales</div>
            <div className="text-xl font-bold text-deep-green">{formatCurrency(DASHBOARD_STATS.todaySales)}</div>
          </div>
          <div>
            <div className="text-xs font-medium text-gray-500 uppercase mb-1">Orders</div>
            <div className="text-xl font-bold text-deep-green">{DASHBOARD_STATS.totalOrders}</div>
          </div>
          <div>
            <div className="text-xs font-medium text-gray-500 uppercase mb-1">Avg Order</div>
            <div className="text-xl font-bold text-deep-green">{formatCurrency(DASHBOARD_STATS.averageOrderValue)}</div>
          </div>
          <div>
            <div className="text-xs font-medium text-gray-500 uppercase mb-1">Completed</div>
            <div className="text-xl font-bold text-deep-green">{DASHBOARD_STATS.completedOrders}</div>
          </div>
        </div>
        <div className="mt-6">
          <Button className="w-full" onClick={() => {}}>
            Generate Custom Report
          </Button>
        </div>
      </div>
    </div>
  );
}
