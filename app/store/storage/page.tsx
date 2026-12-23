import type { Metadata } from "next";
import CategoryLanding, { categoryMetadata } from "@/components/CategoryLanding";

export const metadata: Metadata = categoryMetadata("storage");

export default function StorageCategoryPage() {
  return <CategoryLanding slug="storage" />;
}
