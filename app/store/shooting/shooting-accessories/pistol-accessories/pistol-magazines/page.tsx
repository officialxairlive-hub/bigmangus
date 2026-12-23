import type { Metadata } from "next";
import CategoryLanding, { categoryMetadata } from "@/components/CategoryLanding";

export const metadata: Metadata = categoryMetadata("pistol-magazines");

export default function PistolMagazinesCategoryPage() {
  return <CategoryLanding slug="pistol-magazines" />;
}
