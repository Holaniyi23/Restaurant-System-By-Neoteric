import { Link } from "react-router-dom";
import { Clock, Mail, MapPin, Phone } from "lucide-react";
import { MENU_CATEGORIES, RESTAURANT } from "@/data/mockData";

const EXPLORE_LINKS = [
  { label: "Home", to: "/" },
  { label: "Our Story", to: "/#story" },
  { label: "Menu", to: "/menu" },
  { label: "Reservations", to: "/reservations" },
  { label: "Gallery", to: "/#gallery" },
  { label: "Contact", to: "/#contact" },
];

function formatDay(day: string): string {
  const hours = RESTAURANT.openingHours[day as keyof typeof RESTAURANT.openingHours];
  if (!hours || hours.closed) return "Closed";
  return `${hours.open} – ${hours.close}`;
}

export function SiteFooter() {
  return (
    <footer className="bg-[#1c231f] text-[#e8dfd0]">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1.1fr_1.2fr]">
          <div>
            <div className="flex items-center gap-3">
            <img
              src="/assets/brand/Harbor%20%26%20Hearth%20Brand%20Identitylogo2.png"
              alt="Harbor & Hearth"
              className="h-10 w-auto shrink-0 object-contain"
            />
              <span className="leading-none">
                <span className="block font-serif text-xl tracking-tight text-[#f7f1e6]">Harbor &amp; Hearth</span>
                <span className="mt-1 block text-[9px] font-medium uppercase tracking-[0.24em] text-[#b9ad99]">
                  Boston · Seaport
                </span>
              </span>
            </div>
            <p className="mt-5 max-w-sm text-sm leading-6 text-[#cfc4b2]">
              A contemporary Boston restaurant built around wood-fired cooking, seasonal produce, and a warm
              room that feels like a dinner party. This site is a demonstration experience.
            </p>
            <span className="mt-5 inline-flex items-center rounded-full border border-[#4b554b] px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.18em] text-[#d8cdba]">
              Demo restaurant
            </span>
          </div>

          <nav aria-label="Footer navigation">
            <h2 className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#b9ad99]">Explore</h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              {EXPLORE_LINKS.map((link) => (
                <li key={link.label}>
                  <Link to={link.to} className="text-[#e8dfd0] transition-colors hover:text-[#f0d3b8]">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Footer menu">
            <h2 className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#b9ad99]">Menu</h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              {MENU_CATEGORIES.filter((category) => category.isActive).map((category) => (
                <li key={category.id}>
                  <Link to={`/menu/${category.id}`} className="text-[#e8dfd0] transition-colors hover:text-[#f0d3b8]">
                    {category.name}
                  </Link>
                </li>
              ))}
              <li>
                <Link to="/menu" className="font-medium text-[#f0d3b8]">
                  View Full Menu
                </Link>
              </li>
            </ul>
          </nav>

          <div>
            <h2 className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#b9ad99]">Visit</h2>
            <ul className="mt-4 space-y-3 text-sm text-[#d8cdba]">
              <li className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#cf9a6d]" />
                <span>
                  {RESTAURANT.address.street}
                  <br />
                  {RESTAURANT.address.city}, {RESTAURANT.address.state} {RESTAURANT.address.zip}
                </span>
              </li>
              <li className="flex items-start gap-3">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[#cf9a6d]" />
                <a href={`tel:${RESTAURANT.phone.replace(/[^\d+]/g, "")}`} className="transition-colors hover:text-[#f0d3b8]">
                  {RESTAURANT.phone}
                </a>
              </li>
              <li className="flex items-start gap-3">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-[#cf9a6d]" />
                <a href={`mailto:${RESTAURANT.email}`} className="transition-colors hover:text-[#f0d3b8]">
                  {RESTAURANT.email}
                </a>
              </li>
              <li className="flex items-start gap-3">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#cf9a6d]" />
                <span>
                  Mon–Wed {formatDay("monday")} · Thu {formatDay("thursday")}
                  <br />
                  Fri–Sat {formatDay("friday")} · Sun {formatDay("sunday")}
                </span>
              </li>
            </ul>
            <Link
              to="/reservations"
              className="mt-5 inline-flex items-center gap-2 text-sm font-medium text-[#f0d3b8] underline-offset-4 hover:underline"
            >
              Reserve a table
            </Link>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-[#3b443c] py-6 text-xs text-[#a99e8c] md:flex-row md:items-center md:justify-between">
          <p>© 2026 Harbor &amp; Hearth. All rights reserved.</p>
          <p>Restaurant System By Neoteric · Demo prototype · Prices in USD</p>
          <p>Taxes and fees are calculated at checkout. No payment is processed in this demo.</p>
        </div>
      </div>
    </footer>
  );
}