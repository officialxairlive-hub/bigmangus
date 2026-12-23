import type { Metadata } from "next";
import CategoryLanding, { categoryMetadata } from "@/components/CategoryLanding";

export const metadata: Metadata = categoryMetadata("cleaning-kits");

export default function CleaningKitsCategoryPage() {
  return <CategoryLanding slug="cleaning-kits" />;
}
