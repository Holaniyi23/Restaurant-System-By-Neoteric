import { cn } from "@/utils/helpers";
import { useState } from "react";
import { useDemoState } from "@/app/DemoStateContext";
import { Search, Plus } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { Input } from "@/components/ui/Input";
import { formatCurrency } from "@/utils/helpers";
import { MENU_ITEMS, MENU_CATEGORIES } from "@/data/mockData";

export default function Menu() {
  const { menuItems, toggleMenuItemAvailability } = useDemoState();
  const [search, setSearch] = useState<string>("");

  const filtered = menuItems.filter(
    (item) =>
      item.name.toLowerCase().includes(search.toLowerCase()) ||
      item.description.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-deep-green">Menu Management</h1>
          <p className="text-gray-600">Manage your restaurant menu items and categories</p>
        </div>
        <Button onClick={() => {}} className="bg-deep-green text-white flex items-center gap-2">
          <Plus className="h-4 w-4" /> Add Item
        </Button>
      </div>

      <div className="relative max-w-md mb-6">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
        <Input
          placeholder="Search menu items..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="pl-10"
        />
      </div>

      {filtered.length === 0 ? (
        <div className="text-center py-20 text-gray-500">No menu items found.</div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((item) => {
            const category = MENU_CATEGORIES.find((c) => c.id === item.categoryId);
            return (
              <Card key={item.id} className="p-4 hover:shadow-md transition-shadow">
                <div className="flex items-center justify-between mb-3">
                  <h3 className="text-lg font-bold text-deep-green">{item.name}</h3>
                  <Badge variant={item.isAvailable ? "success" : "destructive"} size="sm">
                    {item.isAvailable ? "Available" : "Unavailable"}
                  </Badge>
                </div>
                <p className="text-sm text-gray-600 mb-3 line-clamp-2">{item.description}</p>
                <div className="flex items-center justify-between mb-3">
                  <span className="text-sm font-medium text-gray-900">{category?.name}</span>
                  <span className="text-sm font-bold text-deep-green">{formatCurrency(item.basePrice)}</span>
                </div>
                <div className="flex items-center justify-between text-xs text-gray-500 mb-4">
                  <span>{item.prepTimeMinutes} min prep</span>
                  <span>{item.isSoldOut ? "SOLD OUT" : "In stock"}</span>
                </div>
                <div className="flex gap-2">
                  <Button size="sm" variant="outline" onClick={() => toggleMenuItemAvailability(item.id)}>
                    {item.isAvailable ? "Unpublish" : "Publish"}
                  </Button>
                  <Button size="sm" onClick={() => {}} variant="outline">
                    Edit
                  </Button>
                </div>
              </Card>
            );
          })}
        </div>
      )}
    </div>
  );
}
