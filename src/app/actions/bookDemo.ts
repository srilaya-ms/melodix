"use server";

import { Resend } from "resend";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { instruments, timeSlots, closedDays } from "@/Data/demo";

const schema = z.object({
  studentName: z.string().trim().min(2, "Please enter the student's name.").max(100),
  phone: z.string().trim()
  .regex(/^[0-9+\s-]{7,15}$/, "Please enter a valid phone number."),
  email: z.string().trim()
  .email("Please enter a valid email.").nullable(),
  age: z.number().int().min(3).max(99).nullable(),
  guardianName: z.string().trim().max(100).nullable(),
  instrument: z
    .string()
    .refine((v) => instruments.includes(v), "Please choose an instrument."),
  preferredDate: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, "Please pick a date."),
  preferredSlot: z
    .string()
    .refine((v) => timeSlots.includes(v), "Please choose a time slot."),
  message: z.string().trim().max(1000).nullable(),
  website: z.string().optional(), // honeypot: real users never fill this
});

export type BookDemoResult = { ok: boolean; message: string };

export async function bookDemo(input: unknown): Promise<BookDemoResult> {
  const parsed = schema.safeParse(input);
  if (!parsed.success) {
    return { ok: false, message: parsed.error.issues[0].message };
  }
  const d = parsed.data;

  // Bots fill the hidden field. Pretend it worked, save nothing.
  if (d.website) {
    return { ok: true, message: "Request received." };
  }

  if (d.age !== null && d.age < 18 && !d.guardianName) {
    return { ok: false, message: "Please add a parent or guardian name." };
  }

  const date = new Date(`${d.preferredDate}T00:00:00.000Z`);
  if (isNaN(date.getTime())) {
    return { ok: false, message: "Please pick a valid date." };
  }
  // The academy is in Bangalore, so "today" is judged in India time.
  const today = new Date().toLocaleDateString("en-CA", {
    timeZone: "Asia/Kolkata",
  });
  if (d.preferredDate < today) {
    return { ok: false, message: "Please pick a date in the future." };
  }
  if (closedDays.includes(date.getUTCDay())) {
    return { ok: false, message: "We're closed that day. Please pick another." };
  }

  // 1. Save first, so nothing is lost if the email fails
  let saved;
  try {
    saved = await prisma.demoRequest.create({
      data: {
        studentName: d.studentName,
        phone: d.phone,
        email: d.email,
        age: d.age,
        guardianName: d.guardianName,
        instrument: d.instrument,
        preferredDate: date,
        preferredSlot: d.preferredSlot,
        message: d.message,
      },
    });
  } catch (error) {
    console.error("Failed to save demo request:", error);
    return { ok: false, message: "Something went wrong. Please try again." };
  }

  // 2. Email the academy
  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.ACADEMY_EMAIL;

  if (apiKey && to) {
    try {
      const lines = [
        "New demo class request",
        "",
        `Student: ${d.studentName}`,
        `Phone: ${d.phone}`,
        `Instrument: ${d.instrument}`,
        `Preferred: ${d.preferredDate} at ${d.preferredSlot}`,
      ];
      if (d.age !== null) lines.push(`Age: ${d.age}`);
      if (d.guardianName) lines.push(`Parent/guardian: ${d.guardianName}`);
      if (d.email) lines.push(`Email: ${d.email}`);
      if (d.message) lines.push("", `Message: ${d.message}`);

      const resend = new Resend(apiKey);
      const { error } = await resend.emails.send({
        from: process.env.EMAIL_FROM ?? "Music Academy <onboarding@resend.dev>",
        to,
        replyTo: d.email ?? undefined,
        subject: `Demo Request: ${d.studentName}, ${d.instrument}, ${d.preferredDate}`,
        text: lines.join("\n"),
      });
      if (error) throw new Error(error.message);

      await prisma.demoRequest.update({
        where: { id: saved.id },
        data: { emailSent: true },
      });
    } catch (error) {
      // The request is saved, so the user still gets a success message.
      console.error("Demo request saved, but email failed:", error);
    }
  } else {
    console.warn("RESEND_API_KEY or ACADEMY_EMAIL missing, email skipped.");
  }

  return {
    ok: true,
    message: "Request received! We'll confirm your slot within 24 hours.",
  };
}