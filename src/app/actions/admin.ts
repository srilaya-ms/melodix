
"use server";

import { prisma } from "@/lib/prisma";
import { revalidatePath } from "next/cache";

export async function completeDemoRequest(id: number) {
  try {
    await prisma.demoRequest.update({
      where: { id },
      data: { status: "completed" },
    });

    revalidatePath("/admin");

    return { ok: true, message: "Demo marked as completed." };
  } catch (error) {
    console.error("Failed to complete demo request:", error);

    return {
      ok: false,
      message: "Could not update the booking. Please try again.",
    };
  }
}
