import type { Metadata } from "next";
import CategoryLanding, { categoryMetadata } from "@/components/CategoryLanding";

export const metadata: Metadata = categoryMetadata("colour-filters");

export default function ColourFiltersCategoryPage() {
  return <CategoryLanding slug="colour-filters" />;
}
