import type { Metadata } from "next";
import CategoryLanding, { categoryMetadata } from "@/components/CategoryLanding";

export const metadata: Metadata = categoryMetadata("airguns");

export default function AirgunsCategoryPage() {
  return <CategoryLanding slug="airguns" />;
}
