import type { Metadata } from "next";
import CategoryLanding, { categoryMetadata } from "@/components/CategoryLanding";

export const metadata: Metadata = categoryMetadata("belts-pouches");

export default function BeltsPouchesCategoryPage() {
  return <CategoryLanding slug="belts-pouches" />;
}
