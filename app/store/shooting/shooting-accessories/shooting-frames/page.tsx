import type { Metadata } from "next";
import CategoryLanding, { categoryMetadata } from "@/components/CategoryLanding";

export const metadata: Metadata = categoryMetadata("shooting-frames");

export default function ShootingFramesCategoryPage() {
  return <CategoryLanding slug="shooting-frames" />;
}
