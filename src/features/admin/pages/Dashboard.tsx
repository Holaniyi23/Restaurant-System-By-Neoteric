import { cn, formatCurrency } from "@/utils/helpers";
import { useDemoState } from "@/app/DemoStateContext";
import {
  BarChart3, CreditCard, ShoppingCart, Clock, AlertTriangle, Users, TrendingUp, DollarSign
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { DASHBOARD_STATS, SALES_TREND, POPULAR_ITEMS, ORDER_TYPE_BREAKDOWN, ORDERS, INVENTORY } from "@/data/mockData";

export default function Dashboard() {
  const { orders, tables, inventory } = useDemoState();

  const activeOrders = orders.filter((o) => o.status !== "completed" && o.status !== "cancelled").length;
  const completedOrders = orders.filter((o) => o.status === "completed").length;
  const lowStockItems = inventory.filter((i) => i.isLowStock);

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-deep-green">Dashboard</h1>
          <p className="text-gray-600">Overview of restaurant operations for today</p>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-sm font-medium text-gray-500">Today</span>
          <div className="h-8 w-8 rounded-full bg-deep-green flex items-center justify-center text-white text-xs">
            21
          </div>
        </div>
      </div>

      {/* Stats Overview */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-4">
        <StatCard
          title="Today's Sales"
          value={formatCurrency(DASHBOARD_STATS.todaySales)}
          icon={DollarSign}
          color="text-blue-600"
          bg="bg-blue-50"
          change="+12% vs yesterday"
        />
        <StatCard
          title="Total Orders"
          value={DASHBOARD_STATS.totalOrders.toString()}
          icon={ShoppingCart}
          color="text-purple-600"
          bg="bg-purple-50"
          change="+8% vs yesterday"
        />
        <StatCard
          title="Avg Order Value"
          value={formatCurrency(DASHBOARD_STATS.averageOrderValue)}
          icon={CreditCard}
          color="text-green-600"
          bg="bg-green-50"
          change="+5% vs yesterday"
        />
        <StatCard
          title="Active Orders"
          value={activeOrders.toString()}
          icon={Clock}
          color="text-orange-600"
          bg="bg-orange-50"
          change="3 awaiting kitchen"
        />
        <StatCard
          title="Completed Orders"
          value={completedOrders.toString()}
          icon={CheckIcon}
          color="text-green-600"
          bg="bg-green-50"
          change=""
        />
        <StatCard
          title="Low Stock Items"
          value={lowStockItems.length.toString()}
          icon={AlertTriangle}
          color="text-red-600"
          bg="bg-red-50"
          change={lowStockItems.length > 0 ? "Needs attention" : "All stocked"}
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Sales Chart */}
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Sales Trends</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-64 w-full">
              <SalesChart data={SALES_TREND} />
            </div>
          </CardContent>
        </Card>

        {/* Popular Items */}
        <Card>
          <CardHeader>
            <CardTitle>Popular Menu Items</CardTitle>
          </CardHeader>
          <CardContent className="p-4">
            <div className="space-y-4">
              {POPULAR_ITEMS.map((item, idx) => (
                <div key={item.name} className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <span className="text-sm font-medium text-gray-500">{idx + 1}</span>
                    <div>
                      <div className="text-sm font-medium text-deep-green">{item.name}</div>
                      <div className="text-xs text-gray-500">{item.sales} orders</div>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-sm font-medium text-deep-green">{formatCurrency(item.revenue)}</div>
                    <div className="text-xs text-gray-400">${(item.revenue / DASHBOARD_STATS.todaySales * 100).toFixed(1)}% of sales</div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Order Type Breakdown */}
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Order Type Breakdown</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-64 w-full">
              <OrderTypeChart data={ORDER_TYPE_BREAKDOWN} />
            </div>
          </CardContent>
        </Card>

        {/* Recent Orders */}
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle>Recent Orders</CardTitle>
              <a href="#" className="text-sm text-deep-green hover:underline">View All</a>
            </div>
          </CardHeader>
          <CardContent className="p-4">
            <div className="space-y-4">
              {ORDERS.slice(0, 5).map((order) => (
                <div key={order.id} className="flex items-center justify-between p-3 rounded-lg bg-gray-50">
                  <div className="flex items-center gap-3">
                    <span className="w-6 h-6 rounded-full bg-gray-200 flex items-center justify-center text-xs font-medium">
                      #{order.orderNumber.slice(-3)}
                    </span>
                    <div>
                      <div className="text-sm font-medium text-deep-green">{order.customerName}</div>
                      <div className="text-xs text-gray-500 capitalize">{order.type.replace("_", " ")}</div>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <Badge variant={getStatusVariant(order.status)}>{order.status}</Badge>
                    <span className="text-sm font-medium text-deep-green">{formatCurrency(order.total)}</span>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Low Stock Alerts */}
        <Card>
          <CardHeader>
            <CardTitle>Low Stock Alerts</CardTitle>
          </CardHeader>
          <CardContent className="p-4">
            {lowStockItems.length > 0 ? (
              <div className="space-y-3">
                {lowStockItems.map((item) => (
                  <div key={item.id} className="flex items-center justify-between p-2 rounded-lg bg-red-50">
                    <div>
                      <div className="text-sm font-medium text-deep-green">{item.name}</div>
                      <div className="text-xs text-gray-500">{item.currentStock} {item.unit} left</div>
                    </div>
                    <span className="text-xs font-bold text-red-600 bg-red-100 px-2 py-1 rounded">
                      LOW STOCK
                    </span>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-8 text-gray-500">
                <AlertTriangle className="h-6 w-6 mx-auto mb-2" />
                <p>All inventory items are properly stocked.</p>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

function StatCard({ title, value, icon: Icon, color, bg, change }: {
  title: string;
  value: string;
  icon: any;
  color: string;
  bg: string;
  change: string;
}) {
  return (
    <Card className="p-4">
      <div className="flex items-center justify-between">
        <div>
          <div className="text-xs font-medium text-gray-500 uppercase mb-1">{title}</div>
          <div className="text-2xl font-bold text-deep-green">{value}</div>
        </div>
        <div className={cn("p-2 rounded-lg", bg)}>
          <Icon className={cn("h-5 w-5", color)} />
        </div>
      </div>
      {change && (
        <div className="mt-3">
          <div className="text-xs text-green-600 font-medium">{change}</div>
        </div>
      )}
    </Card>
  );
}

function CheckIcon({ className }: { className?: string }) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <polyline points="20 6 9 17 4 12" />
    </svg>
  );
}

function getStatusVariant(status: string) {
  switch (status) {
    case "completed": return "success";
    case "preparing": return "warning";
    case "received": return "default";
    default: return "default";
  }
}

function SalesChart({ data }: { data: any[] }) {
  const maxSales = Math.max(...data.map((d) => d.sales));
  return (
    <div className="flex items-end h-full gap-2 p-4">
      {data.map((point) => {
        const height = (point.sales / maxSales) * 100;
        return (
          <div key={point.date} className="flex flex-col items-center gap-2 w-full">
            <div className={cn("w-full rounded-t-lg transition-all duration-500", height > 60 ? "bg-lime" : "bg-gray-200")} style={{ height: `${height}%` }} />
            <span className="text-xs text-gray-500">{point.date}</span>
            <span className="text-xs font-medium text-deep-green">${point.sales}</span>
          </div>
        );
      })}
    </div>
  );
}

function OrderTypeChart({ data }: { data: any[] }) {
  const total = data.reduce((sum, d) => sum + d.count, 0);
  return (
    <div className="p-4">
      {data.map((item) => {
        const pct = total > 0 ? (item.count / total) * 100 : 0;
        return (
          <div key={item.type} className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <div className={cn("w-8 h-8 rounded-full flex items-center justify-center text-xs font-medium", "bg-gray-100 text-gray-600")}>
                {item.type.charAt(0)}
              </div>
              <span className="text-sm font-medium text-deep-green">{item.type}</span>
            </div>
            <div className="flex-1 h-1.5 bg-gray-200 rounded mx-4 overflow-hidden">
              <div className="h-full bg-lime" style={{ width: `${pct}%` }} />
            </div>
            <span className="text-sm font-medium text-deep-green text-right w-16">
              {item.count} ({pct.toFixed(0)}%)
            </span>
          </div>
        );
      })}
    </div>
  );
}
