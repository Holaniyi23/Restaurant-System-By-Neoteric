import { cn } from "@/utils/helpers";
import { useDemoState } from "@/app/DemoStateContext";
import { Search, Plus, CreditCard, Clock, DollarSign, RefreshCw } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { Input } from "@/components/ui/Input";
import { SHIFTS, ORDERS } from "@/data/mockData";
import { formatCurrency } from "@/utils/helpers";
import { useState } from "react";

export default function Shifts() {
  const { staff } = useDemoState();
  const [search, setSearch] = useState<string>("");

  const activeShifts = SHIFTS.filter((s) => s.status === "open");
  const completedShifts = SHIFTS.filter((s) => s.status === "closed");

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-deep-green">Shifts</h1>
          <p className="text-gray-600">Manage staff shifts and time tracking</p>
        </div>
        <Button onClick={() => {}} className="bg-deep-green text-white flex items-center gap-2">
          <Plus className="h-4 w-4" /> Open Shift
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-6">
        <Card className="p-6">
          <div className="text-xs font-medium text-gray-500 uppercase mb-1">Active Shifts</div>
          <div className="text-2xl font-bold text-deep-green">{activeShifts.length}</div>
        </Card>
        <Card className="p-6">
          <div className="text-xs font-medium text-gray-500 uppercase mb-1">Completed Today</div>
          <div className="text-2xl font-bold text-deep-green">{completedShifts.length}</div>
        </Card>
        <Card className="p-6">
          <div className="text-xs font-medium text-gray-500 uppercase mb-1">Total Hours</div>
          <div className="text-2xl font-bold text-deep-green">48h</div>
        </Card>
        <Card className="p-6">
          <div className="text-xs font-medium text-gray-500 uppercase mb-1">Pending Clock-outs</div>
          <div className="text-2xl font-bold text-deep-green">{activeShifts.length}</div>
        </Card>
      </div>

      <div className="relative max-w-md mb-6">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
        <Input placeholder="Search shifts..." value={search} onChange={(e) => setSearch(e.target.value)} className="pl-10" />
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b border-gray-200 text-left">
              <th className="pb-3 text-sm font-medium text-gray-500">Staff Member</th>
              <th className="pb-3 text-sm font-medium text-gray-500">Role</th>
              <th className="pb-3 text-sm font-medium text-gray-500">Date</th>
              <th className="pb-3 text-sm font-medium text-gray-500">Opened</th>
              <th className="pb-3 text-sm font-medium text-gray-500">Closed</th>
              <th className="pb-3 text-sm font-medium text-gray-500 text-right">Opening Float</th>
              <th className="pb-3 text-sm font-medium text-gray-500 text-right">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {SHIFTS.map((s) => (
              <tr key={s.id} className="hover:bg-gray-50 transition-colors">
                <td className="py-4 text-sm font-medium text-deep-green">{s.staffName}</td>
                <td className="py-4 text-sm text-gray-600 capitalize">{getRoleFromStaff(s.staffId, staff)}</td>
                <td className="py-4 text-sm text-gray-600">{s.date}</td>
                <td className="py-4 text-sm text-gray-600">{s.openTime}</td>
                <td className="py-4 text-sm text-gray-600">{s.closeTime || "—"}</td>
                <td className="py-4 text-sm font-medium text-deep-green text-right">{formatCurrency(s.openingFloat)}</td>
                <td className="py-4 text-sm">
                  <Badge variant={s.status === "open" ? "success" : "default"} size="sm">{s.status}</Badge>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function getRoleFromStaff(staffId: string, staff: any[]) {
  const s = staff.find((x) => x.id === staffId);
  return s ? s.role : "Unknown";
}
