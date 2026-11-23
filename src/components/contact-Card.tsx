
import Link from "next/link";
import type { ContactMethod } from "@/Data/contact";

export function ContactCard({ method }: { method: ContactMethod }) {
  const Icon = method.icon;

  return (
    <Link
      href={method.href}
      target={method.href.startsWith("http") ? "_blank" : undefined}
      rel={method.href.startsWith("http") ? "noopener noreferrer" : undefined}
      className="group flex flex-col items-center gap-3 rounded-2xl border border-white/15 bg-white/5 p-8
        text-center backdrop-blur-md transition-all duration-300
        hover:border-sky-200/40 hover:shadow-[0_0_24px_-6px_rgba(186,230,253,0.6)]"
    >
      <div className="flex h-14 w-14 items-center justify-center rounded-full bg-white/10 transition-colors group-hover:bg-sky-200/10">
        <Icon className="h-6 w-6" />
      </div>
      <p className="text-sm text-muted-foreground">{method.label}</p>
      <p className="font-medium">{method.value}</p>
    </Link>
  );
}