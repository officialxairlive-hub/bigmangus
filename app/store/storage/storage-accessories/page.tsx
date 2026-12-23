import type { Metadata } from "next";
import CategoryLanding, { categoryMetadata } from "@/components/CategoryLanding";

export const metadata: Metadata = categoryMetadata("storage-accessories");

export default function StorageAccessoriesCategoryPage() {
  return <CategoryLanding slug="storage-accessories" />;
}
