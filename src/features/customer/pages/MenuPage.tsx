import { useMemo, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { ArrowRight, Search, ShoppingBag, Utensils } from "lucide-react";
import { MenuItemImage } from "@/components/customer/MenuItemImage";
import { Input } from "@/components/ui/Input";
import { MENU_CATEGORIES } from "@/data/mockData";
import { useDemoState } from "@/app/DemoStateContext";
import { buildCartLine } from "@/utils/menu";
import { formatCurrency } from "@/utils/helpers";

export default function MenuPage() {
  const { menuItems, addToCart } = useDemoState();
  const { category } = useParams();
  const navigate = useNavigate();
  const [search, setSearch] = useState("");

  const activeCategory = category ?? null;

  const filteredItems = useMemo(() => {
    const query = search.trim().toLowerCase();
    return menuItems.filter((item) => {
      const matchesSearch =
        query === "" ||
        item.name.toLowerCase().includes(query) ||
        item.description.toLowerCase().includes(query) ||
        item.tags.some((tag) => tag.toLowerCase().includes(query));
      const matchesCategory = activeCategory === null || item.categoryId === activeCategory;
      return matchesSearch && matchesCategory && item.isAvailable;
    });
  }, [menuItems, search, activeCategory]);

  const categories = MENU_CATEGORIES.filter((categoryItem) => categoryItem.isActive);
  const activeCategoryName = activeCategory
    ? categories.find((categoryItem) => categoryItem.id === activeCategory)?.name
    : "All Menu Items";

  const clearFilters = () => {
    setSearch("");
    navigate("/menu", { replace: true });
  };

  const handleAdd = (itemId: string) => {
    const item = menuItems.find((entry) => entry.id === itemId);
    if (!item) return;
    addToCart(buildCartLine(item, { quantity: 1 }));
  };

  return (
    <div className="bg-white">
      <section className="border-b border-deep-green/20">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
          <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:items-end">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-lime">The Menu</p>
              <h1 className="mt-4 max-w-2xl font-serif text-4xl leading-tight tracking-tight text-[#1a1814] sm:text-5xl lg:text-6xl">
                Seasonal plates, served with care.
              </h1>
              <p className="mt-5 max-w-xl text-base leading-7 text-[#4a4438]">
                Explore the full menu by category or search for something specific. Every dish is built
                around seasonal ingredients and the wood fire in our kitchen.
              </p>
            </div>

            <div className="relative max-w-md lg:justify-self-end">
              <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-lime" />
              <Input
                aria-label="Search the menu"
                placeholder="Search dishes, ingredients, or tags..."
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                className="h-12 border-deep-green/30 bg-warm-cream pl-11 text-[#1a1814] placeholder:text-[#4a4438] focus:border-lime"
              />
              <Link
                to="/cart"
                className="mt-3 inline-flex items-center gap-2 text-sm font-semibold text-[#1a1814] underline-offset-4 hover:underline hover:text-lime lg:absolute lg:bottom-0 lg:mt-0 lg:ml-auto lg:w-max"
              >
                <ShoppingBag className="h-4 w-4" />
                View cart
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8 lg:py-14">
        <div className="grid gap-8 lg:grid-cols-[220px_1fr] lg:gap-12">
          <aside className="lg:sticky lg:top-24 lg:self-start">
            <h2 className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.2em] text-lime">
              <Utensils className="h-4 w-4" /> Categories
            </h2>
            <div className="mt-4 flex gap-2 overflow-x-auto pb-2 lg:flex-col lg:overflow-visible lg:pb-0">
              <button
                type="button"
                onClick={() => navigate("/menu", { replace: true })}
                className={`whitespace-nowrap px-4 py-2.5 text-sm font-medium transition-colors rounded-full border ${
                  activeCategory === null
                    ? "bg-lime text-deep-green border-lime"
                    : "border-deep-green/30 bg-warm-cream text-[#1a1814] hover:bg-deep-green/50"
                }`}
              >
                All Items
              </button>
              {categories.map((categoryItem) => (
                <button
                  key={categoryItem.id}
                  type="button"
                  onClick={() => navigate(`/menu/${categoryItem.id}`, { replace: true })}
                  className={`whitespace-nowrap px-4 py-2.5 text-sm font-medium transition-colors rounded-full border ${
                    activeCategory === categoryItem.id
                      ? "bg-lime text-deep-green border-lime"
                      : "border-deep-green/30 bg-warm-cream text-[#1a1814] hover:bg-deep-green/50"
                  }`}
                >
                  {categoryItem.name}
                </button>
              ))}
            </div>
            <p className="mt-6 hidden text-xs leading-5 text-[#4a4438] lg:block">
              Prices are before tax, delivery, and any selected modifiers.
            </p>
          </aside>

          <main>
            <div className="flex flex-col gap-2 border-b border-deep-green/30 pb-5 sm:flex-row sm:items-end sm:justify-between">
              <h2 className="font-serif text-3xl text-[#1a1814]">{activeCategoryName}</h2>
              <p className="text-sm text-[#4a4438]">
                {filteredItems.length} {filteredItems.length === 1 ? "item" : "items"}
                {activeCategory && search.trim() ? " matching your search" : ""}
              </p>
            </div>

            {filteredItems.length === 0 ? (
              <div className="py-20 text-center">
                <span className="mx-auto grid h-14 w-14 place-items-center rounded-full bg-deep-green/10 text-lime">
                  <Utensils className="h-6 w-6" />
                </span>
                <h3 className="mt-5 font-serif text-2xl text-[#1a1814]">Nothing on the menu matches that yet.</h3>
                <p className="mx-auto mt-3 max-w-md text-sm leading-6 text-[#4a4438]">
                  Try a different search or clear the category filter to see everything.
                </p>
                <button
                  type="button"
                  onClick={clearFilters}
                  className="mt-6 inline-flex items-center gap-2 rounded-full border border-deep-green/30 px-6 py-3 text-sm font-semibold text-[#1a1814] transition-colors hover:bg-deep-green hover:text-warm-cream"
                >
                  Clear filters
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 gap-x-8 gap-y-10 pt-8 sm:grid-cols-2 xl:grid-cols-3">
                {filteredItems.map((item) => (
                  <article key={item.id} className="group">
                    <Link to={`/product/${item.id}`} className="block">
                      <div className="relative overflow-hidden rounded-xl border border-deep-green/20 bg-deep-green/10">
                        <MenuItemImage
                          itemId={item.id}
                          alt={item.name}
                          className="aspect-[4/3]"
                          imgClassName="transition-transform duration-700 group-hover:scale-[1.04]"
                        />
                        {item.isSoldOut && (
                          <div className="absolute left-3 top-3 bg-deep-green px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-warm-cream">
                            Sold out
                          </div>
                        )}
                      </div>
                      <div className="flex items-start justify-between gap-4 pt-4">
                        <div>
                          <h3 className="font-serif text-2xl leading-tight text-[#1a1814] transition-colors group-hover:text-lime">
                            {item.name}
                          </h3>
                          <p className="mt-2 line-clamp-2 text-sm leading-6 text-[#4a4438]">{item.description}</p>
                        </div>
                        <p className="shrink-0 font-serif text-lg text-[#1a1814]">{formatCurrency(item.basePrice)}</p>
                      </div>
                      <div className="mt-3 flex items-center justify-between gap-3">
                        <div className="flex flex-wrap gap-2">
                          {item.tags.slice(0, 2).map((tag) => (
                            <span key={tag} className="text-[9px] font-semibold uppercase tracking-[0.12em] text-lime">
                              {tag}
                            </span>
                          ))}
                        </div>
                        <Link
                          to={`/product/${item.id}`}
                          className="inline-flex items-center justify-center gap-1 rounded-full border border-deep-green/30 px-3 py-1 text-[10px] font-semibold text-[#1a1814] transition-colors hover:bg-deep-green hover:text-warm-cream"
                        >
                          View dish
                          <ArrowRight className="h-3 w-3" />
                        </Link>
                      </div>
                    </Link>
                    {!item.isSoldOut && item.isAvailable && (
                      <button
                        type="button"
                        onClick={(event) => {
                          event.preventDefault();
                          handleAdd(item.id);
                        }}
                        className="mt-3 w-full rounded-xl border border-deep-green/30 bg-warm-cream px-4 py-2.5 text-sm font-semibold text-[#1a1814] transition-colors hover:bg-deep-green hover:text-warm-cream flex items-center justify-center gap-2"
                        aria-label={`Add ${item.name} to cart`}
                      >
                        <span className="h-4 w-4 flex items-center justify-center">+</span>
                        Add
                      </button>
                    )}
                  </article>
                ))}
              </div>
            )}
          </main>
        </div>
      </section>
    </div>
  );
}
