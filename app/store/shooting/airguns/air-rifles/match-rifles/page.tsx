import type { Metadata } from "next";
import CategoryLanding, { categoryMetadata } from "@/components/CategoryLanding";

export const metadata: Metadata = categoryMetadata("match-rifles");

export default function MatchRiflesCategoryPage() {
  return <CategoryLanding slug="match-rifles" />;
}
