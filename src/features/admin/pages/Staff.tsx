import { cn } from "@/utils/helpers";
import { useDemoState } from "@/app/DemoStateContext";
import { Search, Plus, User, Clock, CreditCard } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { Input } from "@/components/ui/Input";
import { STAFF } from "@/data/mockData";
import { formatCurrency } from "@/utils/helpers";
import { useState } from "react";

export default function Staff() {
  const { staff } = useDemoState();
  const [search, setSearch] = useState<string>("");

  const filtered = staff.filter((s) =>
    s.firstName.toLowerCase().includes(search.toLowerCase()) ||
    s.lastName.toLowerCase().includes(search.toLowerCase()) ||
    s.role.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-deep-green">Staff Management</h1>
          <p className="text-gray-600">Manage staff directory, roles, and schedules</p>
        </div>
        <Button onClick={() => {}} className="bg-deep-green text-white flex items-center gap-2">
          <Plus className="h-4 w-4" /> Add Staff Member
        </Button>
      </div>

      <div className="relative max-w-md mb-6">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
        <Input placeholder="Search staff..." value={search} onChange={(e) => setSearch(e.target.value)} className="pl-10" />
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b border-gray-200 text-left">
              <th className="pb-3 text-sm font-medium text-gray-500">Staff Member</th>
              <th className="pb-3 text-sm font-medium text-gray-500">Role</th>
              <th className="pb-3 text-sm font-medium text-gray-500">Contact</th>
              <th className="pb-3 text-sm font-medium text-gray-500">Status</th>
              <th className="pb-3 text-sm font-medium text-gray-500 text-right">Hourly Rate</th>
              <th className="pb-3 text-sm font-medium text-gray-500 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {filtered.map((s) => (
              <tr key={s.id} className="hover:bg-gray-50 transition-colors">
                <td className="py-4">
                  <div className="flex items-center gap-3">
                    <div className="h-8 w-8 rounded-full bg-gray-200 flex items-center justify-center text-sm font-medium text-gray-600">
                      {s.firstName[0]}{s.lastName[0]}
                    </div>
                    <div>
                      <div className="text-sm font-medium text-deep-green">{s.firstName} {s.lastName}</div>
                      <div className="text-xs text-gray-500">{s.email}</div>
                    </div>
                  </div>
                </td>
                <td className="py-4 text-sm text-gray-600 capitalize">{s.role}</td>
                <td className="py-4 text-sm text-gray-600">{s.phone}</td>
                <td className="py-4 text-sm">
                  <Badge variant={s.clockedIn ? "success" : "outline"} size="sm">
                    {s.clockedIn ? "Clocked In" : "Off Duty"}
                  </Badge>
                </td>
                <td className="py-4 text-sm font-medium text-deep-green text-right">{formatCurrency(s.hourlyRate)}/hr</td>
                <td className="py-4 text-right">
                  <Button size="sm" variant="outline" onClick={() => {}}>
                    <User className="h-4 w-4 mr-1" /> Profile
                  </Button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
