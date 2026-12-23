import type { Metadata } from "next";
import CategoryLanding, { categoryMetadata } from "@/components/CategoryLanding";

export const metadata: Metadata = categoryMetadata("bags-cases");

export default function BagsCasesCategoryPage() {
  return <CategoryLanding slug="bags-cases" />;
}
