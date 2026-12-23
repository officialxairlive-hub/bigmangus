import type { Metadata } from "next";
import CategoryLanding, { categoryMetadata } from "@/components/CategoryLanding";

export const metadata: Metadata = categoryMetadata("merchandise");

export default function MerchandiseCategoryPage() {
  return <CategoryLanding slug="merchandise" />;
}
