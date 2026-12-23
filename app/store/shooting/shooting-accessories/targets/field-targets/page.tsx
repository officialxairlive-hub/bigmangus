import type { Metadata } from "next";
import CategoryLanding, { categoryMetadata } from "@/components/CategoryLanding";

export const metadata: Metadata = categoryMetadata("field-targets");

export default function FieldTargetsCategoryPage() {
  return <CategoryLanding slug="field-targets" />;
}
