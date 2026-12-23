import type { Metadata } from "next";
import CategoryLanding, { categoryMetadata } from "@/components/CategoryLanding";

export const metadata: Metadata = categoryMetadata("gun-care-maintenance");

export default function GunCareMaintenanceCategoryPage() {
  return <CategoryLanding slug="gun-care-maintenance" />;
}
