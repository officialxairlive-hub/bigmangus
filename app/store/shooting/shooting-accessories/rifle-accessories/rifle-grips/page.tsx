import type { Metadata } from "next";
import CategoryLanding, { categoryMetadata } from "@/components/CategoryLanding";

export const metadata: Metadata = categoryMetadata("rifle-grips");

export default function RifleGripsCategoryPage() {
  return <CategoryLanding slug="rifle-grips" />;
}
