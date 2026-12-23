import type { Metadata } from "next";
import CategoryLanding, { categoryMetadata } from "@/components/CategoryLanding";

export const metadata: Metadata = categoryMetadata("speed-loaders");

export default function SpeedLoadersCategoryPage() {
  return <CategoryLanding slug="speed-loaders" />;
}
