import type { Metadata } from "next";
import { ContactInnerPage } from "@/components/InnerPages";

export const metadata: Metadata = {
  title: "Contact HA Services",
  description: "Start your website project with HA Services. Reach us through WhatsApp, email, Instagram, or send a message through our contact form.",
};

export default function Page() { return <ContactInnerPage />; }
