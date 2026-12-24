import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { SiteImage } from "@/components/customer/SiteImage";
import { MENU_IMAGES } from "@/data/siteImages";
import { MENU_CATEGORIES } from "@/data/mockData";
import { useDemoState } from "@/app/DemoStateContext";

export function MenuPreview() {
  const { menuItems } = useDemoState();

  const categories = MENU_CATEGORIES.filter((category) => category.isActive).map((category) => ({
    ...category,
    count: menuItems.filter((item) => item.categoryId === category.id && item.isAvailable && !item.isSoldOut).length,
  }));

  return (
    <section id="menu-preview" className="bg-warm-cream py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-lime">03 · Menu</p>
            <h2 className="mt-4 max-w-xl font-serif text-4xl leading-tight tracking-tight text-[#1a1814] sm:text-5xl">
              A short menu, made to be lingered over.
            </h2>
            <p className="mt-5 max-w-lg text-base leading-7 text-[#4a4438]">
              Starters, mains, seafood, sides, and sweets, with a seasonal rotation that keeps the
              experience familiar and new. Browse by category or search the full menu.
            </p>

            <div className="mt-8 flex flex-wrap gap-2">
              {categories.map((category) => (
                <Link
                  key={category.id}
                  to={`/menu/${category.id}`}
                  className="inline-flex items-center gap-2 rounded-full border border-deep-green/30 px-4 py-2 text-sm font-medium text-[#1a1814] transition-colors hover:border-lime hover:bg-lime hover:text-deep-green"
                >
                  {category.name}
                  <span className="text-[10px] text-[#4a4438] transition-colors hover:text-deep-green">{category.count}</span>
                </Link>
              ))}
            </div>

            <Link
              to="/menu"
              className="group mt-9 inline-flex items-center gap-3 rounded-full bg-lime px-7 py-3.5 text-sm font-semibold text-deep-green transition-colors hover:bg-lime/90"
            >
              View Full Menu
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>

          <div className="relative">
            <div className="overflow-hidden bg-deep-green/10 rounded-xl border border-deep-green/20">
              <SiteImage
                src={MENU_IMAGES.item_005}
                alt="The New York Strip Steak with herb butter"
                className="aspect-[4/3]"
              />
            </div>
            <div className="absolute -bottom-6 -left-4 max-w-[82%] bg-deep-green p-6 text-warm-cream shadow-2xl sm:-left-6">
              <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-lime">Seasonal · Boston</p>
              <p className="mt-2 font-serif text-2xl leading-tight">The menu changes with the market.</p>
              <p className="mt-2 text-sm leading-6 text-[#d8cdba]">
                Our chef builds each season around what is best on the day.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
