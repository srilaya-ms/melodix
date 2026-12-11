
"use server";

import { Resend } from "resend";
import { z } from "zod";
import { prisma } from "@/lib/prisma";

const schema = z.object({
  name: z.string().trim().min(2, "Please enter your name.").max(100),
  phone: z
    .string()
    .trim()
    .regex(/^[0-9+\s-]{7,15}$/, "Please enter a valid phone number."),
  enquiry: z
    .string()
    .trim()
    .min(5, "Please enter your enquiry.")
    .max(1000),
});

export type EnquiryResult = {
  ok: boolean;
  message: string;
};

export async function submitEnquiry(
  input: unknown
): Promise<EnquiryResult> {
  // 1. Validate incoming data
  const parsed = schema.safeParse(input);

  if (!parsed.success) {
    return {
      ok: false,
      message: parsed.error.issues[0].message,
    };
  }

  const d = parsed.data;

  // 2. Save enquiry in SQLite
  let saved;

  try {
    saved = await prisma.enquiry.create({
      data: {
        name: d.name,
        phone: d.phone,
        enquiry: d.enquiry,
      },
    });
  } catch (error) {
    console.error("Failed to save enquiry:", error);

    return {
      ok: false,
      message: "Something went wrong. Please try again.",
    };
  }

  // 3. Send email notification
  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.ACADEMY_EMAIL;

  if (apiKey && to) {
    try {
      const resend = new Resend(apiKey);

      const { error } = await resend.emails.send({
        from:
          process.env.EMAIL_FROM ??
          "Music Academy <onboarding@resend.dev>",
        to,
        subject: `New Enquiry from ${d.name}`,
        text: [
          "New website enquiry received.",
          "",
          `Name: ${d.name}`,
          `Phone: ${d.phone}`,
          "",
          `Enquiry: ${d.enquiry}`,
        ].join("\n"),
      });

      if (error) {
        throw new Error(error.message);
      }
    } catch (error) {
      console.error(
        "Enquiry saved, but email failed:",
        error
      );
    }
  } else {
    console.warn(
      "RESEND_API_KEY or ACADEMY_EMAIL missing, email skipped."
    );
  }

  // 4. Return success
  return {
    ok: true,
    message: "Enquiry received! We'll get back to you soon.",
  };
}
