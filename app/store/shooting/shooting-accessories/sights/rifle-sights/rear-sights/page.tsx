import type { Metadata } from "next";
import CategoryLanding, { categoryMetadata } from "@/components/CategoryLanding";

export const metadata: Metadata = categoryMetadata("rear-sights");

export default function RearSightsCategoryPage() {
  return <CategoryLanding slug="rear-sights" />;
}
