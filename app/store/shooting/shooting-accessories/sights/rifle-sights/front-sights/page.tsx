import type { Metadata } from "next";
import CategoryLanding, { categoryMetadata } from "@/components/CategoryLanding";

export const metadata: Metadata = categoryMetadata("front-sights");

export default function FrontSightsCategoryPage() {
  return <CategoryLanding slug="front-sights" />;
}
