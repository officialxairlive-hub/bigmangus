import type { Metadata } from "next";
import CategoryLanding, { categoryMetadata } from "@/components/CategoryLanding";

export const metadata: Metadata = categoryMetadata("cleaning-accessories");

export default function CleaningAccessoriesCategoryPage() {
  return <CategoryLanding slug="cleaning-accessories" />;
}
