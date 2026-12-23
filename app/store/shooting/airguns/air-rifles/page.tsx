import type { Metadata } from "next";
import CategoryLanding, { categoryMetadata } from "@/components/CategoryLanding";

export const metadata: Metadata = categoryMetadata("air-rifles");

export default function AirRiflesCategoryPage() {
  return <CategoryLanding slug="air-rifles" />;
}
