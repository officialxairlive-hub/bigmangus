import type { Metadata } from "next";
import CategoryLanding, { categoryMetadata } from "@/components/CategoryLanding";

export const metadata: Metadata = categoryMetadata("co2");

export default function Co2CategoryPage() {
  return <CategoryLanding slug="co2" />;
}
