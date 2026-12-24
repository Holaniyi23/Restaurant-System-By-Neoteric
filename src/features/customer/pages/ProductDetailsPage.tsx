import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import { ArrowLeft, Check, Minus, Plus } from "lucide-react";
import { MenuItemImage } from "@/components/customer/MenuItemImage";
import { Button } from "@/components/ui/Button";
import { Input, Label } from "@/components/ui/Input";
import { useDemoState } from "@/app/DemoStateContext";
import { MENU_CATEGORIES } from "@/data/mockData";
import { buildCartLine, getDefaultModifierIds, getDefaultSize, getUnitPrice } from "@/utils/menu";
import { formatCurrency } from "@/utils/helpers";
import type { MenuItemSize } from "@/types";

export default function ProductDetailsPage() {
  const { id } = useParams();
  const { menuItems, addToCart } = useDemoState();
  const item = menuItems.find((entry) => entry.id === id);

  const [quantity, setQuantity] = useState(1);
  const [selectedSize, setSelectedSize] = useState<MenuItemSize | null>(() => (item ? getDefaultSize(item) : null));
  const [selectedModifiers, setSelectedModifiers] = useState<string[]>(() =>
    item ? getDefaultModifierIds(item) : []
  );
  const [specialInstructions, setSpecialInstructions] = useState("");
  const [added, setAdded] = useState(false);

  if (!item) {
    return (
      <div className="bg-white px-4 py-24 text-center sm:px-6">
        <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-lime">Menu item</p>
        <h1 className="mt-4 font-serif text-4xl text-[#1a1814]">Dish not found</h1>
        <p className="mx-auto mt-4 max-w-md text-sm leading-6 text-[#4a4438]">
          The dish you are looking for may have been removed from the menu.
        </p>
        <Link
          to="/menu"
          className="mt-8 inline-flex items-center gap-2 rounded-full bg-lime px-7 py-3.5 text-sm font-semibold text-deep-green transition-colors hover:bg-lime/90"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to the menu
        </Link>
      </div>
    );
  }

  const category = MENU_CATEGORIES.find((entry) => entry.id === item.categoryId);
  const selectedModifierOptions = item.modifierGroups
    .flatMap((group) => group.options)
    .filter((option) => selectedModifiers.includes(option.id));
  const unitPrice = getUnitPrice(item, selectedSize, selectedModifierOptions);
  const lineTotal = unitPrice * quantity;

  const missingRequired = item.modifierGroups.some(
    (group) =>
      group.minSelections > 0 &&
      selectedModifiers.filter((modifierId) => group.options.some((option) => option.id === modifierId)).length <
        group.minSelections
  );

  const toggleModifier = (modifierId: string) => {
    const group = item.modifierGroups.find((entry) => entry.options.some((option) => option.id === modifierId));
    if (!group) return;

    setSelectedModifiers((current) => {
      const groupIds = new Set(group.options.map((option) => option.id));
      const inGroup = current.filter((id) => groupIds.has(id));

      if (inGroup.includes(modifierId)) {
        return current.filter((id) => !groupIds.has(id));
      }
      if (group.maxSelections === 1) {
        return [...current.filter((id) => !groupIds.has(id)), modifierId];
      }
      if (inGroup.length >= group.maxSelections) {
        return current;
      }
      return [...current, modifierId];
    });
  };

  const handleAddToCart = () => {
    if (item.isSoldOut || !item.isAvailable || missingRequired) return;
    addToCart(
      buildCartLine(item, {
        quantity,
        sizeId: selectedSize?.id ?? null,
        modifierIds: selectedModifiers,
        specialInstructions,
      })
    );
    setAdded(true);
    window.setTimeout(() => setAdded(false), 2200);
  };

  return (
    <div className="bg-white">
      <section className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 lg:py-12">
        <Link to="/menu" className="inline-flex items-center gap-2 text-sm font-medium text-[#4a4438] transition-colors hover:text-lime">
          <ArrowLeft className="h-4 w-4" />
          Back to menu
        </Link>

        <div className="mt-8 grid gap-10 lg:grid-cols-2 lg:gap-14 lg:items-start">
          <div className="relative overflow-hidden rounded-xl border border-deep-green/20 bg-deep-green/10">
            <MenuItemImage itemId={item.id} alt={item.name} className="aspect-[4/5] sm:aspect-square" />
            {item.isSoldOut && (
              <div className="absolute left-4 top-4 bg-deep-green px-4 py-2 text-xs font-semibold uppercase tracking-[0.16em] text-warm-cream">
                Sold out
              </div>
            )}
            {!item.isAvailable && (
              <div className="absolute inset-0 flex items-center justify-center bg-[#07230e]/80">
                <span className="bg-warm-cream px-5 py-3 text-sm font-semibold text-[#1a1814]">Currently unavailable</span>
              </div>
            )}
          </div>

          <div className="pb-2">
            <div className="flex flex-wrap items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.18em] text-lime">
              <span>{category?.name ?? "Menu"}</span>
              <span aria-hidden="true">/</span>
              <span>{item.tags[0] ?? "Seasonal"}</span>
            </div>

            <h1 className="mt-4 font-serif text-4xl leading-tight tracking-tight text-[#1a1814] sm:text-5xl">{item.name}</h1>
            <p className="mt-4 text-base leading-7 text-[#4a4438]">{item.description}</p>

            <div className="mt-6 flex flex-wrap items-center gap-4">
              <p className="font-serif text-3xl text-[#1a1814]">{formatCurrency(unitPrice)}</p>
              <span className="text-sm text-[#4a4438]">
                {quantity > 1 ? `(${formatCurrency(lineTotal)} for ${quantity})` : "per item"}
              </span>
            </div>

            <div className="mt-8 space-y-8 border-t border-deep-green/30 pt-8">
              {item.sizes.length > 0 && (
                <fieldset>
                  <legend className="text-[11px] font-semibold uppercase tracking-[0.2em] text-lime">Size</legend>
                  <div className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-3">
                    {item.sizes.map((size) => (
                      <button
                        key={size.id}
                        type="button"
                        onClick={() => setSelectedSize(size)}
                        aria-pressed={selectedSize?.id === size.id}
                        className={`px-4 py-3 text-left text-sm font-medium transition-colors rounded-md border ${
                          selectedSize?.id === size.id
                            ? "bg-lime text-deep-green border-lime"
                            : "border-deep-green/30 bg-warm-cream text-[#1a1814] hover:bg-deep-green/50"
                        }`}
                      >
                        <span className="font-medium">{size.name}</span>
                        {size.priceAdjustment > 0 && <span className="ml-1 opacity-70">+{formatCurrency(size.priceAdjustment)}</span>}
                      </button>
                    ))}
                  </div>
                </fieldset>
              )}

              {item.modifierGroups.length > 0 && (
                <fieldset>
                  <legend className="text-[11px] font-semibold uppercase tracking-[0.2em] text-lime">
                    Extras &amp; modifiers
                  </legend>
                  <div className="mt-3 space-y-5">
                    {item.modifierGroups.map((group) => (
                      <div key={group.id}>
                        <div className="flex flex-wrap items-baseline justify-between gap-2">
                          <Label className="text-sm font-medium text-[#1a1814]">{group.name}</Label>
                          <span className="text-[10px] uppercase tracking-[0.14em] text-lime">
                            {group.isRequired
                              ? `Required · ${group.minSelections} of ${group.maxSelections}`
                              : `Optional · up to ${group.maxSelections}`}
                          </span>
                        </div>
                        <div className="mt-2 flex flex-wrap gap-2">
                          {group.options.map((option) => {
                            const selected = selectedModifiers.includes(option.id);
                            return (
                              <button
                                key={option.id}
                                type="button"
                                onClick={() => toggleModifier(option.id)}
                                aria-pressed={selected}
                                className={`px-3 py-2 text-sm font-medium transition-colors rounded-md border ${
                                  selected
                                    ? "bg-lime text-deep-green border-lime"
                                    : "border-deep-green/30 bg-warm-cream text-[#1a1814] hover:bg-deep-green/50"
                                }`}
                              >
                                {option.name}
                                {option.priceAdjustment > 0 && <span className="ml-1 opacity-70">+{formatCurrency(option.priceAdjustment)}</span>}
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    ))}
                  </div>
                </fieldset>
              )}

              <div>
                <Label htmlFor="special-instructions">Special instructions</Label>
                <Input
                  id="special-instructions"
                  value={specialInstructions}
                  onChange={(event) => setSpecialInstructions(event.target.value)}
                  placeholder="e.g., No onions, extra sauce..."
                  className="mt-2 border-deep-green/30 bg-warm-cream text-[#1a1814] placeholder:text-[#4a4438] focus:border-lime"
                />
              </div>
            </div>

            <div className="mt-8 flex flex-wrap items-center justify-between gap-5 border-t border-deep-green/30 pt-6">
              <div className="flex items-center gap-4">
                <span className="text-sm font-medium text-[#1a1814]">Quantity</span>
                <div className="flex items-center border border-deep-green/30 bg-warm-cream">
                  <button
                    type="button"
                    onClick={() => setQuantity((value) => Math.max(1, value - 1))}
                    disabled={quantity <= 1}
                    className="grid h-11 w-11 place-items-center text-[#1a1814] transition-colors hover:bg-deep-green/50 disabled:opacity-40"
                    aria-label="Decrease quantity"
                  >
                    <Minus className="h-4 w-4" />
                  </button>
                  <span className="w-10 text-center font-medium text-[#1a1814]" aria-live="polite">
                    {quantity}
                  </span>
                  <button
                    type="button"
                    onClick={() => setQuantity((value) => Math.min(99, value + 1))}
                    className="grid h-11 w-11 place-items-center text-[#1a1814] transition-colors hover:bg-deep-green/50"
                    aria-label="Increase quantity"
                  >
                    <Plus className="h-4 w-4" />
                  </button>
                </div>
              </div>
              <p className="font-serif text-2xl text-[#1a1814]">{formatCurrency(lineTotal)}</p>
            </div>

            <Button
              type="button"
              size="lg"
              onClick={handleAddToCart}
              disabled={item.isSoldOut || !item.isAvailable || missingRequired}
              className="mt-6 w-full bg-lime text-deep-green hover:bg-lime/90"
            >
              {added ? (
                <>
                  <Check className="mr-2 h-4 w-4" />
                  Added to cart
                </>
              ) : (
                <>
                  Add to order
                  <Plus className="ml-2 h-4 w-4" />
                </>
              )}
            </Button>

            <div className="mt-4 flex flex-col gap-2 text-sm">
              <Link to="/cart" className="inline-flex items-center gap-2 font-medium text-[#1a1814] underline-offset-4 hover:underline hover:text-lime">
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-4 w-4">
                  <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z" />
                  <line x1="3" y1="6" x2="21" y2="6" />
                  <path d="M16 10a4 4 0 0 1-8 0" />
                </svg>
                View cart
              </Link>
              <p className="text-xs leading-5 text-[#4a4438]">
                {item.allergens.length > 0
                  ? `Allergens: ${item.allergens.join(", ")}.`
                  : "No major allergens are listed for this dish."}{" "}
                Please tell us about any allergies when you order.
              </p>
            </div>

            {added && (
              <div className="mt-4 flex items-center justify-between gap-4 border border-lime/20 bg-lime/10 px-4 py-3 text-sm text-deep-green">
                <span>Added to your cart.</span>
                <Link to="/cart" className="font-semibold underline-offset-4 hover:underline">
                  View cart
                </Link>
              </div>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
