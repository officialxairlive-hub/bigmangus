import type { Metadata } from "next";
import CategoryLanding, { categoryMetadata } from "@/components/CategoryLanding";

export const metadata: Metadata = categoryMetadata("targets");

export default function TargetsCategoryPage() {
  return <CategoryLanding slug="targets" />;
}
