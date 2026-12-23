import type { Metadata } from "next";
import CategoryLanding, { categoryMetadata } from "@/components/CategoryLanding";

export const metadata: Metadata = categoryMetadata("co2-capsules");

export default function Co2CapsulesCategoryPage() {
  return <CategoryLanding slug="co2-capsules" />;
}
