import type { Metadata } from "next";
import CategoryLanding, { categoryMetadata } from "@/components/CategoryLanding";

export const metadata: Metadata = categoryMetadata("prism-blocks");

export default function PrismBlocksCategoryPage() {
  return <CategoryLanding slug="prism-blocks" />;
}
