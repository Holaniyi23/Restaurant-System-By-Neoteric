import { Quote } from "lucide-react";

const TESTIMONIALS = [
  {
    quote:
      "We came for a weekday lunch and ended up staying for two hours. The flatbread was excellent, and the room made it feel like a special occasion.",
    name: "Maya R.",
    detail: "Dinner guest · Boston",
  },
  {
    quote:
      "The brick-cooked chicken is the reason I go back. Simple, well cooked, and served with exactly the right amount of attention.",
    name: "Daniel K.",
    detail: "Lunch guest · Cambridge",
  },
  {
    quote:
      "Beautiful food and a genuinely warm room. It is the kind of place you book when you want a dinner to feel easy.",
    name: "Priya S.",
    detail: "Dinner guest · Somerville",
  },
];

export function TestimonialsSection() {
  return (
    <section className="bg-[#f1e9dc] py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-[#8a5a36]">07 · Guest Notes</p>
            <h2 className="mt-4 max-w-2xl font-serif text-4xl leading-tight tracking-tight text-[#1e2923] sm:text-5xl">
              Notes from the table.
            </h2>
          </div>
          <span className="inline-flex w-fit items-center rounded-full border border-[#cdbb9f] bg-[#fbf7ee] px-4 py-2 text-xs font-medium text-[#5d5549]">
            Sample testimonials · Demo content
          </span>
        </div>

        <div className="mt-10 grid gap-8 md:grid-cols-3 md:gap-10">
          {TESTIMONIALS.map((item) => (
            <figure key={item.name} className="border-t border-[#d0c1aa] pt-6">
              <Quote className="h-7 w-7 text-[#b08b62]" aria-hidden="true" />
              <blockquote className="mt-4 font-serif text-xl leading-8 text-[#2b2a25]">“{item.quote}”</blockquote>
              <figcaption className="mt-5 flex items-center justify-between gap-3 text-sm">
                <span className="font-semibold text-[#1e2923]">{item.name}</span>
                <span className="text-xs text-[#7c7163]">{item.detail}</span>
              </figcaption>
              <p className="mt-3 text-[10px] font-semibold uppercase tracking-[0.16em] text-[#9a8b78]">
                Demo testimonial
              </p>
            </figure>
          ))}
        </div>

        <p className="mt-10 max-w-3xl text-xs leading-5 text-[#7c7163]">
          These sample reviews are included to demonstrate the section. They are not verified customer
          feedback and are not intended as real testimonials.
        </p>
      </div>
    </section>
  );
}