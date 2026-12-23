import type { Metadata } from "next";
import CategoryLanding, { categoryMetadata } from "@/components/CategoryLanding";

export const metadata: Metadata = categoryMetadata("spare-parts");

export default function SparePartsCategoryPage() {
  return <CategoryLanding slug="spare-parts" />;
}
