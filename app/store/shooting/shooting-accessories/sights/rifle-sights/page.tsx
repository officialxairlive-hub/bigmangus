import type { Metadata } from "next";
import CategoryLanding, { categoryMetadata } from "@/components/CategoryLanding";

export const metadata: Metadata = categoryMetadata("rifle-sights");

export default function RifleSightsCategoryPage() {
  return <CategoryLanding slug="rifle-sights" />;
}
