import { cn } from "@/utils/helpers";
import { useDemoState } from "@/app/DemoStateContext";
import { Plus, Edit2, Trash2, Search, Calendar, User, MapPin, Clock } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { Input } from "@/components/ui/Input";
import { TABLES, ORDERS } from "@/data/mockData";
import { formatCurrency } from "@/utils/helpers";
import { useState } from "react";

export default function Tables() {
  const { tables, updateTableStatus } = useDemoState();
  const [search, setSearch] = useState<string>("");

  const filtered = tables.filter((t) =>
    t.number.toLowerCase().includes(search.toLowerCase()) ||
    t.area.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-deep-green">Table Management</h1>
          <p className="text-gray-600">Manage tables, sections, and floor layout</p>
        </div>
        <Button onClick={() => {}} className="bg-deep-green text-white flex items-center gap-2">
          <Plus className="h-4 w-4" /> Add Table
        </Button>
      </div>

      <div className="relative max-w-md mb-6">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
        <Input placeholder="Search tables..." value={search} onChange={(e) => setSearch(e.target.value)} className="pl-10" />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {["Main Dining", "Bar", "Patio"].map((area) => (
          <div key={area} className="col-span-1">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-bold text-deep-green">{area}</h3>
              <span className="text-xs font-medium text-gray-500 uppercase">{filtered.filter(t => t.area === area).length} tables</span>
            </div>
            <div className="space-y-3">
              {filtered.filter(t => t.area === area).map((table) => (
                <div key={table.id} className={cn(
                  "p-4 rounded-xl flex items-center justify-between border cursor-pointer transition-colors",
                  table.status === "available" ? "bg-green-50 border-green-100" :
                  table.status === "occupied" ? "bg-blue-50 border-blue-100" :
                  table.status === "reserved" ? "bg-orange-50 border-orange-100" :
                  table.status === "cleaning" ? "bg-gray-50 border-gray-100" :
                  "bg-red-50 border-red-100"
                )}>
                  <div>
                    <div className="text-lg font-bold text-deep-green">Table {table.number}</div>
                    <div className="text-xs text-gray-500">Capacity: {table.capacity} guests</div>
                  </div>
                  <Badge variant={table.status === "available" ? "success" : table.status === "occupied" ? "default" : table.status === "reserved" ? "warning" : "default"} size="sm">
                    {table.status}
                  </Badge>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      <div className="mt-8">
        <h3 className="text-lg font-bold text-deep-green mb-4">Floor Plan</h3>
        <div className="relative w-full h-80 bg-gray-50 rounded-xl border border-gray-200 p-8 flex flex-col items-center justify-center overflow-hidden">
          {tables.map((table) => (
            <div
              key={table.id}
              className={cn(
                "absolute rounded-lg border flex items-center justify-center text-xs font-bold cursor-pointer transition-all",
                table.status === "available" ? "bg-green-100 border-green-200 text-green-800" :
                table.status === "occupied" ? "bg-blue-100 border-blue-200 text-blue-800" :
                table.status === "reserved" ? "bg-orange-100 border-orange-200 text-orange-800" :
                table.status === "cleaning" ? "bg-gray-100 border-gray-200 text-gray-800" :
                "bg-red-100 border-red-200 text-red-800",
                `left-[${table.x}px] top-[${table.y}px] w-[${table.width}px] h-[${table.height}px]`
              )}
              onClick={() => updateTableStatus(table.id, table.status === "available" ? "occupied" : "available")}
            >
              {table.number}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
