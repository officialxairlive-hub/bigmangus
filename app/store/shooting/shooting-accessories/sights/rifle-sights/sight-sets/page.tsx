import type { Metadata } from "next";
import CategoryLanding, { categoryMetadata } from "@/components/CategoryLanding";

export const metadata: Metadata = categoryMetadata("sight-sets");

export default function SightSetsCategoryPage() {
  return <CategoryLanding slug="sight-sets" />;
}
