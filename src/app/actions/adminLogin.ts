"use server";

import { redirect } from "next/navigation";

export async function adminLogin(
  _prevState: { error: string },
  formData: FormData
) {
  const username = formData.get("username");
  const password = formData.get("password");

  if (
    username === process.env.ADMIN_USERNAME &&
    password === process.env.ADMIN_PASSWORD
  ) {
    redirect("/admin");
  }

  return { error: "Invalid username or password." };
}