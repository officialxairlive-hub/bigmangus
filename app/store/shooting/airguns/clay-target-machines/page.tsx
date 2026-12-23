import type { Metadata } from "next";
import CategoryLanding, { categoryMetadata } from "@/components/CategoryLanding";

export const metadata: Metadata = categoryMetadata("clay-target-machines");

export default function ClayTargetMachinesCategoryPage() {
  return <CategoryLanding slug="clay-target-machines" />;
}
