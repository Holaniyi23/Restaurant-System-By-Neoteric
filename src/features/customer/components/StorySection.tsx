import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { SiteImage } from "@/components/customer/SiteImage";
import { MENU_IMAGES } from "@/data/siteImages";
import { STORY_IMAGE } from "@/data/siteImages";

export function StorySection() {
  return (
    <section id="story" className="bg-warm-cream py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <div className="relative">
            <div className="overflow-hidden bg-deep-green/20 rounded-xl border border-deep-green/40">
              <SiteImage
                src={STORY_IMAGE}
                alt="The dining room at Harbor & Hearth, with warm wood and soft daylight"
                className="aspect-[4/5]"
              />
            </div>
            <div className="absolute -bottom-6 -right-3 hidden max-w-[78%] border border-lime bg-lime/10 p-5 shadow-lg sm:block lg:-right-6">
              <p className="font-serif text-2xl leading-tight text-deep-green">
                “Cooking with the season, served with care.”
              </p>
              <p className="mt-2 text-[10px] font-semibold uppercase tracking-[0.2em] text-lime">
                The Hearth Kitchen
              </p>
            </div>
          </div>

          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-lime">01 · Our Story</p>
            <h2 className="mt-4 max-w-xl font-serif text-4xl leading-tight tracking-tight text-[#1a1814] sm:text-5xl">
              A neighborhood table with a sea-air view.
            </h2>

            <div className="mt-6 space-y-4 text-base leading-7 text-[#4a4438]">
              <p>
                Harbor &amp; Hearth began with a simple idea: cook for the season, in a room that feels like
                an occasion. The kitchen works with a small set of local farms and fishermen, letting
                wood fire, butter, and acid do much of the talking.
              </p>
              <p>
                Plates change with the market, but the rules stay the same. Honest ingredients, generous
                portions, and no fuss. Our team keeps the room warm without crowding it, and the kitchen
                stays close enough to hear a table decide it needs one more bite.
              </p>
            </div>

            <div className="mt-8 grid grid-cols-2 gap-6 border-t border-deep-green/30 pt-6">
              <div>
                <p className="font-serif text-3xl text-[#1a1814]">Fire</p>
                <p className="mt-1 text-sm leading-6 text-[#4a4438]">
                  Open flame and a brick oven shape the menu, from charred flatbreads to slow-roasted meats.
                </p>
              </div>
              <div>
                <p className="font-serif text-3xl text-[#1a1814]">Season</p>
                <p className="mt-1 text-sm leading-6 text-[#4a4438]">
                  Produce and fish are chosen for the week, not the calendar. The menu moves when the market does.
                </p>
              </div>
            </div>

            <Link
              to="/menu"
              className="group mt-8 inline-flex items-center gap-2 text-sm font-semibold text-[#1a1814] underline-offset-4 hover:underline hover:text-lime"
            >
              Explore the menu
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>
        </div>

        <div className="mt-16 grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:mt-20">
          <SiteImage
            src={MENU_IMAGES.item_011}
            alt="Warm chocolate lava cake with raspberry coulis"
            className="h-44 sm:h-56 rounded-lg border border-deep-green/20"
          />
          <SiteImage
            src={MENU_IMAGES.item_009}
            alt="Roasted Brussels sprouts with bacon and balsamic"
            className="h-44 sm:h-56 rounded-lg border border-deep-green/20"
          />
        </div>
      </div>
    </section>
  );
}
