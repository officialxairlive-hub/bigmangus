import type { Metadata } from "next";
import CategoryLanding, { categoryMetadata } from "@/components/CategoryLanding";

export const metadata: Metadata = categoryMetadata("paper-targets");

export default function PaperTargetsCategoryPage() {
  return <CategoryLanding slug="paper-targets" />;
}
