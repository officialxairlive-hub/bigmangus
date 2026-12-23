import type { Metadata } from "next";
import CategoryLanding, { categoryMetadata } from "@/components/CategoryLanding";

export const metadata: Metadata = categoryMetadata("knives");

export default function KnivesCategoryPage() {
  return <CategoryLanding slug="knives" />;
}
