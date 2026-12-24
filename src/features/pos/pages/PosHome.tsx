import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useDemoState } from "@/app/DemoStateContext";
import { Search, Utensils, ShoppingCart, Truck, Home, CreditCard, Plus, Minus } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Dialog } from "@/components/ui/Dialog";
import { MENU_CATEGORIES, MENU_ITEMS } from "@/data/mockData";
import { formatCurrency } from "@/utils/helpers";

const FOOD_IMAGES: Record<string, string> = {
  item_001: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&w=300&q=80",
  item_002: "https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?auto=format&fit=crop&w=300&q=80",
  item_003: "https://images.unsplash.com/photo-1598103442097-8b74394b95c6?auto=format&fit=crop&w=300&q=80",
  item_004: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=300&q=80",
  item_005: "https://images.unsplash.com/photo-1558030006-450675393462?auto=format&fit=crop&w=300&q=80",
  item_006: "https://images.unsplash.com/photo-1467003909585-2f8a72700288?auto=format&fit=crop&w=300&q=80",
  item_007: "https://images.unsplash.com/photo-1559339352-11d035aa65de?auto=format&fit=crop&w=300&q=80",
  item_008: "https://images.unsplash.com/photo-1573080496219-bb080dd4f877?auto=format&fit=crop&w=300&q=80",
  item_009: "https://images.unsplash.com/photo-1437750769465-301382cdf094?auto=format&fit=crop&w=300&q=80",
  item_010: "https://images.unsplash.com/photo-1565958011703-44f9829ba187?auto=format&fit=crop&w=300&q=80",
  item_011: "https://images.unsplash.com/photo-1624353365286-3f8d62daad51?auto=format&fit=crop&w=300&q=80",
  item_012: "https://images.unsplash.com/photo-1510591509098-f4fdc6d0ff04?auto=format&fit=crop&w=300&q=80",
  item_013: "https://images.unsplash.com/photo-1572442388796-11668a67e53d?auto=format&fit=crop&w=300&q=80",
};

