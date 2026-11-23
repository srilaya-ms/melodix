"use client";

import { useActionState } from "react";
import { LockKeyhole } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { adminLogin } from "@/app/actions/adminLogin";

const initialState = { error: "" };

export default function AdminLoginPage() {
  const [state, formAction, isPending] = useActionState(
    adminLogin,
    initialState
  );

  return (
    <main className="flex min-h-screen items-center justify-center bg-black px-5 py-12">
      <div className="w-full max-w-md rounded-2xl border border-white/10 bg-[#0d0d0d] p-8 sm:p-10">
        <div className="mb-8 text-center">
          <div className="mx-auto mb-5 flex h-12 w-12 items-center justify-center rounded-xl border border-white/10 bg-white/5">
            <LockKeyhole className="h-5 w-5 text-white" />
          </div>

          <h1 className="text-2xl font-semibold text-white">
            Admin Login
          </h1>

          <p className="mt-2 text-sm text-neutral-400">
            Sign in to manage your academy
          </p>
        </div>

        <form action={formAction} className="space-y-5">
          <div className="space-y-2">
            <Label htmlFor="username">Username or Email</Label>
            <Input
              id="username"
              name="username"
              type="text"
              placeholder="Enter your username or email"
              required
              className="h-11 border-white/10 bg-black text-white placeholder:text-neutral-500 focus-visible:border-sky-300/50"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="password">Password</Label>
            <Input
              id="password"
              name="password"
              type="password"
              placeholder="Enter your password"
              required
              className="h-11 border-white/10 bg-black text-white placeholder:text-neutral-500 focus-visible:border-sky-300/50"
            />
          </div>

          {state.error && (
            <p className="text-sm text-red-400">{state.error}</p>
          )}

          <button
            type="submit"
            disabled={isPending}
            className="h-11 w-full rounded-full bg-white text-sm font-medium text-black transition-colors hover:bg-white/85 disabled:opacity-50"
          >
            {isPending ? "Checking..." : "Login"}
          </button>
        </form>
      </div>
    </main>
  );
}