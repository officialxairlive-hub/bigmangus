import type { Metadata } from "next";
import CategoryLanding, { categoryMetadata } from "@/components/CategoryLanding";

export const metadata: Metadata = categoryMetadata("shooting");

export default function ShootingCategoryPage() {
  return <CategoryLanding slug="shooting" />;
}
