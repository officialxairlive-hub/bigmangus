import type { Metadata } from "next";
import CategoryLanding, { categoryMetadata } from "@/components/CategoryLanding";

export const metadata: Metadata = categoryMetadata("trauma-care");

export default function TraumaCarePage() {
  return <CategoryLanding slug="trauma-care" />;
}
