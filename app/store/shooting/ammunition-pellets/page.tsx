import type { Metadata } from "next";
import CategoryLanding, { categoryMetadata } from "@/components/CategoryLanding";

export const metadata: Metadata = categoryMetadata("ammunition-pellets");

export default function AmmunitionPelletsCategoryPage() {
  return <CategoryLanding slug="ammunition-pellets" />;
}
