import type { Metadata } from "next";
import CategoryLanding, { categoryMetadata } from "@/components/CategoryLanding";

export const metadata: Metadata = categoryMetadata("match-pistols");

export default function MatchPistolsCategoryPage() {
  return <CategoryLanding slug="match-pistols" />;
}
