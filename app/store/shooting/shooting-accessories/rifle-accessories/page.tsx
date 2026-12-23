import type { Metadata } from "next";
import CategoryLanding, { categoryMetadata } from "@/components/CategoryLanding";

export const metadata: Metadata = categoryMetadata("rifle-accessories");

export default function RifleAccessoriesCategoryPage() {
  return <CategoryLanding slug="rifle-accessories" />;
}
