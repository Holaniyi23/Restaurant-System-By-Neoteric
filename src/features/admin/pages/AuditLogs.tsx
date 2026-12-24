import { cn } from "@/utils/helpers";
import { useDemoState } from "@/app/DemoStateContext";
import { Search, Filter, FileText, Clock, User, AlertCircle } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { Input } from "@/components/ui/Input";
import { AUDIT_LOGS } from "@/data/mockData";
import { formatDateTime } from "@/utils/helpers";
import { useState } from "react";

export default function AuditLogs() {
  const [search, setSearch] = useState<string>("");
  const [actionFilter, setActionFilter] = useState<string>("all");

  const ACTIONS = [...new Set(AUDIT_LOGS.map((l) => l.action))];

  const filtered = AUDIT_LOGS.filter((log) => {
    const matchAction = actionFilter === "all" || log.action === actionFilter;
    const matchSearch = search === "" ||
      log.userName.toLowerCase().includes(search.toLowerCase()) ||
      log.action.toLowerCase().includes(search.toLowerCase()) ||
      log.entity.toLowerCase().includes(search.toLowerCase());
    return matchAction && matchSearch;
  });

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-deep-green">Audit Logs</h1>
          <p className="text-gray-600">View system activity and change history</p>
        </div>
        <Button onClick={() => {}} className="bg-deep-green text-white flex items-center gap-2">
          <FileText className="h-4 w-4" /> Export Logs
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
          <Input placeholder="Search activity..." value={search} onChange={(e) => setSearch(e.target.value)} className="pl-10" />
        </div>
        <select value={actionFilter} onChange={(e) => setActionFilter(e.target.value)} className="w-full pl-4 py-2 rounded-lg border border-gray-300 bg-white text-sm">
          <option value="all">All Actions</option>
          {ACTIONS.map((a) => (
            <option key={a} value={a}>{a}</option>
          ))}
        </select>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b border-gray-200 text-left">
              <th className="pb-3 text-sm font-medium text-gray-500">Time</th>
              <th className="pb-3 text-sm font-medium text-gray-500">User</th>
              <th className="pb-3 text-sm font-medium text-gray-500">Action</th>
              <th className="pb-3 text-sm font-medium text-gray-500">Entity</th>
              <th className="pb-3 text-sm font-medium text-gray-500 text-right">Entity ID</th>
              <th className="pb-3 text-sm font-medium text-gray-500">Details</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {filtered.map((log) => (
              <tr key={log.id} className="hover:bg-gray-50 transition-colors">
                <td className="py-4 text-sm text-gray-600">{formatDateTime(log.timestamp)}</td>
                <td className="py-4 text-sm font-medium text-deep-green">{log.userName}</td>
                <td className="py-4 text-sm text-gray-600 capitalize">{log.action}</td>
                <td className="py-4 text-sm text-gray-600 capitalize">{log.entity}</td>
                <td className="py-4 text-sm text-gray-500 text-right font-mono">{log.entityId}</td>
                <td className="py-4 text-sm text-gray-500">{log.details || "—"}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="mt-8 p-6 bg-gray-50 rounded-xl border border-gray-200">
        <h3 className="text-lg font-bold text-deep-green mb-4">About Audit Logs</h3>
        <p className="text-gray-600 mb-4">
          Audit logs record all significant actions taken within the restaurant system. Each entry includes the user who performed the action, the entity affected, and a timestamp. This is critical for accountability and troubleshooting.
        </p>
        <div className="space-y-3">
          <div className="flex items-center gap-3 p-3 rounded-lg bg-blue-50">
            <AlertCircle className="h-4 w-4 text-blue-600" />
            <span className="text-sm text-gray-600">In a production environment, audit logs would be immutable and stored in the database.</span>
          </div>
        </div>
      </div>
    </div>
  );
}
