import { ArrowRight, Clock, Sparkles, Users } from "lucide-react";
import { Link } from "react-router-dom";
import { SiteImage } from "@/components/customer/SiteImage";
import { DINING_IMAGE, DINING_INTERIOR_IMAGE } from "@/data/siteImages";
import { MENU_IMAGES } from "@/data/siteImages";

const POINTS = [
  { icon: Users, title: "The room", body: "Long oak tables, worn leather chairs, and a bar with a view of the harbor. It feels lively without feeling crowded." },
  { icon: Sparkles, title: "The details", body: "Hand-cut fries, house butter, and a bread service that starts before you do. The small things carry the visit." },
  { icon: Clock, title: "The pace", body: "A relaxed lunch and a slower dinner. Reservations are preferred, but walk-ins are welcome when we can seat them." },
];

export function DiningExperience() {
  return (
    <section id="experience" className="bg-deep-green py-20 text-warm-cream sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-lime">04 · The Experience</p>
            <h2 className="mt-4 max-w-xl font-serif text-4xl leading-tight tracking-tight text-warm-cream sm:text-5xl">
              A room that invites you to stay.
            </h2>
            <p className="mt-5 max-w-lg text-base leading-7 text-[#d8cdba]">
              The dining room is built for conversation: warm wood, low light, and a kitchen that is
              close enough to answer the table. Whether you are here for a weekday lunch or a long
              Saturday dinner, the goal is the same, a good meal in a good place.
            </p>

            <div className="mt-8 space-y-5">
              {POINTS.map((point) => (
                <div key={point.title} className="flex gap-4 border-t border-warm-cream/10 pt-5">
                  <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-warm-cream/20 bg-warm-cream/10 text-lime">
                    <point.icon className="h-4 w-4" />
                  </span>
                  <div>
                    <h3 className="font-serif text-xl text-warm-cream">{point.title}</h3>
                    <p className="mt-1 text-sm leading-6 text-[#b9ad99]">{point.body}</p>
                  </div>
                </div>
              ))}
            </div>

            <Link
              to="/reservations"
              className="group mt-9 inline-flex items-center gap-2 text-sm font-semibold text-lime underline-offset-4 hover:underline"
            >
              Reserve a table
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <SiteImage
              src={DINING_IMAGE}
              alt="A spread of dishes prepared at Harbor & Hearth"
              className="col-span-2 aspect-[16/10] rounded-xl border border-deep-green/40"
            />
            <SiteImage
              src={DINING_INTERIOR_IMAGE}
              alt="The dining room at Harbor & Hearth"
              className="aspect-[4/5] rounded-lg border border-deep-green/40"
            />
            <SiteImage
              src={MENU_IMAGES.item_008}
              alt="Truffle fries served in a small dish"
              className="aspect-[4/5] rounded-lg border border-deep-green/40"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
