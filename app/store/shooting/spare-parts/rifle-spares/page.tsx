import type { Metadata } from "next";
import CategoryLanding, { categoryMetadata } from "@/components/CategoryLanding";

export const metadata: Metadata = categoryMetadata("rifle-spares");

export default function RifleSparesCategoryPage() {
  return <CategoryLanding slug="rifle-spares" />;
}
