import Link from "next/link";
import { MapPin, Clock } from "lucide-react";
import { allCourses } from "@/Data/allcourses";
import { contactMethods } from "@/Data/contact";

const quickLinks = [
  { label: "Home", href: "/" },
  { label: "All Courses", href: "/Our-Courses/All-Courses" },
  { label: "Contact", href: "/contact" },
  { label: "Login", href: "/login" },
  { label: "Sign Up", href: "/signup" },
];

const linkClass =
  "text-sm text-neutral-400 transition-colors hover:text-white";

export function Footer() {
  return (
    <footer className="border-t  border-white/10 bg-black px-6 py-16 md:px-10 lg:px-16">
      <div className="mx-auto grid max-w-6xl gap-12 sm:grid-cols-2 lg:grid-cols-4">
        {/* Contact us */}
        <div>
          <h3 className="text-lg font-semibold text-white">Contact Us</h3>
          <ul className="mt-6 space-y-4 text-sm text-neutral-400">
            <li className="flex items-start  gap-3">
              <MapPin className="mt-0.5 size-4 shrink-0 text-sky-300" />
              <span>#140 Example Road, Bangalore</span>
            </li>
            <li className="flex items-start  gap-3">
              <Clock className="mt-0.5 size-4 shrink-0 text-sky-300" />
              <span>Tuesday - Sunday, 12:00 - 20:00</span>
            </li>
            {contactMethods.map((method) => {
              const Icon = method.icon;
              const external = method.href.startsWith("http");
              return (
                <li key={method.label}>
                  <a
                    href={method.href}
                    target={external ? "_blank" : undefined}
                    rel={external ? "noopener noreferrer" : undefined}
                    className="flex items-start  gap-3 transition-colors hover:text-white"
                  >
                    <Icon className="size-4 shrink-0 text-sky-300" />
                    <span>{method.value}</span>
                  </a>
                </li>
              );
            })}
          </ul>
        </div>

        {/* Courses */}
        <div>
          <h3 className="text-lg font-semibold text-white">Our Courses</h3>
          <ul className="mt-6 space-y-3">
            {allCourses.map((course) => (
              <li key={course.id}>
                <Link href={course.href} className={linkClass}>
                  {course.title}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Quick links */}
        <div>
          <h3 className="text-lg font-semibold text-white">Quick Links</h3>
          <ul className="mt-6 space-y-3">
            {quickLinks.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className={linkClass}>
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

       <div className="flex flex-col items-center">
        <h3 className="mb-5 text-lg font-semibold text-white">Book Demo Class</h3>
        <Link
          href="/book-demo"
          className="flex h-14 w-full max-w-40 items-center justify-center rounded-xl border border-white/30 bg-white/5 px-4 text-sm font-medium text-white transition-colors hover:bg-white/10"
        > Book Demo </Link>
        </div>

    {/* admin only  */}
         <div className="flex flex-col items-center">
        <h3 className="mb-5 text-lg font-semibold text-white">Admin </h3>
        <Link
          href="/admin/login"
          className="flex h-14 w-full max-w-40 items-center justify-center rounded-xl border border-white/30 bg-white/5 px-4 text-sm font-medium text-white transition-colors hover:bg-white/10"
        > Admin only</Link>
        </div>
       
      
      
      </div>

      

      <div className="mx-auto mt-14 max-w-6xl border-t border-white/10 pt-6 text-center text-sm text-neutral-500">
        &copy; {new Date().getFullYear()} Music Academy. All rights reserved.
      </div>
    </footer>
  );
}