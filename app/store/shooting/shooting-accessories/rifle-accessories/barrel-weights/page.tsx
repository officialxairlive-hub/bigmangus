import type { Metadata } from "next";
import CategoryLanding, { categoryMetadata } from "@/components/CategoryLanding";

export const metadata: Metadata = categoryMetadata("barrel-weights");

export default function BarrelWeightsCategoryPage() {
  return <CategoryLanding slug="barrel-weights" />;
}
