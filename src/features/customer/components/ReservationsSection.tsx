import { ArrowRight, CalendarDays, Clock, Phone } from "lucide-react";
import { Link } from "react-router-dom";
import { SiteImage } from "@/components/customer/SiteImage";
import { RESERVATION_IMAGE } from "@/data/siteImages";
import { RESTAURANT } from "@/data/mockData";

export function ReservationsSection() {
  return (
    <section id="reservations" className="bg-warm-cream py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid overflow-hidden border border-deep-green/30 bg-deep-green lg:grid-cols-2">
          <div className="relative min-h-[320px] overflow-hidden">
            <SiteImage
              src={RESERVATION_IMAGE}
              alt="The dining room at Harbor & Hearth, ready for guests"
              className="absolute inset-0 h-full w-full"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#07230e]/80 to-transparent" />
            <div className="absolute bottom-6 left-6 right-6 text-warm-cream">
              <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-lime">Reservations</p>
              <p className="mt-2 font-serif text-3xl leading-tight">A table for the people you want to see.</p>
            </div>
          </div>

          <div className="p-6 sm:p-10 lg:p-14">
            <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-lime">05 · Reservations</p>
            <h2 className="mt-4 font-serif text-4xl leading-tight tracking-tight text-warm-cream sm:text-5xl">
              Save a seat for the evening.
            </h2>
            <p className="mt-5 max-w-lg text-base leading-7 text-[#d8cdba]">
              Choose a date, time, and party size. This demo sends a reservation request to the restaurant;
              it is not a confirmed booking until the restaurant responds.
            </p>

            <div className="mt-7 flex flex-col gap-3 border-y border-deep-green/40 py-5 sm:flex-row sm:items-center sm:justify-between">
              <span className="flex items-center gap-2 text-sm text-[#d8cdba]">
                <Phone className="h-4 w-4 text-lime" />
                {RESTAURANT.phone}
              </span>
              <span className="flex items-center gap-2 text-sm text-[#d8cdba]">
                <Clock className="h-4 w-4 text-lime" />
                Walk-ins welcome when available
              </span>
            </div>

            <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center">
              <Link
                to="/reservations"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-lime px-7 py-3.5 text-sm font-semibold text-deep-green transition-colors hover:bg-lime/90"
              >
                <CalendarDays className="h-4 w-4" />
                Request a Table
              </Link>
              <Link
                to="/#contact"
                className="inline-flex items-center justify-center gap-2 text-sm font-semibold text-warm-cream underline-offset-4 hover:underline hover:text-lime"
              >
                Ask a question
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>

            <p className="mt-6 text-xs leading-5 text-[#a99e8c]">
              Demo note: reservation requests are stored locally and do not send an email or call.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
