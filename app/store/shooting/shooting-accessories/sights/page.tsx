import type { Metadata } from "next";
import CategoryLanding, { categoryMetadata } from "@/components/CategoryLanding";

export const metadata: Metadata = categoryMetadata("sights");

export default function SightsCategoryPage() {
  return <CategoryLanding slug="sights" />;
}
