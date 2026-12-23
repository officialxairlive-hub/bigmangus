import type { Metadata } from "next";
import CategoryLanding, { categoryMetadata } from "@/components/CategoryLanding";

export const metadata: Metadata = categoryMetadata("branded-merchandise");

export default function BrandedMerchandiseCategoryPage() {
  return <CategoryLanding slug="branded-merchandise" />;
}
