import { ArrowRight, CalendarDays, Clock, Phone } from "lucide-react";
import { Link } from "react-router-dom";
import { SiteImage } from "@/components/customer/SiteImage";
import { RESERVATION_IMAGE } from "@/data/siteImages";
import { RESTAURANT } from "@/data/mockData";

export function ReservationsSection() {
  return (
    <section id="reservations" className="bg-[#f1e9dc] py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid overflow-hidden border border-[#d8c7ae] bg-[#fbf7ee] lg:grid-cols-2">
          <div className="relative min-h-[320px] overflow-hidden">
            <SiteImage
              src={RESERVATION_IMAGE}
              alt="The dining room at Harbor & Hearth, ready for guests"
              className="absolute inset-0 h-full w-full"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#161d18]/70 to-transparent" />
            <div className="absolute bottom-6 left-6 right-6 text-[#f8f2e8]">
              <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#e8cdb0]">Reservations</p>
              <p className="mt-2 font-serif text-3xl leading-tight">A table for the people you want to see.</p>
            </div>
          </div>

          <div className="p-6 sm:p-10 lg:p-14">
            <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-[#8a5a36]">05 · Reservations</p>
            <h2 className="mt-4 font-serif text-4xl leading-tight tracking-tight text-[#1e2923] sm:text-5xl">
              Save a seat for the evening.
            </h2>
            <p className="mt-5 max-w-lg text-base leading-7 text-[#554d41]">
              Choose a date, time, and party size. This demo sends a reservation request to the restaurant;
              it is not a confirmed booking until the restaurant responds.
            </p>

            <div className="mt-7 flex flex-col gap-3 border-y border-[#e0d3c1] py-5 sm:flex-row sm:items-center sm:justify-between">
              <span className="flex items-center gap-2 text-sm text-[#3b342b]">
                <Phone className="h-4 w-4 text-[#8a5a36]" />
                {RESTAURANT.phone}
              </span>
              <span className="flex items-center gap-2 text-sm text-[#3b342b]">
                <Clock className="h-4 w-4 text-[#8a5a36]" />
                Walk-ins welcome when available
              </span>
            </div>

            <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center">
              <Link
                to="/reservations"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-[#1e2923] px-7 py-3.5 text-sm font-semibold text-[#f7f1e6] transition-colors hover:bg-[#314035]"
              >
                <CalendarDays className="h-4 w-4" />
                Request a Table
              </Link>
              <Link
                to="/#contact"
                className="inline-flex items-center justify-center gap-2 text-sm font-semibold text-[#1e2923] underline-offset-4 hover:underline"
              >
                Ask a question
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>

            <p className="mt-6 text-xs leading-5 text-[#7c7163]">
              Demo note: reservation requests are stored locally and do not send an email or call.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}