export default function PosHome() {
  const { addToCart, cart, setCartOrderType, updateCartQuantity, removeFromCart, clearCart } = useDemoState();
  const navigate = useNavigate();
  const [activeCategory, setActiveCategory] = useState<string>("all");
  const [search, setSearch] = useState<string>("");
  const [orderType, setOrderType] = useState<string>(cart.orderType || "dine_in");
  const [customizeItem, setCustomizeItem] = useState<any>(null);
  const [selectedSize, setSelectedSize] = useState<any>(null);
  const [selectedModifiers, setSelectedModifiers] = useState<string[]>([]);

  const handleOrderTypeChange = (type: string) => {
    setOrderType(type);
    setCartOrderType(type);
  };

  const handleAddToCart = (item: any) => {
    if (item.sizes.length > 0 || item.modifierGroups.length > 0) {
      setCustomizeItem(item);
      setSelectedSize(item.sizes.length > 0 ? item.sizes[0] : null);
      setSelectedModifiers([]);
    } else {
      addToCart({
        id: item.id,
        name: item.name,
        unitPrice: item.basePrice,
        size: null,
        modifiers: [],
        specialInstructions: null,
        quantity: 1,
        subtotal: item.basePrice,
      });
    }
  };

  const handleCustomizeAdd = () => {
    if (!customizeItem) return;
    const sizeAdjustment = selectedSize?.priceAdjustment || 0;
    const modifierPrice = selectedModifiers.reduce((sum, modId) => {
      const mod = customizeItem.modifierGroups.flatMap((g: any) => g.options).find((o: any) => o.id === modId);
      return sum + (mod?.priceAdjustment || 0);
    }, 0);
    const unitPrice = customizeItem.basePrice + sizeAdjustment + modifierPrice;
    const modifiers = customizeItem.modifierGroups.flatMap((g: any) => g.options).filter((o: any) => selectedModifiers.includes(o.id));
    addToCart({
      id: customizeItem.id,
      name: customizeItem.name,
      unitPrice,
      size: selectedSize,
      modifiers,
      specialInstructions: null,
      quantity: 1,
      subtotal: unitPrice,
    });
    setCustomizeItem(null);
  };

  const toggleModifier = (modId: string) => {
    setSelectedModifiers((prev) =>
      prev.includes(modId) ? prev.filter((id) => id !== modId) : [...prev, modId]
    );
  };

  const filtered = MENU_ITEMS.filter((item) => {
    const matchCategory = activeCategory === "all" || item.categoryId === activeCategory;
    const matchSearch = search === "" || item.name.toLowerCase().includes(search.toLowerCase());
    return matchCategory && matchSearch && item.isAvailable;
  });

  return (
    <div className="flex flex-col h-full">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-xl font-bold text-deep-green">New Order</h1>
        <div className="flex items-center gap-2">
          <div className="flex gap-2">
            {[
              { id: "dine_in", icon: Utensils, label: "Dine-in" },
              { id: "takeaway", icon: ShoppingCart, label: "Takeaway" },
              { id: "delivery", icon: Truck, label: "Delivery" },
              { id: "quick_sale", icon: CreditCard, label: "Quick Sale" },
            ].map((order) => (
              <button
                key={order.id}
                onClick={() => handleOrderTypeChange(order.id)}
                className={`flex items-center gap-2 px-4 py-2 rounded-xl font-medium text-sm transition-colors ${
                  orderType === order.id ? "bg-deep-green text-white" : "bg-white border border-gray-200 text-gray-700 hover:bg-gray-100"
                }`}
              >
                <order.icon className="h-4 w-4" /> {order.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="flex gap-6 flex-1 min-h-0">
        <div className="flex-1 flex flex-col min-h-0">
          <div className="flex gap-3 mb-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
              <Input placeholder="Search menu..." value={search} onChange={(e) => setSearch(e.target.value)} className="pl-10" />
            </div>
          </div>
          <div className="flex gap-2 mb-4 flex-wrap">
            <button
              onClick={() => setActiveCategory("all")}
              className={`px-4 py-2 rounded-xl text-sm font-medium transition-colors ${
                activeCategory === "all" ? "bg-deep-green text-white" : "bg-white border border-gray-200 text-gray-700 hover:bg-gray-100"
              }`}
            >
              All Items
            </button>
            {MENU_CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={`px-4 py-2 rounded-xl text-sm font-medium transition-colors ${
                  activeCategory === cat.id ? "bg-deep-green text-white" : "bg-white border border-gray-200 text-gray-700 hover:bg-gray-100"
                }`}
              >
                {cat.name}
              </button>
            ))}
          </div>
          <div className="flex-1 overflow-y-auto grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {filtered.map((item) => (
              <button
                key={item.id}
                onClick={() => handleAddToCart(item)}
                disabled={item.isSoldOut}
                className="text-left p-3 bg-white border border-gray-200 rounded-xl hover:shadow-md transition-shadow disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <div className="h-20 rounded-lg bg-gray-100 mb-2 overflow-hidden">
                  <img
                    src={FOOD_IMAGES[item.id] || "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=300&q=80"}
                    alt={item.name}
                    className="w-full h-full object-cover"
                    onError={(e) => {
                      (e.target as HTMLImageElement).src = "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=300&q=80";
                    }}
                  />
                </div>
                <div className="text-sm font-medium text-deep-green">{item.name}</div>
                <div className="text-sm font-bold text-gray-900">{formatCurrency(item.basePrice)}</div>
                {item.isSoldOut && (
                  <div className="text-xs text-red-500 font-medium mt-1">SOLD OUT</div>
                )}
                {(item.sizes.length > 0 || item.modifierGroups.length > 0) && (
                  <div className="text-xs text-deep-green font-medium mt-1">Customizable</div>
                )}
              </button>
            ))}
          </div>
        </div>

        <div className="w-80 flex-shrink-0">
          <div className="bg-white border border-gray-200 rounded-xl h-full flex flex-col">
            <div className="p-4 border-b border-gray-200 flex items-center justify-between">
              <h2 className="font-bold text-deep-green">Order</h2>
              <span className="text-sm text-gray-500">{cart.items.length} items</span>
            </div>
            <div className="flex-1 overflow-y-auto p-4">
              {cart.items.length === 0 ? (
                <div className="text-center text-gray-500 py-8">
                  <ShoppingCart className="h-8 w-8 mx-auto mb-2 text-gray-300" />
                  <p>Cart is empty</p>
                </div>
              ) : (
                <div className="space-y-3">
                  {cart.items.map((item) => (
                    <div key={item.id} className="flex items-center gap-2 p-3 border border-gray-100 rounded-lg">
                      <div className="flex-1 min-w-0">
                        <div className="text-sm font-medium text-gray-900 truncate">{item.name}</div>
                        <div className="text-xs text-gray-500">×{item.quantity} · {formatCurrency((item.subtotal ?? item.unitPrice ?? 0) * item.quantity)}</div>
                      </div>
                      <div className="flex items-center gap-1">
                        <button
                          onClick={() => updateCartQuantity(item.id, item.quantity - 1)}
                          className="w-6 h-6 rounded border border-gray-200 flex items-center justify-center hover:bg-gray-100 text-xs"
                        >
                          -
                        </button>
                        <span className="w-6 text-center text-sm">{item.quantity}</span>
                        <button
                          onClick={() => updateCartQuantity(item.id, item.quantity + 1)}
                          className="w-6 h-6 rounded border border-gray-200 flex items-center justify-center hover:bg-gray-100 text-xs"
                        >
                          +
                        </button>
                        <button
                          onClick={() => removeFromCart(item.id)}
                          className="w-6 h-6 rounded flex items-center justify-center text-gray-400 hover:text-red-500 ml-1"
                          aria-label="Remove item"
                        >
                          ×
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
            <div className="p-4 border-t border-gray-200 space-y-2">
              <div className="flex justify-between text-sm">
                <span className="text-gray-600">Subtotal</span>
                <span className="font-medium">{formatCurrency(cart.items.reduce((s, i) => s + (i.subtotal ?? i.unitPrice ?? 0) * i.quantity, 0))}</span>
              </div>
              <Button
                onClick={() => navigate("/pos/cart")}
                className="w-full bg-deep-green text-white"
                disabled={cart.items.length === 0}
              >
                View Cart / Proceed
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Customization Dialog */}
      {customizeItem && (
        <div className="fixed inset-0 z-50 flex items-center justify-center">
          <div className="fixed inset-0 bg-black/50" onClick={() => setCustomizeItem(null)} />
          <div className="relative bg-white rounded-xl shadow-2xl w-full max-w-md p-6 z-10">
            <h3 className="text-lg font-bold text-deep-green mb-4">{customizeItem.name}</h3>
            {customizeItem.sizes.length > 0 && (
              <div className="mb-4">
                <label className="block text-sm font-medium text-gray-700 mb-2">Size</label>
                <div className="flex gap-2 flex-wrap">
                  {customizeItem.sizes.map((size: any) => (
                    <button
                      key={size.id}
                      onClick={() => setSelectedSize(size)}
                      className={`px-3 py-2 rounded-lg text-sm border transition-colors ${
                        selectedSize?.id === size.id
                          ? "bg-deep-green text-white border-deep-green"
                          : "bg-white border-gray-200 text-gray-700 hover:border-gray-300"
                      }`}
                    >
                      {size.name} {size.priceAdjustment > 0 ? `(+${formatCurrency(size.priceAdjustment)})` : ""}
                    </button>
                  ))}
                </div>
              </div>
            )}
            {customizeItem.modifierGroups.map((group: any) => (
              <div key={group.id} className="mb-4">
                <label className="block text-sm font-medium text-gray-700 mb-2">{group.name}</label>
                <div className="flex gap-2 flex-wrap">
                  {group.options.map((opt: any) => (
                    <button
                      key={opt.id}
                      onClick={() => toggleModifier(opt.id)}
                      className={`px-3 py-2 rounded-lg text-sm border transition-colors ${
                        selectedModifiers.includes(opt.id)
                          ? "bg-deep-green text-white border-deep-green"
                          : "bg-white border-gray-200 text-gray-700 hover:border-gray-300"
                      }`}
                    >
                      {opt.name} {opt.priceAdjustment > 0 ? `(+${formatCurrency(opt.priceAdjustment)})` : ""}
                    </button>
                  ))}
                </div>
              </div>
            ))}
            <div className="flex gap-3 mt-6">
              <Button variant="outline" onClick={() => setCustomizeItem(null)} className="flex-1">
                Cancel
              </Button>
              <Button onClick={handleCustomizeAdd} className="flex-1 bg-deep-green text-white">
                Add to Cart
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
