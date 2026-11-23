import { Phone, Mail, MessageCircle, type LucideIcon } from "lucide-react";
import { InstagramIcon } from "@/components/icons/instagram-icon";

export type ContactMethod = {
  icon: LucideIcon | typeof InstagramIcon;
  label: string;
  value: string;
  href: string;
};

export const contactMethods: ContactMethod[] = [
  { icon: Phone, label: "Call us", value: "+91 98765 43210", href: "tel:+919876543210" },
  { icon: Mail, label: "Email us", value: "hello@musicacademy.com", href: "mailto:hello@musicacademy.com" },
  { icon: InstagramIcon, label: "Instagram", value: "@musicacademy", href: "https://instagram.com/musicacademy" },
  { icon: MessageCircle, label: "WhatsApp", value: "+91 98765 43210", href: "https://wa.me/919876543210" },
];