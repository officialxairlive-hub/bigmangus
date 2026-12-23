import type { Metadata } from "next";
import CategoryLanding, { categoryMetadata } from "@/components/CategoryLanding";

export const metadata: Metadata = categoryMetadata("co2-pistols");

export default function Co2PistolsCategoryPage() {
  return <CategoryLanding slug="co2-pistols" />;
}
