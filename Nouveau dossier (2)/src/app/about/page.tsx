import type { Metadata } from "next";
import { AboutInnerPage } from "@/components/InnerPages";

export const metadata: Metadata = {
  title: "About the Studio",
  description: "HA Services is an independent web design studio based in Algeria, creating thoughtful digital experiences for clients around the world.",
};

export default function Page() { return <AboutInnerPage />; }
