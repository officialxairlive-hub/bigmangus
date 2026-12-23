import type { Metadata } from "next";
import CategoryLanding, { categoryMetadata } from "@/components/CategoryLanding";

export const metadata: Metadata = categoryMetadata("pistol-grips");

export default function PistolGripsCategoryPage() {
  return <CategoryLanding slug="pistol-grips" />;
}
