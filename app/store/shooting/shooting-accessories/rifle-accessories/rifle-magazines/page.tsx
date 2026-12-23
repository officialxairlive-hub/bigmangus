import type { Metadata } from "next";
import CategoryLanding, { categoryMetadata } from "@/components/CategoryLanding";

export const metadata: Metadata = categoryMetadata("rifle-magazines");

export default function RifleMagazinesCategoryPage() {
  return <CategoryLanding slug="rifle-magazines" />;
}
