import type { Metadata } from "next";
import { ProjectInnerPage } from "@/components/InnerPages";
import { PROJECT } from "@/lib/content";

export const metadata: Metadata = {
  title: "SA PERFUME — E-commerce Website",
  description: "A modern perfume e-commerce concept designed by HA Services for an elegant and smooth shopping experience. Our first completed portfolio project.",
  openGraph: { images: [{ url: PROJECT.image, alt: "SA PERFUME e-commerce website concept" }] },
};

export default function Page() { return <ProjectInnerPage />; }
