import type { Metadata } from "next";
import CategoryLanding, { categoryMetadata } from "@/components/CategoryLanding";

export const metadata: Metadata = categoryMetadata("gun-storage");

export default function GunStorageCategoryPage() {
  return <CategoryLanding slug="gun-storage" />;
}
