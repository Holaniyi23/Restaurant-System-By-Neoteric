import { Outlet } from "react-router-dom";
import { CreditCard, Receipt, Layout, Home, LogOut } from "lucide-react";

export function PosLayout() {
  return (
    <div className="flex h-screen bg-gray-50 text-shadow overflow-hidden">
      <aside className="w-80 bg-white border-r border-gray-200 flex flex-col">
        <div className="flex items-center justify-between px-6 py-4 border-b border-gray-200 bg-navy-900 text-white">
          <div className="flex items-center gap-2">
            <div className="h-8 w-8 rounded-full bg-brand-blue flex items-center justify-center text-white font-bold text-sm">
              H
            </div>
            <span className="text-lg font-bold tracking-tight">POS</span>
          </div>
          <div className="text-xs text-gray-300">Register 1</div>
        </div>

        <nav className="flex-1 p-4 overflow-y-auto">
          <div className="space-y-1">
            <button className="flex w-full items-center gap-3 px-4 py-3 text-left bg-navy-900 text-white rounded-xl font-medium">
              <CreditCard className="h-5 w-5" /> New Order
            </button>
            <button className="flex w-full items-center gap-3 px-4 py-3 text-left text-gray-600 hover:bg-gray-100 rounded-xl font-medium transition-colors">
              <Receipt className="h-5 w-5" /> Open Tickets
            </button>
            <button className="flex w-full items-center gap-3 px-4 py-3 text-left text-gray-600 hover:bg-gray-100 rounded-xl font-medium transition-colors">
              <Layout className="h-5 w-5" /> Table Map
            </button>
          </div>
        </nav>

        <div className="p-4 border-t border-gray-200 bg-gray-50">
          <div className="px-4 py-2 flex items-center justify-between">
            <div>
              <div className="text-xs font-medium text-gray-500 uppercase">Cashier</div>
              <div className="text-sm font-medium text-gray-900">Marcus Johnson</div>
            </div>
            <button className="text-xs text-gray-500 hover:text-navy-900">
              <LogOut className="h-4 w-4" /> Sign Out
            </button>
          </div>
        </div>
      </aside>

      <main className="flex-1 overflow-y-auto bg-gray-50 p-6">
        <Outlet />
      </main>
    </div>
  );
}
