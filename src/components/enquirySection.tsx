"use client";

import { toast } from "sonner";
import { User, Phone, MessageSquare } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useState, useTransition } from "react";
import { submitEnquiry } from "@/app/actions/submitEnquiry";

const fieldClass =
  "border-white/10 bg-black pl-11 text-white placeholder:text-neutral-500 focus-visible:border-sky-300/50";

function EnquirySection() {
  const [isPending, startTransition] = useTransition();
  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
  e.preventDefault();

  const form = e.currentTarget;
  const formData = new FormData(form);

  const input = {
    name: formData.get("name"),
    phone: formData.get("phone"),
    enquiry: formData.get("enquiry"),
  };

  startTransition(async () => {
    const result = await submitEnquiry(input);// server action call with data 

    if (result.ok) {
      toast.success(result.message);
      form.reset();
    } else {
      toast.error(result.message);
    }
  });

}

  return (
    <section className="bg-black px-6 pb-24 md:px-10 lg:px-16">
      <div className="mx-auto grid max-w-6xl items-center gap-10 rounded-2xl border border-white/10 bg-[#0d0d0d] p-8 md:grid-cols-2 md:p-12">
        {/* Left: heading */}
        <div>
          <p className="text-sm font-semibold uppercase tracking-widest text-neutral-400">
            Contact Us
          </p>
          <h2 className="mt-3 text-3xl font-semibold text-white sm:text-4xl">
            Find Your Program
          </h2>
          <p className="mt-4 max-w-sm text-neutral-400">
            Find out our next available admission programs and new members.
          </p>
        </div>

        {/* Right: form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="relative">
              <User className="absolute left-4 top-1/2 size-4 -translate-y-1/2 text-neutral-500" />
              <Input
                name="name"
                type="text"
                placeholder="Name"
                required
                className={`h-11 rounded-full ${fieldClass}`}
              />
            </div>
            <div className="relative">
              <Phone className="absolute left-4 top-1/2 size-4 -translate-y-1/2 text-neutral-500" />
              <Input
                name="phone"
                type="tel"
                placeholder="Phone"
                required
                pattern="[0-9+\s\-]{7,15}"
                title="Enter a valid phone number"
                className={`h-11 rounded-full ${fieldClass}`}
              />
            </div>
          </div>

          <div className="relative">
            <MessageSquare className="absolute left-4 top-4 size-4 text-neutral-500" />
            <Textarea
              name="enquiry"
              placeholder="Course Name / Enquiry"
              required
              className={`min-h-28 rounded-3xl py-3 ${fieldClass}`}
            />
          </div>

          <button
            type="submit"
            className="h-11 rounded-full bg-white px-8 text-sm font-medium text-black transition-colors hover:bg-white/85"
            
          >
            Send
            
          </button>
        </form>
      </div>
    </section>
  );
}

export default EnquirySection;