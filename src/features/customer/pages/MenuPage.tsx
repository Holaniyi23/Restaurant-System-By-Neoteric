import { useEffect, useMemo, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { ArrowRight, Search, ShoppingBag, Utensils } from "lucide-react";
import { MenuItemImage } from "@/components/customer/MenuItemImage";
import { Badge } from "@/components/ui/Badge";
import { Input } from "@/components/ui/Input";
import { MENU_CATEGORIES } from "@/data/mockData";
import { useDemoState } from "@/app/DemoStateContext";
import { formatCurrency } from "@/utils/helpers";

export default function MenuPage() {
  const { menuItems } = useDemoState();
  const { category } = useParams();
  const [search, setSearch] = useState("");
  const [activeCategory, setActiveCategory] = useState<string | null>(category ?? null);

  useEffect(() => {
    setActiveCategory(category ?? null);
  }, [category]);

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
    setActiveCategory(null);
  };

  return (
    <div className="bg-[#f8f2e8]">
      <section className="border-b border-[#dfd2bf] bg-[#fbf7ee]">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
          <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:items-end">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-[#8a5a36]">The Menu</p>
              <h1 className="mt-4 max-w-2xl font-serif text-4xl leading-tight tracking-tight text-[#1e2923] sm:text-5xl lg:text-6xl">
                Seasonal plates, served with care.
              </h1>
              <p className="mt-5 max-w-xl text-base leading-7 text-[#554d41]">
                Explore the full menu by category or search for something specific. Every dish is built
                around seasonal ingredients and the wood fire in our kitchen.
              </p>
            </div>

            <div className="relative max-w-md lg:justify-self-end">
              <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-[#8a7a66]" />
              <Input
                aria-label="Search the menu"
                placeholder="Search dishes, ingredients, or tags..."
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                className="h-12 border-[#cdbb9f] bg-white pl-11 text-[#22201b] shadow-sm"
              />
              <Link
                to="/cart"
                className="mt-3 inline-flex items-center gap-2 text-sm font-medium text-[#1e2923] underline-offset-4 hover:underline lg:absolute lg:bottom-0 lg:mt-0 lg:ml-auto lg:w-max"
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
            <h2 className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#8a7a66]">
              <Utensils className="h-4 w-4" /> Categories
            </h2>
            <div className="mt-4 flex gap-2 overflow-x-auto pb-2 lg:flex-col lg:overflow-visible lg:pb-0">
              <button
                type="button"
                onClick={() => setActiveCategory(null)}
                className={`whitespace-nowrap px-4 py-2.5 text-sm transition-colors ${
                  activeCategory === null
                    ? "bg-[#1e2923] text-[#f7f1e6]"
                    : "border border-[#cdbb9f] bg-[#fbf7ee] text-[#2b2a25] hover:border-[#1e2923]"
                }`}
              >
                All Items
              </button>
              {categories.map((categoryItem) => (
                <button
                  key={categoryItem.id}
                  type="button"
                  onClick={() => setActiveCategory(categoryItem.id)}
                  className={`whitespace-nowrap px-4 py-2.5 text-sm transition-colors ${
                    activeCategory === categoryItem.id
                      ? "bg-[#1e2923] text-[#f7f1e6]"
                      : "border border-[#cdbb9f] bg-[#fbf7ee] text-[#2b2a25] hover:border-[#1e2923]"
                  }`}
                >
                  {categoryItem.name}
                </button>
              ))}
            </div>
            <p className="mt-6 hidden text-xs leading-5 text-[#7c7163] lg:block">
              Prices are before tax, delivery, and any selected modifiers.
            </p>
          </aside>

          <main>
            <div className="flex flex-col gap-2 border-b border-[#dfd2bf] pb-5 sm:flex-row sm:items-end sm:justify-between">
              <h2 className="font-serif text-3xl text-[#1e2923]">{activeCategoryName}</h2>
              <p className="text-sm text-[#7c7163]">
                {filteredItems.length} {filteredItems.length === 1 ? "item" : "items"}
                {activeCategory && search.trim() ? " matching your search" : ""}
              </p>
            </div>

            {filteredItems.length === 0 ? (
              <div className="py-20 text-center">
                <span className="mx-auto grid h-14 w-14 place-items-center rounded-full bg-[#ece2d2] text-[#8a5a36]">
                  <Utensils className="h-6 w-6" />
                </span>
                <h3 className="mt-5 font-serif text-2xl text-[#1e2923]">Nothing on the menu matches that yet.</h3>
                <p className="mx-auto mt-3 max-w-md text-sm leading-6 text-[#5d5549]">
                  Try a different search or clear the category filter to see everything.
                </p>
                <button
                  type="button"
                  onClick={clearFilters}
                  className="mt-6 inline-flex items-center gap-2 rounded-full border border-[#cdbb9f] px-6 py-3 text-sm font-semibold text-[#1e2923] transition-colors hover:bg-[#1e2923] hover:text-[#f7f1e6]"
                >
                  Clear filters
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 gap-x-8 gap-y-10 pt-8 sm:grid-cols-2 xl:grid-cols-3">
                {filteredItems.map((item) => (
                  <article key={item.id} className="group">
                    <Link to={`/product/${item.id}`} className="block">
                      <div className="relative overflow-hidden bg-[#e7dccb]">
                        <MenuItemImage
                          itemId={item.id}
                          alt={item.name}
                          className="aspect-[4/3]"
                          imgClassName="transition-transform duration-700 group-hover:scale-[1.04]"
                        />
                        {item.isSoldOut && (
                          <div className="absolute left-3 top-3 bg-[#6b1f1f] px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-white">
                            Sold out
                          </div>
                        )}
                      </div>
                      <div className="flex items-start justify-between gap-4 pt-4">
                        <div>
                          <h3 className="font-serif text-2xl leading-tight text-[#1e2923] transition-colors group-hover:text-[#8a5a36]">
                            {item.name}
                          </h3>
                          <p className="mt-2 line-clamp-2 text-sm leading-6 text-[#5d5549]">{item.description}</p>
                        </div>
                        <p className="shrink-0 font-serif text-lg text-[#1e2923]">{formatCurrency(item.basePrice)}</p>
                      </div>
                      <div className="mt-3 flex items-center justify-between gap-3">
                        <div className="flex flex-wrap gap-2">
                          {item.tags.slice(0, 2).map((tag) => (
                            <span key={tag} className="text-[9px] font-semibold uppercase tracking-[0.12em] text-[#8a7a66]">
                              {tag}
                            </span>
                          ))}
                        </div>
                        <Badge variant="outline" className="text-[10px]">
                          View dish
                        </Badge>
                      </div>
                    </Link>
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