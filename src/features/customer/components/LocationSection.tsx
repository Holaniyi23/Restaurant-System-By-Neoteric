import { ArrowUpRight, Clock, Mail, MapPin, Phone } from "lucide-react";
import { RESTAURANT } from "@/data/mockData";

const DAYS = [
  ["monday", "Monday"],
  ["tuesday", "Tuesday"],
  ["wednesday", "Wednesday"],
  ["thursday", "Thursday"],
  ["friday", "Friday"],
  ["saturday", "Saturday"],
  ["sunday", "Sunday"],
] as const;

function formatHours(day: string): string {
  const hours = RESTAURANT.openingHours[day as keyof typeof RESTAURANT.openingHours];
  if (!hours) return "Closed";
  if (hours.closed) return "Closed";
  return `${hours.open} – ${hours.close}`;
}

const mapQuery = encodeURIComponent(
  `${RESTAURANT.address.street}, ${RESTAURANT.address.city}, ${RESTAURANT.address.state} ${RESTAURANT.address.zip}`
);
const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${mapQuery}`;

export function LocationSection() {
  return (
    <section id="contact" className="bg-[#1e2923] py-20 text-[#f7f1e6] sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-[#e3c3a0]">08 · Visit</p>
            <h2 className="mt-4 max-w-xl font-serif text-4xl leading-tight tracking-tight text-[#fbf6eb] sm:text-5xl">
              Find us by the water.
            </h2>
            <p className="mt-5 max-w-lg text-base leading-7 text-[#d8cdba]">
              Harbor &amp; Hearth is in Boston's Seaport district, with easy access from the
              surrounding waterfront and downtown. Come by for lunch, dinner, or a special occasion.
            </p>

            <div className="mt-8 grid gap-6 sm:grid-cols-2">
              <div>
                <h3 className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#b9ad99]">Address</h3>
                <address className="mt-3 not-italic text-sm leading-6 text-[#e8dfd0]">
                  {RESTAURANT.address.street}
                  <br />
                  {RESTAURANT.address.city}, {RESTAURANT.address.state} {RESTAURANT.address.zip}
                  <br />
                  {RESTAURANT.address.country}
                </address>
                <div className="mt-5 space-y-2 text-sm">
                  <a href={`tel:${RESTAURANT.phone.replace(/[^\d+]/g, "")}`} className="flex items-center gap-2 text-[#e8dfd0] hover:text-[#f0d3b8]">
                    <Phone className="h-4 w-4 text-[#cf9a6d]" />
                    {RESTAURANT.phone}
                  </a>
                  <a href={`mailto:${RESTAURANT.email}`} className="flex items-center gap-2 text-[#e8dfd0] hover:text-[#f0d3b8]">
                    <Mail className="h-4 w-4 text-[#cf9a6d]" />
                    {RESTAURANT.email}
                  </a>
                </div>
              </div>

              <div>
                <h3 className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#b9ad99]">Opening hours</h3>
                <ul className="mt-3 space-y-2 text-sm">
                  {DAYS.map(([day, label]) => (
                    <li key={day} className="flex items-center justify-between gap-4 border-b border-white/10 py-2 last:border-0">
                      <span className="text-[#d8cdba]">{label}</span>
                      <span className="text-[#f7f1e6]">{formatHours(day)}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <a
              href={mapsUrl}
              target="_blank"
              rel="noreferrer"
              className="group mt-8 inline-flex items-center gap-2 text-sm font-semibold text-[#f0d3b8] underline-offset-4 hover:underline"
            >
              <MapPin className="h-4 w-4" />
              Get directions
              <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
          </div>

          <div className="border border-white/15 bg-white/[0.04] p-6 sm:p-10">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#e3c3a0]">Restaurant details</p>
                <h3 className="mt-2 font-serif text-3xl text-[#fbf6eb]">Harbor &amp; Hearth</h3>
              </div>
              <span className="rounded-full border border-white/20 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.16em] text-[#e8cdb0]">
                Demo listing
              </span>
            </div>

            <dl className="mt-8 space-y-5 text-sm">
              <div>
                <dt className="flex items-center gap-2 text-[#b9ad99]">
                  <MapPin className="h-4 w-4" /> Location
                </dt>
                <dd className="mt-1 text-[#e8dfd0]">
                  {RESTAURANT.address.street}, {RESTAURANT.address.city}, {RESTAURANT.address.state} {RESTAURANT.address.zip}
                </dd>
              </div>
              <div>
                <dt className="flex items-center gap-2 text-[#b9ad99]">
                  <Phone className="h-4 w-4" /> Phone
                </dt>
                <dd className="mt-1">
                  <a href={`tel:${RESTAURANT.phone.replace(/[^\d+]/g, "")}`} className="text-[#e8dfd0] hover:text-[#f0d3b8]">
                    {RESTAURANT.phone}
                  </a>
                </dd>
              </div>
              <div>
                <dt className="flex items-center gap-2 text-[#b9ad99]">
                  <Mail className="h-4 w-4" /> Email
                </dt>
                <dd className="mt-1">
                  <a href={`mailto:${RESTAURANT.email}`} className="text-[#e8dfd0] hover:text-[#f0d3b8]">
                    {RESTAURANT.email}
                  </a>
                </dd>
              </div>
              <div>
                <dt className="flex items-center gap-2 text-[#b9ad99]">
                  <Clock className="h-4 w-4" /> Hours
                </dt>
                <dd className="mt-1 text-[#e8dfd0]">
                  Daily service, with a later weekend finish. Full hours are listed above.
                </dd>
              </div>
            </dl>

            <p className="mt-8 border-t border-white/10 pt-5 text-xs leading-5 text-[#b9ad99]">
              Contact details and hours are demo information for this prototype. The restaurant is not a
              live booking or payment system.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}