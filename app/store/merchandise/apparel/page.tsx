import type { Metadata } from "next";
import CategoryLanding, { categoryMetadata } from "@/components/CategoryLanding";

export const metadata: Metadata = categoryMetadata("apparel");

export default function ApparelCategoryPage() {
  return <CategoryLanding slug="apparel" />;
}
