import type { Metadata } from "next";
import CategoryLanding, { categoryMetadata } from "@/components/CategoryLanding";

export const metadata: Metadata = categoryMetadata("co2-pistol-spares");

export default function Co2PistolSparesCategoryPage() {
  return <CategoryLanding slug="co2-pistol-spares" />;
}
