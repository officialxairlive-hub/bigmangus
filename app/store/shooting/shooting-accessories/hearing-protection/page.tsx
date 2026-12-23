import type { Metadata } from "next";
import CategoryLanding, { categoryMetadata } from "@/components/CategoryLanding";

export const metadata: Metadata = categoryMetadata("hearing-protection");

export default function HearingProtectionCategoryPage() {
  return <CategoryLanding slug="hearing-protection" />;
}
