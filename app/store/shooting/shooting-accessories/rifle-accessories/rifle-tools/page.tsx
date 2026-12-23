import type { Metadata } from "next";
import CategoryLanding, { categoryMetadata } from "@/components/CategoryLanding";

export const metadata: Metadata = categoryMetadata("rifle-tools");

export default function RifleToolsCategoryPage() {
  return <CategoryLanding slug="rifle-tools" />;
}
