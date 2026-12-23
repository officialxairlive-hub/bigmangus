import type { Metadata } from "next";
import CategoryLanding, { categoryMetadata } from "@/components/CategoryLanding";

export const metadata: Metadata = categoryMetadata("shooting-sticks");

export default function ShootingSticksCategoryPage() {
  return <CategoryLanding slug="shooting-sticks" />;
}
