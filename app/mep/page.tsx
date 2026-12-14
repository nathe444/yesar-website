import type { Metadata } from "next";
import { MepHome } from "@/components/mep/Home";

export const metadata: Metadata = {
  title: "Yesar MEP",
  description:
    "Yesar MEP designs, installs, and maintains the mechanical, electrical, and plumbing systems that keep buildings running — backed by Yesar Group.",
};

export default function MepPage() {
  return <MepHome />;
}
