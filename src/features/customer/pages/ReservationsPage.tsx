import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, CalendarDays, CheckCircle2, Clock, Phone } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Input, Label, Textarea } from "@/components/ui/Input";
import { useDemoState } from "@/app/DemoStateContext";
import { RESTAURANT } from "@/data/mockData";

const TIMES = Array.from({ length: 21 }, (_, index) => {
  const hour = 11 + Math.floor(index / 2);
  const minute = index % 2 === 0 ? "00" : "30";
  return `${String(hour).padStart(2, "0")}:${minute}`;
});

function localDate(): string {
  return new Date().toLocaleDateString("en-CA");
}

interface FormState {
  name: string;
  phone: string;
  email: string;
  date: string;
  time: string;
  partySize: number;
  notes: string;
}

const EMPTY_FORM: FormState = {
  name: "",
  phone: "",
  email: "",
  date: localDate(),
  time: "18:00",
  partySize: 2,
  notes: "",
};

export default function ReservationsPage() {
  const { createReservation } = useDemoState();
  const [form, setForm] = useState<FormState>(EMPTY_FORM);
  const [submitted, setSubmitted] = useState<{ id: string; date: string; time: string; partySize: number } | null>(null);
  const [error, setError] = useState("");

  const update = (key: keyof FormState, value: string | number) => {
    setForm((current) => ({ ...current, [key]: value }));
    setError("");
  };

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    if (!form.name.trim() || !form.phone.trim() || !form.date || !form.time) {
      setError("Please add your name, phone number, date, and time.");
      return;
    }
    if (form.partySize < 1 || form.partySize > 12) {
      setError("Please choose a party size between 1 and 12.");
      return;
    }

    const reservation = {
      id: `res_demo_${Date.now()}`,
      customerId: "guest_demo",
      customerName: form.name.trim(),
      customerPhone: form.phone.trim(),
      date: form.date,
      time: form.time,
      partySize: form.partySize,
      tableId: null,
      tableNumber: null,
      status: "pending" as const,
      notes: form.notes.trim() || null,
      createdAt: new Date().toISOString(),
    };

    createReservation(reservation);
    setSubmitted({ id: reservation.id, date: reservation.date, time: reservation.time, partySize: reservation.partySize });
    setForm(EMPTY_FORM);
  };

  if (submitted) {
    return (
      <div className="bg-white">
        <section className="mx-auto max-w-3xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
          <Link to="/" className="inline-flex items-center gap-2 text-sm font-medium text-[#4a4438] hover:text-lime">
            <ArrowLeft className="h-4 w-4" /> Back to home
          </Link>

          <div className="mt-10 border border-deep-green/20 p-6 sm:p-10 text-[#1a1814]">
            <div className="flex h-14 w-14 items-center justify-center rounded-full bg-deep-green text-warm-cream">
              <CheckCircle2 className="h-7 w-7" />
            </div>
            <p className="mt-6 text-[11px] font-semibold uppercase tracking-[0.22em] text-terracotta">Demo request received</p>
            <h1 className="mt-3 font-serif text-4xl leading-tight text-[#1a1814]">Thank you. Your request is in.</h1>
            <p className="mt-4 text-base leading-7 text-[#4a4438]">
              This is a demo reservation request, not a confirmed booking. The restaurant would normally
              respond to confirm the table. No email or call was sent.
            </p>

            <div className="mt-8 grid gap-4 sm:grid-cols-3">
              <div className="border border-deep-green/20 p-4 bg-deep-green/5">
                <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#a99e8c]">Request</p>
                <p className="mt-2 font-mono text-sm text-[#1a1814]">{submitted.id}</p>
              </div>
              <div className="border border-deep-green/20 p-4 bg-deep-green/5">
                <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#a99e8c]">Date &amp; time</p>
                <p className="mt-2 text-sm font-medium text-[#1a1814]">
                  {new Date(`${submitted.date}T${submitted.time}`).toLocaleString("en-US", {
                    weekday: "short",
                    month: "short",
                    day: "numeric",
                    hour: "numeric",
                    minute: "2-digit",
                  })}
                </p>
              </div>
              <div className="border border-deep-green/20 p-4 bg-deep-green/5">
                <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#a99e8c]">Party size</p>
                <p className="mt-2 text-sm font-medium text-[#1a1814]">
                  {submitted.partySize} {submitted.partySize === 1 ? "guest" : "guests"}
                </p>
              </div>
            </div>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Button onClick={() => setSubmitted(null)} className="bg-lime text-deep-green hover:bg-lime/90">
                Make another request
              </Button>
              <Button variant="outline" onClick={() => (window.location.href = "/")} className="border-deep-green/30 text-[#1a1814] hover:bg-deep-green/10">
                Back to home
              </Button>
            </div>
          </div>
        </section>
      </div>
    );
  }

  return (
    <div className="bg-white">
      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
        <Link to="/" className="inline-flex items-center gap-2 text-sm font-medium text-[#4a4438] hover:text-lime">
          <ArrowLeft className="h-4 w-4" /> Back to home
        </Link>

        <div className="mt-8 grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-terracotta">Reservations</p>
            <h1 className="mt-4 font-serif text-4xl leading-tight tracking-tight text-[#1a1814] sm:text-5xl">
              Save a seat for your next visit.
            </h1>
            <p className="mt-5 max-w-xl text-base leading-7 text-[#4a4438]">
              Tell us when you would like to come and how many people will be with you. This demo form
              creates a local reservation request; it does not send a booking confirmation.
            </p>

            {error && (
              <p role="alert" className="mt-4 border border-terracotta/30 bg-terracotta/10 px-4 py-3 text-sm text-terracotta">
                {error}
              </p>
            )}

            <form onSubmit={handleSubmit} className="mt-8 space-y-5">
              <div className="grid gap-5 sm:grid-cols-2">
                <div className="sm:col-span-2">
                  <Label htmlFor="name">Name</Label>
                  <Input
                    id="name"
                    autoComplete="name"
                    value={form.name}
                    onChange={(event) => update("name", event.target.value)}
                    placeholder="Your full name"
                    className="mt-2 border-deep-green/30 bg-warm-cream text-[#1a1814] placeholder:text-[#4a4438] focus:border-lime"
                    required
                  />
                </div>
                <div>
                  <Label htmlFor="phone">Phone</Label>
                  <Input
                    id="phone"
                    type="tel"
                    autoComplete="tel"
                    value={form.phone}
                    onChange={(event) => update("phone", event.target.value)}
                    placeholder="(617) 555-0123"
                    className="mt-2 border-deep-green/30 bg-warm-cream text-[#1a1814] placeholder:text-[#4a4438] focus:border-lime"
                    required
                  />
                </div>
                <div>
                  <Label htmlFor="email">Email (optional)</Label>
                  <Input
                    id="email"
                    type="email"
                    autoComplete="email"
                    value={form.email}
                    onChange={(event) => update("email", event.target.value)}
                    placeholder="you@example.com"
                    className="mt-2 border-deep-green/30 bg-warm-cream text-[#1a1814] placeholder:text-[#4a4438] focus:border-lime"
                  />
                </div>
                <div>
                  <Label htmlFor="date">Date</Label>
                  <Input
                    id="date"
                    type="date"
                    min={localDate()}
                    value={form.date}
                    onChange={(event) => update("date", event.target.value)}
                    className="mt-2 border-deep-green/30 bg-warm-cream text-[#1a1814] placeholder:text-[#4a4438] focus:border-lime"
                    required
                  />
                </div>
                <div>
                  <Label htmlFor="time">Time</Label>
                  <select
                    id="time"
                    value={form.time}
                    onChange={(event) => update("time", event.target.value)}
                    className="mt-2 flex h-10 w-full rounded-md border border-deep-green/30 bg-warm-cream px-3 py-2 text-sm text-[#1a1814] focus:border-lime"
                  >
                    {TIMES.map((time) => (
                      <option key={time} value={time}>
                        {new Date(`2000-01-01T${time}`).toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit" })}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <Label htmlFor="partySize">Party size</Label>
                  <Input
                    id="partySize"
                    type="number"
                    min={1}
                    max={12}
                    value={form.partySize}
                    onChange={(event) => update("partySize", Number(event.target.value))}
                    className="mt-2 border-deep-green/30 bg-warm-cream text-[#1a1814] placeholder:text-[#4a4438] focus:border-lime"
                    required
                  />
                </div>
                <div className="sm:col-span-2">
                  <Label htmlFor="notes">Notes (optional)</Label>
                  <Textarea
                    id="notes"
                    value={form.notes}
                    onChange={(event) => update("notes", event.target.value)}
                    placeholder="Allergies, seating preferences, or a special occasion"
                    className="mt-2 border-deep-green/30 bg-warm-cream text-[#1a1814] placeholder:text-[#4a4438] focus:border-lime"
                  />
                </div>
              </div>

              <Button type="submit" size="lg" className="w-full sm:w-auto bg-lime text-deep-green hover:bg-lime/90">
                Submit demo request
              </Button>
            </form>
          </div>

          <aside className="border border-deep-green/20 p-6 sm:p-8 text-[#1a1814]">
            <div className="flex items-center gap-3">
              <span className="grid h-11 w-11 place-items-center rounded-full bg-deep-green text-warm-cream">
                <CalendarDays className="h-5 w-5" />
              </span>
              <div>
                <h2 className="font-serif text-2xl text-[#1a1814]">Good to know</h2>
                <p className="text-sm text-[#4a4438]">A few details before you request a table.</p>
              </div>
            </div>

            <ul className="mt-6 space-y-4 text-sm">
              <li className="flex gap-3 border-t border-deep-green/20 pt-4">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-terracotta" />
                <span>
                  <span className="font-medium text-[#1a1814]">Service hours.</span>{" "}
                  Lunch and dinner service daily, with a later finish on weekends.
                </span>
              </li>
              <li className="flex gap-3 border-t border-deep-green/20 pt-4">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-terracotta" />
                <span>
                  <span className="font-medium text-[#1a1814]">Need to change something?</span>{" "}
                  Call {RESTAURANT.phone}. This demo does not place the request with the restaurant.
                </span>
              </li>
              <li className="flex gap-3 border-t border-deep-green/20 pt-4">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-terracotta" />
                <span>
                  <span className="font-medium text-[#1a1814]">Large parties.</span>{" "}
                  For groups above 12, please call the restaurant directly.
                </span>
              </li>
            </ul>

            <div className="mt-6 border-t border-deep-green/20 pt-5">
              <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#a99e8c]">Demo notice</p>
              <p className="mt-2 text-xs leading-5 text-[#4a4438]">
                Reservation requests are stored in this browser session's demo state. They are not a
                confirmed booking and do not send email or phone notifications.
              </p>
            </div>
          </aside>
        </div>
      </section>
    </div>
  );
}
