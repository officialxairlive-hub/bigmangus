import type { Metadata } from "next";
import CategoryLanding, { categoryMetadata } from "@/components/CategoryLanding";

export const metadata: Metadata = categoryMetadata("shooting-accessories");

export default function ShootingAccessoriesCategoryPage() {
  return <CategoryLanding slug="shooting-accessories" />;
}
