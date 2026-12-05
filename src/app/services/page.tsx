import type { Metadata } from "next";
import { ServicesInnerPage } from "@/components/InnerPages";

export const metadata: Metadata = {
  title: "Web Design & Development Services",
  description: "HA Services offers website design, e-commerce development, WordPress websites, UI/UX design, landing pages and optimization for brands worldwide.",
};

export default function Page() { return <ServicesInnerPage />; }
