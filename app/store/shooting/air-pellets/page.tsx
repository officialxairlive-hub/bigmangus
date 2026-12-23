import type { Metadata } from "next";
import CategoryLanding, { categoryMetadata } from "@/components/CategoryLanding";

export const metadata: Metadata = categoryMetadata("air-pellets");

export default function AirPelletsCategoryPage() {
  return <CategoryLanding slug="air-pellets" />;
}
