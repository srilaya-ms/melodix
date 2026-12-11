
"use client";

import { useState } from "react";
import { CalendarDays, Mail, Music2,Phone,Clock,UserRound,Inbox,} from "lucide-react";

import { useTransition } from "react";
import { toast } from "sonner";
import { completeDemoRequest } from "@/app/actions/admin";
import type {
  DemoRequest,
  Enquiry,
} from "@/generated/prisma/client";

type AdminDashboardProps = {
  demoRequests: DemoRequest[];
  enquiries: Enquiry[];
};

export function AdminDashboard({
  demoRequests,
  enquiries,
}: AdminDashboardProps) {
  const [activeTab, setActiveTab] = useState<
    "demo" | "enquiries"
  >("demo");

  const [isPending, startTransition] = useTransition();


  
function handleComplete(id: number) {
  if (!window.confirm("Mark this demo request as completed?")) {
    return;
  }

  startTransition(async () => {
    const result = await completeDemoRequest(id);

    if (result.ok) {
      toast.success(result.message);
    } else {
      toast.error(result.message);
    }
  });
}

  return (
    <main className="min-h-screen bg-black px-5 py-12 sm:px-10">
      <div className="mx-auto max-w-5xl">

        {/* Header */}
        <div className="mb-10">
          <p className="text-sm font-medium uppercase tracking-widest text-neutral-500">
            Music Academy
          </p>

          <h1 className="mt-2 text-3xl font-semibold text-white sm:text-4xl">
            Admin Dashboard
          </h1>

          <p className="mt-2 text-sm text-neutral-400">
            Manage demo bookings and enquiries.
          </p>
        </div>

        {/* Tabs */}
        <div className="mb-8 flex gap-3 border-b border-white/10">
          <button
            onClick={() => setActiveTab("demo")}
            className={`flex items-center gap-2 border-b-2 px-4 py-3 text-sm font-medium transition-colors ${
              activeTab === "demo"
                ? "border-white text-white"
                : "border-transparent text-neutral-500 hover:text-neutral-300"
            }`}
          >
            <CalendarDays className="h-4 w-4" />
            Demo Requests
            <span className="rounded-full bg-white/10 px-2 py-0.5 text-xs">
              {demoRequests.length}
            </span>
          </button>

          <button
            onClick={() => setActiveTab("enquiries")}
            className={`flex items-center gap-2 border-b-2 px-4 py-3 text-sm font-medium transition-colors ${
              activeTab === "enquiries"
                ? "border-white text-white"
                : "border-transparent text-neutral-500 hover:text-neutral-300"
            }`}
          >
            <Mail className="h-4 w-4" />
            Enquiries
          </button>
        </div>

        {/* Demo Requests */}
        {activeTab === "demo" && (
          <section className="space-y-4">

            <div className="mb-6">
              <h2 className="text-xl font-semibold text-white">
                Demo Bookings
              </h2>
              <p className="mt-1 text-sm text-neutral-500">
                All submitted demo class requests.
              </p>
            </div>

            {demoRequests.length === 0 ? (
              <div className="rounded-2xl border border-white/10 bg-[#0d0d0d] px-6 py-16 text-center">
                <Inbox className="mx-auto h-9 w-9 text-neutral-600" />
                <p className="mt-4 font-medium text-white">
                  No demo requests yet
                </p>
                <p className="mt-1 text-sm text-neutral-500">
                  New booking requests will appear here.
                </p>
              </div>
            ) : (
              demoRequests.map((request) => (
                <div
                  key={request.id}
                  className="rounded-xl border border-white/10 bg-[#0d0d0d] p-5 transition-all duration-200 hover:-translate-y-1 hover:border-white/20 hover:shadow-lg hover:shadow-black/30 sm:p-6"
                >
                  {/* Name and status */}
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div>
                      <h3 className="text-lg font-semibold text-white">
                        {request.studentName}
                      </h3>
                      <p className="mt-1 text-xs text-neutral-500">
                        Request #{request.id}
                      </p>
                    </div>

                    <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs capitalize text-neutral-300">
                      {request.status}
                    </span>
                  </div>

                  {/* Booking details */}
                  <div className="mt-5 grid gap-4 sm:grid-cols-2">

                    <div className="flex items-center gap-3 text-sm text-neutral-300">
                      <Music2 className="h-4 w-4 text-neutral-500" />
                      {request.instrument}
                    </div>

                    <div className="flex items-center gap-3 text-sm text-neutral-300">
                      <CalendarDays className="h-4 w-4 text-neutral-500" />
                      {request.preferredDate.toLocaleDateString("en-IN", {
                        day: "numeric",
                        month: "short",
                        year: "numeric",
                        timeZone: "UTC",
                      })}
                    </div>

                    <div className="flex items-center gap-3 text-sm text-neutral-300">
                      <Clock className="h-4 w-4 text-neutral-500" />
                      {request.preferredSlot}
                    </div>

                    <div className="flex items-center gap-3 text-sm text-neutral-300">
                      <Phone className="h-4 w-4 text-neutral-500" />
                      {request.phone}
                    </div>

                    {request.email && (
                      <div className="flex items-center gap-3 text-sm text-neutral-300">
                        <Mail className="h-4 w-4 text-neutral-500" />
                        <span className="break-all">{request.email}</span>
                      </div>
                    )}

                    {request.age !== null && (
                      <div className="flex items-center gap-3 text-sm text-neutral-300">
                        <UserRound className="h-4 w-4 text-neutral-500" />
                        Age: {request.age}
                      </div>
                    )}
                  </div>

                  {/* Additional details */}
                  {request.guardianName && (
                    <p className="mt-4 text-sm text-neutral-400">
                      Guardian: {request.guardianName}
                    </p>
                  )}

                  {request.message && (
                    <div className="mt-4 rounded-lg border border-white/5 bg-black/50 p-3">
                      <p className="text-xs text-neutral-500">
                        Additional message
                      </p>
                      <p className="mt-1 text-sm text-neutral-300">
                        {request.message}
                      </p>
                    </div>
                  )}

                  {/* Email status */}
                  <div className="mt-5 flex items-center justify-between border-t border-white/10 pt-4">
                    <span className="text-xs text-neutral-500">
                      Email notification
                    </span>

                    <span
                      className={`text-sm font-medium ${
                        request.emailSent
                          ? "text-emerald-400"
                          : "text-amber-400"
                      }`}
                    >
                      {request.emailSent ? "Received " : "Not Recevied"}
                    </span>
                    <div className="mt-4 flex justify-end">
                     <button
                       type="button"
                       disabled={isPending}
                       onClick={() => handleComplete(request.id)}
                       className="rounded-full border border-white/15 bg-white px-5 py-2 text-sm font-medium text-black transition-all hover:bg-neutral-200 disabled:opacity-50"
                      >
                        {isPending ? "Updating..." : "Completed"}
                    </button>
                    </div>
                  </div>
                </div>
              ))
            )}
          </section>
        )}

        {/* Enquiries */}
{activeTab === "enquiries" && (
  <section className="space-y-4">

    <div className="mb-6">
      <h2 className="text-xl font-semibold text-white">
        Website Enquiries
      </h2>

      <p className="mt-1 text-sm text-neutral-500">
        All enquiries submitted through the contact form.
      </p>
    </div>

    {enquiries.length === 0 ? (
      <div className="rounded-2xl border border-white/10 bg-[#0d0d0d] px-6 py-16 text-center">
        <Inbox className="mx-auto h-9 w-9 text-neutral-600" />

        <p className="mt-4 font-medium text-white">
          No enquiries yet
        </p>

        <p className="mt-1 text-sm text-neutral-500">
          New website enquiries will appear here.
        </p>
      </div>
    ) : (
      enquiries.map((enquiry) => (
        <div
          key={enquiry.id}
          className="rounded-xl border border-white/10 bg-[#0d0d0d] p-5 transition-all duration-200 hover:-translate-y-1 hover:border-white/20 hover:shadow-lg hover:shadow-black/30 sm:p-6"
        >
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div>
              <h3 className="text-lg font-semibold text-white">
                {enquiry.name}
              </h3>

              <p className="mt-1 text-xs text-neutral-500">
                Enquiry #{enquiry.id}
              </p>
            </div>

            <span className="text-xs text-neutral-500">
              {enquiry.createdAt.toLocaleDateString("en-IN", {
                day: "numeric",
                month: "short",
                year: "numeric",
              })}
            </span>
          </div>

          <div className="mt-5 flex items-center gap-3 text-sm text-neutral-300">
            <Phone className="h-4 w-4 text-neutral-500" />
            {enquiry.phone}
          </div>

          <div className="mt-4 rounded-lg border border-white/5 bg-black/50 p-4">
            <p className="text-xs text-neutral-500">
              Enquiry Details
            </p>

            <p className="mt-2 whitespace-pre-wrap text-sm text-neutral-300">
              {enquiry.enquiry}
            </p>
          </div>
        </div>
      ))
    )}
  </section>
)}

      </div>
    </main>
  );
}
