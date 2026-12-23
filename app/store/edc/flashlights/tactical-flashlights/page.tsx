import type { Metadata } from "next";
import CategoryLanding, { categoryMetadata } from "@/components/CategoryLanding";

export const metadata: Metadata = categoryMetadata("tactical-flashlights");

export default function TacticalFlashlightsPage() {
  return <CategoryLanding slug="tactical-flashlights" />;
}
