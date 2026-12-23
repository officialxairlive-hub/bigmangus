import type { Metadata } from "next";
import CategoryLanding, { categoryMetadata } from "@/components/CategoryLanding";

export const metadata: Metadata = categoryMetadata("self-defence");

export default function SelfDefenceCategoryPage() {
  return <CategoryLanding slug="self-defence" />;
}
