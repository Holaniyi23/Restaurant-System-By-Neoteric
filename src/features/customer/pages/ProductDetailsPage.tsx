import { cn } from "@/utils/helpers";
import { useState } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import { ArrowLeft, Plus, Minus, X, Mail, Phone, Clock, Utensils } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { Input, Label } from "@/components/ui/Input";
import { formatCurrency, formatDateTime } from "@/utils/helpers";
import { MENU_ITEMS, RESTAURANT } from "@/data/mockData";
import { useDemoState } from "@/app/DemoStateContext";

export default function ProductDetailsPage() {
  const { id } = useParams();
  const { addToCart, cart } = useDemoState();
  const navigate = useNavigate();

  const item = MENU_ITEMS.find((m) => m.id === id);

  const [quantity, setQuantity] = useState(1);
  const [selectedSize, setSelectedSize] = useState<{ id: string; name: string; priceAdjustment: number } | null>(null);
  const [selectedModifiers, setSelectedModifiers] = useState<string[]>([]);
  const [specialInstructions, setSpecialInstructions] = useState("");
  const [added, setAdded] = useState(false);

  if (!item) return <div className="p-12 text-center">Product not found</div>;

  const basePrice = item.basePrice + (selectedSize?.priceAdjustment || 0);
  const modifierPrice = selectedModifiers.reduce((sum, modId) => {
    const mod = item.modifierGroups.flatMap((g) => g.options).find((o) => o.id === modId);
    return sum + (mod?.priceAdjustment || 0);
  }, 0);
  const totalPrice = (basePrice + modifierPrice) * quantity;

  const toggleModifier = (modId: string) => {
    setSelectedModifiers((prev) =>
      prev.includes(modId) ? prev.filter((id) => id !== modId) : [...prev, modId]
    );
  };

  const handleAddToCart = () => {
    addToCart({
      id: `${item.id}-${Date.now()}`,
      name: item.name,
      unitPrice: basePrice + modifierPrice,
      size: selectedSize || null,
      modifiers: item.modifierGroups.flatMap((g) => g.options).filter((o) => selectedModifiers.includes(o.id)),
      specialInstructions: specialInstructions || null,
    });
    setAdded(true);
    setTimeout(() => navigate("/cart"), 1000);
  };

  return (
    <div className="min-h-screen bg-gray-50 text-shadow">
      <nav className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-6 py-3">
          <Link to="/menu" className="flex items-center gap-2 text-sm text-gray-600 hover:text-navy-900">
            <ArrowLeft className="h-4 w-4" /> Back to Menu
          </Link>
        </div>
      </nav>

      <div className="max-w-7xl mx-auto px-6 py-12">
        <div className="grid lg:grid-cols-2 gap-12">
          <div className="relative h-80 rounded-2xl overflow-hidden bg-gray-100">
            <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=800&q=80')] bg-cover bg-center" />
            {!item.isAvailable && (
              <div className="absolute inset-0 bg-black/60 flex items-center justify-center">
                <span className="text-white font-bold text-lg bg-red-900/90 px-4 py-2 rounded-lg">Unavailable</span>
              </div>
            )}
            {item.isSoldOut && (
              <div className="absolute top-4 left-4 bg-red-900 text-white text-xs font-bold px-3 py-1 rounded">
                SOLD OUT
              </div>
            )}
          </div>

          <div className="space-y-6">
            <div>
              <div className="flex items-center gap-2 mb-1">
                <span className="text-xs font-medium text-brand-blue uppercase tracking-wider">
                  {item.categoryId ? "Menu Item" : "Special"}
                </span>
                {item.tags.map((tag) => (
                  <span key={tag} className="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded">{tag}</span>
                ))}
              </div>
              <h1 className="text-3xl font-bold text-navy-900 mb-2">{item.name}</h1>
              <p className="text-gray-600 text-lg">{item.description}</p>
            </div>

            <div className="border-t border-gray-200 pt-6">
              <h3 className="text-sm font-semibold text-navy-900 uppercase tracking-wider mb-4">Price</h3>
              <div className="text-2xl font-bold text-navy-900">{formatCurrency(totalPrice / quantity)}</div>
              {selectedSize && (
                <p className="text-sm text-gray-500 mt-1">Size: {selectedSize.name} (+{formatCurrency(selectedSize.priceAdjustment)})</p>
              )}
            </div>

            {item.sizes.length > 0 && (
              <div className="border-t border-gray-200 pt-6">
                <h3 className="text-sm font-semibold text-navy-900 uppercase tracking-wider mb-4">Size</h3>
                <div className="grid grid-cols-3 gap-3">
                  {item.sizes.map((size) => (
                    <button
                      key={size.id}
                      onClick={() => setSelectedSize(size)}
                      className={cn(
                        "border px-4 py-3 rounded-xl text-sm font-medium transition-colors",
                        selectedSize?.id === size.id
                          ? "bg-navy-900 border-navy-900 text-white"
                          : "bg-white border-gray-200 text-gray-700 hover:border-gray-300"
                      )}
                    >
                      {size.name} {size.priceAdjustment > 0 ? `(+${formatCurrency(size.priceAdjustment)})` : ""}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {item.modifierGroups.length > 0 && (
              <div className="border-t border-gray-200 pt-6">
                <h3 className="text-sm font-semibold text-navy-900 uppercase tracking-wider mb-4">Extras &amp; Modifiers</h3>
                <div className="space-y-4">
                  {item.modifierGroups.map((group) => (
                    <div key={group.id} className="space-y-2">
                      <Label className="text-sm font-medium text-navy-900">{group.name}</Label>
                      <div className="flex flex-wrap gap-2">
                        {group.options.map((opt) => (
                          <button
                            key={opt.id}
                            onClick={() => toggleModifier(opt.id)}
                            className={cn(
                              "px-3 py-2 rounded-lg text-sm border transition-colors",
                              selectedModifiers.includes(opt.id)
                                ? "bg-navy-900 border-navy-900 text-white"
                                : "bg-white border-gray-200 text-gray-700 hover:border-gray-300"
                            )}
                          >
                            {opt.name} {opt.priceAdjustment > 0 ? `(+${formatCurrency(opt.priceAdjustment)})` : ""}
                          </button>
                        ))}
                      </div>
                      {group.isRequired && (
                        <p className="text-xs text-gray-500 italic">Required: {group.minSelections}-{group.maxSelections} selection(s)</p>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            )}

            <div className="border-t border-gray-200 pt-6">
              <Label htmlFor="special-instructions" className="text-sm font-semibold text-navy-900 uppercase tracking-wider mb-2 block">
                Special Instructions
              </Label>
              <Input
                id="special-instructions"
                placeholder="e.g., No onions, extra sauce..."
                value={specialInstructions}
                onChange={(e) => setSpecialInstructions(e.target.value)}
                className="mt-1"
              />
            </div>

            <div className="pt-6 border-t border-gray-200">
              <div className="flex items-center justify-between mb-4">
                <span className="text-lg font-bold text-navy-900">Total</span>
                <span className="text-xl font-bold text-navy-900">{formatCurrency(totalPrice)}</span>
              </div>
              <button
                onClick={handleAddToCart}
                disabled={!item.isAvailable || item.isSoldOut || added}
                className={cn(
                  "w-full py-4 rounded-xl text-lg font-medium transition-colors flex items-center justify-center gap-2",
                  added || !item.isAvailable || item.isSoldOut
                    ? "bg-gray-400 text-white cursor-not-allowed"
                    : "bg-navy-900 text-white hover:bg-navy-800"
                )}
              >
                {added ? "Added to cart →" : "Add to Order"}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
