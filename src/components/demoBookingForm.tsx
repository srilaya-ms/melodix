"use client";

import { useState } from "react";
import { toast } from "sonner";
import { Calendar } from "@/components/ui/calendar";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { instruments, timeSlots, closedDays } from "@/Data/demo";
import { bookDemo } from "@/app/actions/bookDemo";
import { cn } from "@/lib/utils";

const fieldClass =
  "h-11 border-white/10 bg-black text-white placeholder:text-neutral-500 focus-visible:border-sky-300/50";

// Local YYYY-MM-DD, avoiding the timezone shift that toISOString() causes
function toDateString(d: Date) {
  const month = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${d.getFullYear()}-${month}-${day}`;
}

function Chip({
  selected,
  onClick,
  children,
}: {
  selected: boolean;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      aria-pressed={selected}
      onClick={onClick}
      className={cn(
        "rounded-full border px-4 py-2 text-sm transition-colors",
        selected
          ? "border-white bg-white text-black"
          : "border-white/10 bg-black text-neutral-300 hover:bg-white/10"
      )}
    >
      {children}
    </button>
  );
}

export function DemoBookingForm({
  defaultInstrument,
}: {
  defaultInstrument?: string;
}) {
  const [instrument, setInstrument] = useState<string | undefined>(
    defaultInstrument
  );
  const [date, setDate] = useState<Date | undefined>();
  const [slot, setSlot] = useState<string | undefined>();
  const [age, setAge] = useState("");

  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const isMinor = age !== "" && Number(age) < 18;

  {/*function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    if (!instrument || !date || !slot) {
      toast.error("Please choose an instrument, a date and a time slot.");
      return;
    }

    const form = new FormData(e.currentTarget);
    const request = {
      studentName: form.get("studentName"),
      phone: form.get("phone"),
      email: form.get("email") || null,
      age: age ? Number(age) : null,
      guardianName: form.get("guardianName") || null,
      instrument,
      preferredDate: toDateString(date),
      preferredSlot: slot,
      message: form.get("message") || null,
    };

    console.log("Demo request (not sent yet):", request);
    toast.success("Form works. Saving and email come in the next steps.");
  }  */}

async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
  e.preventDefault();

  if (!instrument || !date || !slot) {
    toast.error("Please choose an instrument, a date and a time slot.");
    return;
  }

  const formEl = e.currentTarget; // must be captured before the await
  const form = new FormData(formEl);

  setPending(true);
  const result = await bookDemo({
    studentName: String(form.get("studentName") ?? ""),
    phone: String(form.get("phone") ?? ""),
    email: String(form.get("email") ?? "") || null,
    age: age ? Number(age) : null,
    guardianName: String(form.get("guardianName") ?? "") || null,
    instrument,
    preferredDate: toDateString(date),
    preferredSlot: slot,
    message: String(form.get("message") ?? "") || null,
    website: String(form.get("website") ?? ""),
  });
  setPending(false);

  if (result.ok) {
    toast.success(result.message);
    formEl.reset();
    setInstrument(defaultInstrument);
    setDate(undefined);
    setSlot(undefined);
    setAge("");
  } else {
    toast.error(result.message);
  }
}




  const [pending, setPending] = useState(false);

  return (
    <form onSubmit={handleSubmit} className="space-y-10">
      <input
        name="website"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        className="absolute left-[-9999px]"
      />
      {/* Student details */}
      <section className="space-y-4">
        <h2 className="text-lg font-semibold text-white">Student details</h2>
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="space-y-2">
            <Label htmlFor="studentName">Student name</Label>
            <Input
              id="studentName"
              name="studentName"
              required
              placeholder="Full name"
              className={fieldClass}
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="phone">Phone</Label>
            <Input
              id="phone"
              name="phone"
              type="tel"
              required
              pattern="[0-9+\s\-]{7,15}"
              title="Enter a valid phone number"
              placeholder="+91 98765 43210"
              className={fieldClass}
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="age">
              Age <span className="text-neutral-500">(optional)</span>
            </Label>
            <Input
              id="age"
              type="number"
              min={3}
              max={99}
              value={age}
              onChange={(e) => setAge(e.target.value)}
              placeholder="e.g. 12"
              className={fieldClass}
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="email">
              Email <span className="text-neutral-500">(optional)</span>
            </Label>
            <Input
              id="email"
              name="email"
              type="email"
              placeholder="you@example.com"
              className={fieldClass}
            />
          </div>
          {isMinor && (
            <div className="space-y-2 sm:col-span-2">
              <Label htmlFor="guardianName">Parent / guardian name</Label>
              <Input
                id="guardianName"
                name="guardianName"
                required
                placeholder="Parent or guardian's name"
                className={fieldClass}
              />
            </div>
          )}
        </div>
      </section>

      {/* Instrument */}
      <section className="space-y-4">
        <h2 className="text-lg font-semibold text-white">Choose an instrument</h2>
        <div className="flex flex-wrap gap-3">
          {instruments.map((name) => (
            <Chip
              key={name}
              selected={instrument === name}
              onClick={() => setInstrument(name)}
            >
              {name}
            </Chip>
          ))}
        </div>
      </section>

      {/* Date and time */}
      <section className="space-y-4">
        <h2 className="text-lg font-semibold text-white">Pick a date and time</h2>
        <div className="grid gap-6 md:grid-cols-[auto_1fr]">
          <Calendar
            mode="single"
            selected={date}
            onSelect={setDate}
            disabled={[{ before: today }, { dayOfWeek: closedDays }]}
            className="mx-auto w-fit rounded-xl border border-white/10 bg-black p-2 md:mx-0"
          />
          <div>
            {date ? (
              <>
                <p className="mb-3 text-sm text-neutral-400">
                  Available times on{" "}
                  {date.toLocaleDateString("en-IN", {
                    weekday: "long",
                    day: "numeric",
                    month: "long",
                  })}
                </p>
                <div className="flex flex-wrap gap-3">
                  {timeSlots.map((time) => (
                    <Chip
                      key={time}
                      selected={slot === time}
                      onClick={() => setSlot(time)}
                    >
                      {time}
                    </Chip>
                  ))}
                </div>
              </>
            ) : (
              <p className="text-sm text-neutral-500">
                Pick a date to see available times. We&apos;re closed on Mondays.
              </p>
            )}
          </div>
        </div>
      </section>

      {/* Message */}
      <section className="space-y-2">
        <Label htmlFor="message">
          Anything we should know?{" "}
          <span className="text-neutral-500">(optional)</span>
        </Label>
        <Textarea
          id="message"
          name="message"
          placeholder="Previous experience, goals, questions..."
          className="min-h-24 border-white/10 bg-black text-neutral-300 hover:bg-white/10 placeholder:text-neutral-500"
        />
      </section>

      <div className="flex flex-col items-start gap-4 sm:flex-row sm:items-center">
        <button
          type="submit"
          disabled={pending}
          className="h-11 rounded-full bg-white px-8 text-sm font-medium text-black transition-colors hover:bg-white/85 disabled:opacity-60"
         >
          {pending ? "Sending..." : "Request demo class"}
        </button>
        <p className="text-sm text-neutral-500">
          We&apos;ll confirm your slot by call or WhatsApp within 24 hours.
        </p>
      </div>
    </form>
  );
}