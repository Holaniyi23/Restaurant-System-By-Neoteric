import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { SiteImage } from "@/components/customer/SiteImage";
import { MENU_IMAGES } from "@/data/siteImages";
import { STORY_IMAGE } from "@/data/siteImages";

export function StorySection() {
  return (
    <section id="story" className="bg-[#f8f2e8] py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <div className="relative">
            <div className="overflow-hidden bg-[#e7dccb]">
              <SiteImage
                src={STORY_IMAGE}
                alt="The dining room at Harbor & Hearth, with warm wood and soft daylight"
                className="aspect-[4/5]"
              />
            </div>
            <div className="absolute -bottom-6 -right-3 hidden max-w-[78%] border border-[#d8c7ae] bg-[#fbf7ee] p-5 shadow-sm sm:block lg:-right-6">
              <p className="font-serif text-2xl leading-tight text-[#1e2923]">
                “Cooking with the season, served with care.”
              </p>
              <p className="mt-2 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#8a5a36]">
                The Hearth Kitchen
              </p>
            </div>
          </div>

          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-[#8a5a36]">01 · Our Story</p>
            <h2 className="mt-4 max-w-xl font-serif text-4xl leading-tight tracking-tight text-[#1e2923] sm:text-5xl">
              A neighborhood table with a sea-air view.
            </h2>

            <div className="mt-6 space-y-4 text-base leading-7 text-[#4b453b]">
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

            <div className="mt-8 grid grid-cols-2 gap-6 border-t border-[#dfd2bf] pt-6">
              <div>
                <p className="font-serif text-3xl text-[#1e2923]">Fire</p>
                <p className="mt-1 text-sm leading-6 text-[#5d5549]">
                  Open flame and a brick oven shape the menu, from charred flatbreads to slow-roasted meats.
                </p>
              </div>
              <div>
                <p className="font-serif text-3xl text-[#1e2923]">Season</p>
                <p className="mt-1 text-sm leading-6 text-[#5d5549]">
                  Produce and fish are chosen for the week, not the calendar. The menu moves when the market does.
                </p>
              </div>
            </div>

            <Link
              to="/menu"
              className="group mt-8 inline-flex items-center gap-2 text-sm font-semibold text-[#1e2923] underline-offset-4 hover:underline"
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
            className="h-44 sm:h-56"
          />
          <SiteImage
            src={MENU_IMAGES.item_009}
            alt="Roasted Brussels sprouts with bacon and balsamic"
            className="h-44 sm:h-56"
          />
        </div>
      </div>
    </section>
  );
}