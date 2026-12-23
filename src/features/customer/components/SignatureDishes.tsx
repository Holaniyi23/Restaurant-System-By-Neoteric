import { useState } from "react";
import { Check, Plus, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { useDemoState } from "@/app/DemoStateContext";
import { MenuItemImage } from "@/components/customer/MenuItemImage";
import { buildCartLine } from "@/utils/menu";
import { formatCurrency } from "@/utils/helpers";

export function SignatureDishes() {
  const { menuItems, addToCart } = useDemoState();
  const [addedId, setAddedId] = useState<string | null>(null);

  const signatureItems = menuItems
    .filter((item) => item.isAvailable && !item.isSoldOut)
    .slice(0, 4);

  const handleAdd = (itemId: string) => {
    const item = menuItems.find((entry) => entry.id === itemId);
    if (!item) return;
    addToCart(buildCartLine(item, { quantity: 1 }));
    setAddedId(itemId);
    window.setTimeout(() => setAddedId(null), 1600);
  };

  return (
    <section className="border-y border-[#dfd2bf] bg-[#f1e9dc] py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-[0.75fr_1.25fr] lg:gap-16">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-[#8a5a36]">02 · Signature Dishes</p>
            <h2 className="mt-4 max-w-sm font-serif text-4xl leading-tight tracking-tight text-[#1e2923] sm:text-5xl">
              A few plates worth planning the evening around.
            </h2>
            <p className="mt-5 max-w-sm text-base leading-7 text-[#554d41]">
              These are the dishes we return to again and again: enough contrast, comfort, and detail to
              make a menu feel like a conversation.
            </p>
            <Link
              to="/menu"
              className="group mt-7 inline-flex items-center gap-2 text-sm font-semibold text-[#1e2923] underline-offset-4 hover:underline"
            >
              View the full menu
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>

          <div className="grid gap-0 sm:grid-cols-2">
            {signatureItems.map((item) => {
              const added = addedId === item.id;
              return (
                <article key={item.id} className="border-t border-[#d9cbb6] py-6">
                  <div className="overflow-hidden bg-[#e7dccb]">
                    <MenuItemImage
                      itemId={item.id}
                      alt={item.name}
                      className="aspect-[16/10]"
                      imgClassName="transition-transform duration-700 hover:scale-[1.03]"
                    />
                  </div>
                  <div className="mt-4 flex items-start justify-between gap-4">
                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <h3 className="font-serif text-2xl leading-tight text-[#1e2923]">{item.name}</h3>
                        {item.tags.slice(0, 1).map((tag) => (
                          <span key={tag} className="text-[9px] font-semibold uppercase tracking-[0.14em] text-[#8a5a36]">
                            {tag}
                          </span>
                        ))}
                      </div>
                      <p className="mt-2 text-sm leading-6 text-[#5d5549]">{item.description}</p>
                    </div>
                    <p className="shrink-0 font-serif text-lg text-[#1e2923]">{formatCurrency(item.basePrice)}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleAdd(item.id)}
                    className={`mt-4 inline-flex items-center gap-2 text-sm font-semibold transition-colors ${
                      added ? "text-[#4e6b57]" : "text-[#8a5a36] hover:text-[#1e2923]"
                    }`}
                    aria-label={`Add ${item.name} to cart`}
                  >
                    {added ? <Check className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
                    {added ? "Added to cart" : "Add to Cart"}
                  </button>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}