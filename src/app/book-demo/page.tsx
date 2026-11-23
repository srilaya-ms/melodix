import { DemoBookingForm } from "@/components/demoBookingForm";
import { instruments } from "@/Data/demo";

export default async function BookDemoPage({
  searchParams,
}: {
  searchParams: Promise<{ course?: string }>;
}) {
  const { course } = await searchParams;
  const defaultInstrument = instruments.find(
    (name) => name.toLowerCase() === course?.toLowerCase()
  );

  return (
    <main className="px-6 py-16 sm:py-24 md:px-10">
      <div className="mx-auto max-w-3xl">
        <div className="text-center">
          <p className="text-sm font-semibold uppercase tracking-widest text-neutral-400">
            Book a Demo
          </p>
          <h1 className="mt-3 text-3xl font-semibold text-white sm:text-5xl">
            Book a demo class
          </h1>
          <p className="mx-auto mt-4 max-w-xl text-neutral-400">
            Pick an instrument and a time that suits you, and we&apos;ll confirm
            your slot within 24 hours.
          </p>
        </div>

        <div className="mt-12 rounded-2xl border border-white/10 bg-[#0d0d0d] p-6 sm:p-10">
          <DemoBookingForm defaultInstrument={defaultInstrument} />
        </div>
      </div>
    </main>
  );
}