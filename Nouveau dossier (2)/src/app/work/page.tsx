import type { Metadata } from "next";
import { WorkInnerPage } from "@/components/InnerPages";

export const metadata: Metadata = {
  title: "Selected Work",
  description: "Explore the portfolio of HA Services, starting with SA PERFUME — our first completed e-commerce website concept.",
};

export default function Page() { return <WorkInnerPage />; }
