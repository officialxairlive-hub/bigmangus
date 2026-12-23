import type { Metadata } from "next";
import CategoryLanding, { categoryMetadata } from "@/components/CategoryLanding";

export const metadata: Metadata = categoryMetadata("air-pistols");

export default function AirPistolsCategoryPage() {
  return <CategoryLanding slug="air-pistols" />;
}
