import type { Metadata } from "next";
import CategoryLanding, { categoryMetadata } from "@/components/CategoryLanding";

export const metadata: Metadata = categoryMetadata("butt-plates");

export default function ButtPlatesCategoryPage() {
  return <CategoryLanding slug="butt-plates" />;
}
