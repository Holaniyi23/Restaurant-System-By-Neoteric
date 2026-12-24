import { cn } from "@/utils/helpers";
import { useState } from "react";
import { useDemoState } from "@/app/DemoStateContext";
import { Search, Plus, Calendar, User, Clock, CheckCircle2, X, Eye } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { Input } from "@/components/ui/Input";

export default function Reservations() {
  const { reservations, createReservation } = useDemoState();
  const [search, setSearch] = useState<string>("");
  const [statusFilter, setStatusFilter] = useState<string>("all");

  const filtered = reservations.filter((r) => {
    const matchStatus = statusFilter === "all" || r.status === statusFilter;
    const matchSearch = search === "" ||
      r.customerName.toLowerCase().includes(search.toLowerCase()) ||
      r.customerPhone.toLowerCase().includes(search.toLowerCase());
    return matchStatus && matchSearch;
  });

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-deep-green">Reservations</h1>
          <p className="text-gray-600">Manage table reservations and bookings</p>
        </div>
        <Button onClick={() => {}} className="bg-deep-green text-white flex items-center gap-2">
          <Plus className="h-4 w-4" /> New Reservation
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
          <Input placeholder="Search reservations..." value={search} onChange={(e) => setSearch(e.target.value)} className="pl-10" />
        </div>
        <select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)} className="w-full pl-4 py-2 rounded-lg border border-gray-300 bg-white text-sm">
          <option value="all">All Statuses</option>
          <option value="pending">Pending</option>
          <option value="confirmed">Confirmed</option>
          <option value="seated">Seated</option>
          <option value="completed">Completed</option>
          <option value="cancelled">Cancelled</option>
        </select>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b border-gray-200 text-left">
              <th className="pb-3 text-sm font-medium text-gray-500">Customer</th>
              <th className="pb-3 text-sm font-medium text-gray-500">Date & Time</th>
              <th className="pb-3 text-sm font-medium text-gray-500">Party</th>
              <th className="pb-3 text-sm font-medium text-gray-500">Table</th>
              <th className="pb-3 text-sm font-medium text-gray-500">Status</th>
              <th className="pb-3 text-sm font-medium text-gray-500 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {filtered.length === 0 ? (
              <tr><td colSpan={6} className="text-center py-12 text-gray-500">No reservations found.</td></tr>
            ) : (
              filtered.map((res) => (
                <tr key={res.id} className="hover:bg-gray-50 transition-colors">
                  <td className="py-4 text-sm font-medium text-deep-green">{res.customerName}</td>
                  <td className="py-4 text-sm text-gray-600">{res.date} at {res.time}</td>
                  <td className="py-4 text-sm text-gray-600">{res.partySize} guests</td>
                  <td className="py-4 text-sm text-gray-600">{res.tableNumber || "Unassigned"}</td>
                  <td className="py-4 text-sm">
                    <Badge variant={res.status === "confirmed" ? "success" : res.status === "pending" ? "warning" : res.status === "cancelled" ? "destructive" : "default"} size="sm">{res.status}</Badge>
                  </td>
                  <td className="py-4 text-right">
                    <Button size="sm" variant="outline" onClick={() => {}}>
                      <Eye className="h-4 w-4 mr-1" /> View
                    </Button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      <div className="mt-8">
        <h3 className="text-lg font-bold text-deep-green mb-4">Reservation Calendar</h3>
        <div className="grid grid-cols-7 gap-1 p-4 bg-gray-50 rounded-xl border border-gray-200">
          {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map((day) => (
            <div key={day} className="text-center text-sm font-medium text-gray-500">{day}</div>
          ))}
          {Array.from({ length: 28 }).map((_, i) => (
            <div key={i} className={cn(
              "h-10 rounded-lg flex items-center justify-center text-sm cursor-pointer transition-colors",
              i === 20 ? "bg-lime text-white" : "bg-white border border-gray-200 text-gray-600 hover:bg-gray-100"
            )}>
              {i === 20 ? "21" : i + 1}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
