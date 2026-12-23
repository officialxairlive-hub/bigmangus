import type { Metadata } from "next";
import CategoryLanding, { categoryMetadata } from "@/components/CategoryLanding";

export const metadata: Metadata = categoryMetadata("other-targets");

export default function OtherTargetsCategoryPage() {
  return <CategoryLanding slug="other-targets" />;
}
