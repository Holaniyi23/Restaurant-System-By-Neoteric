import { Outlet } from "react-router-dom";
import { CreditCard, Receipt, Layout, Home, LogOut } from "lucide-react";

export function PosLayout() {
  return (
    <div className="flex h-screen bg-white overflow-hidden">
      <aside className="w-80 bg-white border-r border-deep-green/20 flex flex-col">
        <div className="flex items-center justify-between px-6 py-4 border-b border-deep-green/20 bg-deep-green text-warm-cream">
          <div className="flex items-center gap-3">
            <div className="flex shrink-0 items-center justify-center rounded-full bg-white p-1">
              <img
                src="/assets/brand/Harbor%20%26%20Hearth%20Brand%20Identity%20logo.png"
                alt="Harbor & Hearth"
                className="h-8 w-auto shrink-0 object-contain"
              />
            </div>
            <span className="text-lg font-bold tracking-tight text-warm-cream">Harbor &amp; Hearth</span>
          </div>
          <div className="text-xs text-[#b9ad99]">Register 1</div>
        </div>

        <nav className="flex-1 p-4 overflow-y-auto">
          <div className="space-y-1">
            <button className="flex w-full items-center gap-3 px-4 py-3 text-left bg-lime text-deep-green rounded-xl font-medium">
              <CreditCard className="h-5 w-5" /> New Order
            </button>
            <button className="flex w-full items-center gap-3 px-4 py-3 text-left text-[#4a4438] hover:bg-deep-green/10 hover:text-deep-green rounded-xl font-medium transition-colors">
              <Receipt className="h-5 w-5" /> Open Tickets
            </button>
            <button className="flex w-full items-center gap-3 px-4 py-3 text-left text-[#4a4438] hover:bg-deep-green/10 hover:text-deep-green rounded-xl font-medium transition-colors">
              <Layout className="h-5 w-5" /> Table Map
            </button>
          </div>
        </nav>

        <div className="p-4 border-t border-deep-green/20 bg-white">
          <div className="px-4 py-2 flex items-center justify-between">
            <div>
              <div className="text-xs font-medium text-[#7c7163] uppercase">Cashier</div>
              <div className="text-sm font-medium text-[#1a1814]">Marcus Johnson</div>
            </div>
            <button className="text-xs text-[#7c7163] hover:text-deep-green">
              <LogOut className="h-4 w-4" /> Sign Out
            </button>
          </div>
        </div>
      </aside>

      <main className="flex-1 overflow-y-auto bg-white p-6">
        <Outlet />
      </main>
    </div>
  );
}
