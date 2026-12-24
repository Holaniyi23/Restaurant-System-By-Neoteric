import { cn } from "@/utils/helpers";
import { useDemoState } from "@/app/DemoStateContext";
import { Search, Plus, Package, Edit2 } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { Input } from "@/components/ui/Input";
import { formatCurrency } from "@/utils/helpers";
import { MENU_ITEMS } from "@/data/mockData";
import { useState } from "react";

export default function Recipes() {
  const { menuItems } = useDemoState();
  const [search, setSearch] = useState<string>("");

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-deep-green">Recipe Management</h1>
          <p className="text-gray-600">Connect menu items to ingredients and track usage</p>
        </div>
        <Button onClick={() => {}} className="bg-deep-green text-white flex items-center gap-2">
          <Plus className="h-4 w-4" /> Add Recipe
        </Button>
      </div>

      <div className="relative max-w-md mb-6">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
        <Input placeholder="Search recipes..." value={search} onChange={(e) => setSearch(e.target.value)} className="pl-10" />
      </div>

      <div className="space-y-4">
        {menuItems.map((item) => (
          <Card key={item.id} className="p-4">
            <div className="flex items-center justify-between mb-3">
              <div>
                <h3 className="text-lg font-bold text-deep-green">{item.name}</h3>
                <p className="text-sm text-gray-500">Recipe for {item.name}</p>
              </div>
              <Badge variant="outline" size="sm">
                {item.prepTimeMinutes} min prep
              </Badge>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              {item.ingredients.map((ing, idx) => (
                <div key={idx} className="flex items-center gap-2 p-2 rounded-lg bg-gray-50 border border-gray-100">
                  <span className="text-sm text-gray-600">{ing}</span>
                  <span className="ml-auto text-xs font-medium text-deep-green">0.2 lb</span>
                </div>
              ))}
            </div>
            <div className="mt-4 pt-4 border-t border-gray-100 flex items-center justify-between text-sm">
              <span className="text-gray-500">Total ingredient cost:</span>
              <span className="font-medium text-deep-green">{formatCurrency(item.basePrice * 0.3)}</span>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}
