import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Menu, Phone, ShoppingBag, X } from "lucide-react";
import { useDemoState } from "@/app/DemoStateContext";
import { RESTAURANT } from "@/data/mockData";

const NAV_ITEMS = [
  { label: "Home", to: "/" },
  { label: "Our Story", to: "/#story" },
  { label: "Menu", to: "/menu" },
  { label: "Reservations", to: "/reservations" },
  { label: "Gallery", to: "/#gallery" },
  { label: "Contact", to: "/#contact" },
];

export function SiteHeader() {
  const { cart } = useDemoState();
  const [open, setOpen] = useState(false);
  const itemCount = cart.items.reduce((sum, item) => sum + Math.max(1, Math.floor(item.quantity ?? 1)), 0);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [open]);

  return (
    <header className="sticky top-0 z-40 border-b border-deep-green/20 bg-deep-green/95 backdrop-blur-md">
      <div className="mx-auto flex h-[74px] max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <Link to="/" className="group flex min-w-0 items-center gap-3" aria-label="Harbor and Hearth, home">
          <div className="flex shrink-0 items-center justify-center rounded-full bg-white p-1">
            <img
              src="/assets/brand/Harbor%20%26%20Hearth%20Brand%20Identity%20logo.png"
              alt="Harbor & Hearth"
              className="h-10 w-auto shrink-0 object-contain"
            />
          </div>
          <span className="min-w-0 leading-none">
            <span className="block font-serif text-xl tracking-tight text-warm-cream">Harbor &amp; Hearth</span>
            <span className="mt-1 block text-[9px] font-medium uppercase tracking-[0.24em] text-[#d8cdba]">
              Boston · Seaport
            </span>
          </span>
        </Link>

        <nav className="hidden items-center gap-6 lg:flex" aria-label="Primary navigation">
          {NAV_ITEMS.map((item) => (
            <Link
              key={item.label}
              to={item.to}
              className="relative py-2 text-sm font-medium text-[#d8cdba] transition-colors after:absolute after:bottom-0 after:left-0 after:h-px after:w-0 after:bg-lime after:transition-all after:duration-300 hover:text-warm-cream hover:after:w-full"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2 sm:gap-3">
          <a
            href={`tel:${RESTAURANT.phone.replace(/[^\d+]/g, "")}`}
            className="hidden items-center gap-2 text-sm text-[#d8cdba] transition-colors hover:text-warm-cream xl:flex"
          >
            <Phone className="h-4 w-4 text-lime" />
            {RESTAURANT.phone}
          </a>

          <Link
            to="/menu"
            className="hidden items-center gap-2 rounded-full bg-lime px-5 py-2.5 text-sm font-medium text-deep-green transition-colors hover:bg-lime/90 md:inline-flex"
          >
            Order Online
            <ArrowRight className="h-4 w-4" />
          </Link>

          <Link
            to="/cart"
            className="relative grid h-10 w-10 place-items-center rounded-full border border-warm-cream/30 text-warm-cream transition-colors hover:border-lime hover:bg-lime/20"
            aria-label={`Cart, ${itemCount} ${itemCount === 1 ? "item" : "items"}`}
          >
            <ShoppingBag className="h-[18px] w-[18px]" />
            {itemCount > 0 && (
              <span className="absolute -right-1 -top-1 grid h-5 min-w-5 place-items-center rounded-full bg-lime px-1 text-[10px] font-semibold text-deep-green">
                {itemCount}
              </span>
            )}
          </Link>

          <button
            type="button"
            onClick={() => setOpen((value) => !value)}
            className="grid h-10 w-10 place-items-center rounded-full border border-warm-cream/30 text-warm-cream transition-colors hover:bg-lime/20 lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-navigation"
            aria-label={open ? "Close navigation menu" : "Open navigation menu"}
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {open && (
        <div id="mobile-navigation" className="border-t border-deep-green/30 bg-deep-green lg:hidden">
          <nav className="mx-auto max-w-7xl space-y-1 px-4 py-4 sm:px-6" aria-label="Mobile navigation">
            {NAV_ITEMS.map((item) => (
              <Link
                key={item.label}
                to={item.to}
                onClick={() => setOpen(false)}
                className="flex items-center justify-between rounded-md px-3 py-3 text-base font-medium text-warm-cream transition-colors hover:bg-lime/20"
              >
                {item.label}
                <ArrowRight className="h-4 w-4 text-lime" />
              </Link>
            ))}
            <div className="grid gap-2 pt-3 sm:grid-cols-2">
              <Link
                to="/menu"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-lime px-5 py-3 text-sm font-semibold text-deep-green"
              >
                Order Online
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                to="/cart"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-warm-cream/30 px-5 py-3 text-sm font-medium text-warm-cream"
              >
                <ShoppingBag className="h-4 w-4" />
                View{cart.items.length > 0 ? ` cart (${itemCount})` : " cart"}
              </Link>
            </div>
            <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-deep-green/30 pt-4 text-xs text-[#a99e8c]">
              <span className="inline-flex items-center gap-1.5">
                <Phone className="h-3.5 w-3.5 text-lime" />
                <span className="text-warm-cream">+1 (617) 555-0142</span>
              </span>
              <span className="text-warm-cream">Boston, MA</span>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
