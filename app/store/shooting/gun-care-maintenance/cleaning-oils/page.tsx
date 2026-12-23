import type { Metadata } from "next";
import CategoryLanding, { categoryMetadata } from "@/components/CategoryLanding";

export const metadata: Metadata = categoryMetadata("cleaning-oils");

export default function CleaningOilsCategoryPage() {
  return <CategoryLanding slug="cleaning-oils" />;
}
