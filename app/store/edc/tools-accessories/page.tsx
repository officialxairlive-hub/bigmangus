import type { Metadata } from "next";
import CategoryLanding, { categoryMetadata } from "@/components/CategoryLanding";

export const metadata: Metadata = categoryMetadata("tools-accessories");

export default function ToolsAccessoriesCategoryPage() {
  return <CategoryLanding slug="tools-accessories" />;
}
