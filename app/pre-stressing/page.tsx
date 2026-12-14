import type { Metadata } from "next";
import { PreStressingHome } from "@/components/pre-stressing/Home";

export const metadata: Metadata = {
  title: "Yesar Prestressing",
  description:
    "Yesar Prestressing provides specialized prestressed concrete solutions for bridges, high-rise slabs, parking structures, and industrial facilities.",
};

export default function PreStressingPage() {
  return <PreStressingHome />;
}
