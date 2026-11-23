import { contactMethods } from "@/Data/contact";
import { ContactCard } from "@/components/contact-Card";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import Link from "next/link";

export default function ContactPage() {
  return (
    <main className="mx-auto max-w-5xl px-4 py-16 sm:py-24">
      <div className="text-center">
        <p className="text-sm font-semibold uppercase tracking-widest text-accent">
          Get in Touch
        </p>
        <h1 className="mt-3 text-3xl font-bold tracking-tight sm:text-5xl">
          Contact Us
        </h1>
        <p className="mx-auto mt-4 max-w-2xl text-lg text-muted-foreground">
          Reach out through whichever way suits you best, or sign up to start
          your musical journey with us today.
        </p>
      </div>

      <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {contactMethods.map((method) => (
          <ContactCard key={method.label} method={method} />
        ))}
      </div>

      <div className="mt-14 flex justify-center">
  <Link
    href="/book-demo"
    className="flex h-14 w-full max-w-40 items-center justify-center rounded-xl border border-white/30 bg-white/5 px-4 text-sm font-medium text-white transition-colors hover:bg-white/10"
  >
    Book Demo 
  </Link>
</div>
    </main>
  );
}