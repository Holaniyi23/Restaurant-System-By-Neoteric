import { cn } from "@/utils/helpers";
import { useState, useMemo } from "react";
import { Link, useParams } from "react-router-dom";
import { Search, Utensils, ChevronRight } from "lucide-react";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { Input } from "@/components/ui/Input";
import { formatCurrency } from "@/utils/helpers";
import { MENU_CATEGORIES, MENU_ITEMS } from "@/data/mockData";
import { useDemoState } from "@/app/DemoStateContext";

function ShoppingCartIcon({ className }: { className?: string }) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <circle cx="8" cy="21" r="1" />
      <circle cx="19" cy="21" r="1" />
      <path d="M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h11.34a2 2 0 0 0 2-1.58l2.66-12.42h2" />
    </svg>
  );
}

export default function MenuPage() {
  const { addToCart } = useDemoState();
  const { category } = useParams();
  const [search, setSearch] = useState("");
  const [activeCategory, setActiveCategory] = useState<string | null>(category || null);

  const filteredItems = useMemo(() => {
    return MENU_ITEMS.filter((item) => {
      const matchesSearch = search === "" ||
        item.name.toLowerCase().includes(search.toLowerCase()) ||
        item.description.toLowerCase().includes(search.toLowerCase());
      const matchesCategory = activeCategory === null || item.categoryId === activeCategory;
      return matchesSearch && matchesCategory && item.isAvailable;
    });
  }, [search, activeCategory]);

  const categoryItems = MENU_CATEGORIES.filter((c) => c.isActive);

  return (
    <div className="min-h-screen bg-gray-50 text-shadow">
      <div className="bg-white border-b border-gray-200 sticky top-0 z-20">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex flex-col lg:flex-row gap-4 items-start lg:items-center justify-between">
            <div className="flex items-center gap-2">
              <Utensils className="h-5 w-5 text-brand-blue" />
              <h1 className="text-2xl font-bold text-navy-900">Menu</h1>
            </div>
            <div className="flex-1 max-w-md">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
                <Input
                  placeholder="Search menu items..."
                  className="pl-10"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                />
              </div>
            </div>
            <div className="flex items-center gap-2">
              <Link to="/cart" className="relative px-6 py-3 bg-navy-900 text-white rounded-xl font-medium hover:bg-navy-800 transition-colors flex items-center gap-2">
                <ShoppingCartIcon className="h-5 w-5" /> Order Online
              </Link>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-12">
        <div className="flex flex-col lg:flex-row gap-6 mb-12">
          <aside className="lg:w-64 flex-shrink-0">
            <h3 className="text-sm font-semibold text-navy-900 uppercase tracking-wider mb-6">Categories</h3>
            <div className="space-y-2">
              <button
                onClick={() => setActiveCategory(null)}
                className={cn(
                  "w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-colors",
                  activeCategory === null ? "bg-navy-900 text-white" : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                )}
              >
                All Items
              </button>
              {categoryItems.map((cat) => (
                <button
                  key={cat.id}
                  onClick={() => setActiveCategory(cat.id)}
                  className={cn(
                    "w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-colors",
                    activeCategory === cat.id ? "bg-navy-900 text-white" : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                  )}
                >
                  {cat.name}
                </button>
              ))}
            </div>
          </aside>

          <main className="flex-1">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold text-navy-900">
                {activeCategory ? categoryItems.find((c) => c.id === activeCategory)?.name : "All Menu Items"}
              </h2>
              <span className="text-sm text-gray-500">{filteredItems.length} items</span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredItems.length === 0 ? (
                <div className="col-span-3 text-center py-20">
                  <div className="text-gray-400 mb-4">🔍</div>
                  <h3 className="text-lg font-medium text-navy-900 mb-2">No items found</h3>
                  <p className="text-gray-600">Try adjusting your search or filters.</p>
                </div>
              ) : (
                filteredItems.map((item) => (
                  <Card key={item.id} className="hover:shadow-xl transition-shadow cursor-pointer group">
                    <div className="relative h-48 overflow-hidden rounded-lg bg-gray-100 mb-4">
                      <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=600&q=80')] bg-cover bg-center scale-105 group-hover:scale-100 transition-transform duration-500" />
                      {!item.isAvailable && (
                        <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
                          <Badge variant="destructive">Unavailable</Badge>
                        </div>
                      )}
                      {item.isSoldOut && (
                        <div className="absolute top-2 left-2 bg-red-900/90 text-white text-xs font-bold px-2 py-1 rounded">
                          SOLD OUT
                        </div>
                      )}
                    </div>
                    <Link to={`/product/${item.id}`} className="block">
                      <div className="flex justify-between items-start mb-2">
                        <h3 className="text-lg font-bold text-navy-900">{item.name}</h3>
                        <Badge variant="success">{formatCurrency(item.basePrice)}</Badge>
                      </div>
                      <p className="text-sm text-gray-600 line-clamp-2 mb-3">{item.description}</p>
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-1 text-xs text-gray-500">
                          <span className="flex items-center gap-0.5">
                            <span className="w-1 h-1 rounded-full bg-green-500" /> Available
                          </span>
                        </div>
                        <ChevronRight className="h-4 w-4 text-gray-400 group-hover:text-brand-blue transition-colors" />
                      </div>
                    </Link>
                  </Card>
                ))
              )}
            </div>
          </main>
        </div>
      </div>
    </div>
  );
}
