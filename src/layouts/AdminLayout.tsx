import { Outlet, useLocation } from "react-router-dom";
import { useState } from "react";
import {
  LayoutDashboard, ShoppingCart, Utensils, Table, Calendar, Users, Truck, Package,
  Box, Settings, Shield, BarChart3, CreditCard, Receipt, AlertCircle, HelpCircle,
  Menu, X, ChevronRight, Search, UserCircle, Bell
} from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import { cn } from "@/utils/helpers";

const adminNav = [
  { name: "Dashboard", href: "/admin", icon: LayoutDashboard },
  { name: "Orders", href: "/admin/orders", icon: ShoppingCart },
  { name: "Menu", href: "/admin/menu", icon: Utensils },
  { name: "Tables", href: "/admin/tables", icon: Table },
  { name: "Reservations", href: "/admin/reservations", icon: Calendar },
  { name: "Delivery", href: "/admin/delivery", icon: Truck },
  { name: "Customers", href: "/admin/customers", icon: Users },
  { name: "Inventory", href: "/admin/inventory", icon: Box },
  { name: "Recipes", href: "/admin/recipes", icon: Package },
  { name: "Suppliers", href: "/admin/suppliers", icon: UserCircle },
  { name: "Purchases", href: "/admin/purchases", icon: CreditCard },
  { name: "Staff", href: "/admin/staff", icon: Users },
  { name: "Roles", href: "/admin/roles", icon: Shield },
  { name: "Shifts", href: "/admin/shifts", icon: CreditCard },
  { name: "Cash Management", href: "/admin/cash-management", icon: Receipt },
  { name: "Expenses", href: "/admin/expenses", icon: AlertCircle },
  { name: "Reports", href: "/admin/reports", icon: BarChart3 },
  { name: "Audit Logs", href: "/admin/audit-logs", icon: HelpCircle },
  { name: "AI Assistant", href: "/admin/ai-assistant", icon: HelpCircle },
  { name: "Settings", href: "/admin/settings", icon: Settings },
];

export function AdminLayout() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  const isActive = (href: string) => location.pathname === href || location.pathname.startsWith(href + "/");

  const handleNavigate = (href: string) => {
    navigate(href);
    setSidebarOpen(false);
  };

  return (
    <div className="flex h-screen bg-white overflow-hidden">
      {/* Mobile overlay */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/50 md:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside
        className={cn(
          "fixed md:relative z-50 md:z-auto h-full w-64 bg-deep-green text-warm-cream flex flex-col transition-transform duration-300",
          sidebarOpen ? "translate-x-0" : "-translate-x-full md:translate-x-0"
        )}
      >
        <div className="flex items-center justify-between px-6 py-4 border-b border-deep-green/30 flex-shrink-0">
          <div className="flex items-center gap-3">
            <div className="flex shrink-0 items-center justify-center rounded-full bg-white p-1">
              <img
                src="/assets/brand/Harbor%20%26%20Hearth%20Brand%20Identity%20logo.png"
                alt="Harbor & Hearth"
                className="h-8 w-auto shrink-0 object-contain"
              />
            </div>
            <span className="text-xl font-bold tracking-tight text-warm-cream">Harbor &amp; Hearth</span>
          </div>
          <button
            onClick={() => setSidebarOpen(false)}
            className="md:hidden p-1 text-warm-cream hover:bg-deep-green/20 rounded"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <nav className="flex-1 overflow-y-auto p-4 space-y-1">
          {adminNav.map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.name}
                onClick={() => handleNavigate(item.href)}
                className={cn(
                  "flex items-center gap-3 w-full px-4 py-3 rounded-lg text-sm font-medium transition-colors",
                  isActive(item.href)
                    ? "bg-lime text-deep-green"
                    : "text-[#b9ad99] hover:bg-deep-green/20 hover:text-warm-cream"
                )}
              >
                <Icon className="h-5 w-5" />
                {item.name}
              </button>
            );
          })}
        </nav>

        <div className="flex-shrink-0 p-4 border-t border-deep-green/30">
          <div className="flex items-center gap-3 px-4 py-2">
            <div className="h-8 w-8 rounded-full bg-deep-green/20 flex items-center justify-center text-warm-cream text-xs">
              DR
            </div>
            <div className="flex-1 min-w-0">
              <div className="text-sm font-semibold text-warm-cream truncate">Daniel Reyes</div>
              <div className="text-xs text-[#b9ad99] truncate">Owner</div>
            </div>
            <button className="p-1 text-[#b9ad99] hover:text-warm-cream">
              <Settings className="h-5 w-5" />
            </button>
          </div>
        </div>
      </aside>

      {/* Main content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Mobile header */}
        <div className="md:hidden flex items-center gap-3 px-4 py-3 border-b border-deep-green/20 bg-white">
          <button
            onClick={() => setSidebarOpen(true)}
            className="p-2 text-[#4a4438] hover:text-deep-green"
            aria-label="Open sidebar"
          >
            <Menu className="h-5 w-5" />
          </button>
          <span className="text-lg font-bold text-deep-green">Harbor &amp; Hearth</span>
        </div>

        <header className="flex items-center justify-between px-8 py-5 border-b border-deep-green/20 bg-white">
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2">
              <Search className="h-4 w-4 text-[#7c7163]" />
              <input
                type="text"
                placeholder="Search..."
                className="ml-2 text-sm border-b border-[#7c7163] focus:border-deep-green py-1 outline-none w-48"
              />
            </div>
          </div>
          <div className="flex items-center gap-3">
            <button className="p-2 text-[#7c7163] hover:text-deep-green">
              <Bell className="h-5 w-5" />
            </button>
            <div className="h-8 w-8 rounded-full bg-deep-green flex items-center justify-center text-warm-cream font-bold text-sm">
              DR
            </div>
          </div>
        </header>

        <main className="flex-1 overflow-y-auto p-8">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
