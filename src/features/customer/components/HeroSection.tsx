import { ArrowRight, Clock, MapPin } from "lucide-react";
import { Link } from "react-router-dom";
import { SiteImage } from "@/components/customer/SiteImage";
import { HERO_IMAGE } from "@/data/siteImages";
import { RESTAURANT } from "@/data/mockData";

export function HeroSection() {
  return (
    <section className="relative isolate overflow-hidden bg-deep-green text-warm-cream">
      <div className="absolute inset-0">
        <SiteImage
          src={HERO_IMAGE}
          alt="The warm dining room at Harbor & Hearth in Boston's Seaport"
          className="h-full w-full"
          imgClassName="scale-105"
          eager
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#07230e] via-[#07230e]/60 to-[#07230e]/30" />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 pb-20 pt-24 sm:px-6 sm:pt-32 lg:px-8 lg:pb-28 lg:pt-40">
        <div className="max-w-4xl">
          <div className="inline-flex flex-wrap items-center gap-x-3 gap-y-2 rounded-full border border-warm-cream/20 bg-warm-cream/10 px-4 py-2 text-[11px] font-medium uppercase tracking-[0.18em] text-[#d8cdba] backdrop-blur-sm">
            <MapPin className="h-3.5 w-3.5" />
            Boston, Massachusetts
            <span className="h-1 w-1 rounded-full bg-lime" aria-hidden="true" />
            Modern American
          </div>

          <p className="mt-8 text-[11px] font-semibold uppercase tracking-[0.32em] text-lime">
            Harbor &amp; Hearth
          </p>

          <h1 className="mt-4 max-w-4xl font-serif text-[2.75rem] leading-[0.98] tracking-tight text-warm-cream sm:text-6xl lg:text-7xl">
            Where the harbor meets the hearth.
          </h1>

          <p className="mt-6 max-w-2xl text-base leading-7 text-[#d8cdba] sm:text-lg">
            A contemporary Boston restaurant serving wood-fired plates, seasonal menus, and a warm room
            made for long evenings. Come for the food, stay for the table.
          </p>

          <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center">
            <Link
              to="/menu"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-lime px-7 py-3.5 text-sm font-semibold text-deep-green transition-colors hover:bg-lime/90"
            >
              Order Online
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              to="/#menu-preview"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-warm-cream/30 px-7 py-3.5 text-sm font-semibold text-warm-cream transition-colors hover:border-lime/60 hover:bg-lime/10 hover:text-deep-green"
            >
              Explore Menu
            </Link>
          </div>

          <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm text-[#b9ad99]">
            <span className="flex items-center gap-2">
              <MapPin className="h-4 w-4 text-lime" />
              {RESTAURANT.address.street}, {RESTAURANT.address.city}, {RESTAURANT.address.state} {RESTAURANT.address.zip}
            </span>
            <span className="flex items-center gap-2">
              <Clock className="h-4 w-4 text-lime" />
              Open daily · 10am–11:30pm
            </span>
          </div>
        </div>
      </div>

      <div className="relative h-px bg-warm-cream/10" />
    </section>
  );
}
