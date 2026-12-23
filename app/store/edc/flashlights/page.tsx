import type { Metadata } from "next";
import CategoryLanding, { categoryMetadata } from "@/components/CategoryLanding";

export const metadata: Metadata = categoryMetadata("flashlights");

export default function FlashlightsCategoryPage() {
  return <CategoryLanding slug="flashlights" />;
}
