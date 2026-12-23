import type { Metadata } from "next";
import CategoryLanding, { categoryMetadata } from "@/components/CategoryLanding";

export const metadata: Metadata = categoryMetadata("pistol-accessories");

export default function PistolAccessoriesCategoryPage() {
  return <CategoryLanding slug="pistol-accessories" />;
}
