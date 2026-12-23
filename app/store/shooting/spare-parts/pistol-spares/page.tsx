import type { Metadata } from "next";
import CategoryLanding, { categoryMetadata } from "@/components/CategoryLanding";

export const metadata: Metadata = categoryMetadata("pistol-spares");

export default function PistolSparesCategoryPage() {
  return <CategoryLanding slug="pistol-spares" />;
}
