import { Outlet } from "react-router-dom";
import { Clock, LogOut } from "lucide-react";

export function KitchenLayout() {
  return (
    <div className="flex h-screen bg-[#0a1f10] text-white overflow-hidden">
      <header className="h-16 border-b border-deep-green/40 bg-deep-green/90 flex items-center justify-between px-8 z-20">
        <div className="flex items-center gap-3">
          <div className="flex shrink-0 items-center justify-center rounded-full bg-white p-1">
            <img
              src="/assets/brand/Harbor%20%26%20Hearth%20Brand%20Identity%20logo.png"
              alt="Harbor & Hearth"
              className="h-8 w-auto shrink-0 object-contain"
            />
          </div>
          <div>
            <div className="text-lg font-bold tracking-tight text-white">Kitchen Display</div>
            <div className="text-sm text-[#b9ad99]">Harbor &amp; Hearth — Kitchen Station</div>
          </div>
        </div>
        <div className="flex items-center gap-4 text-sm text-[#b9ad99]">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-lime animate-pulse" /> <span>Online</span>
          </div>
          <button className="text-[#b9ad99] hover:text-white flex items-center gap-2">
            <LogOut className="h-4 w-4" /> Exit
          </button>
        </div>
      </header>

      <main className="flex-1 overflow-y-auto p-6 bg-[#0a1f10]">
        <Outlet />
      </main>
    </div>
  );
}
