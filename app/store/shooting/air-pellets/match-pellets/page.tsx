import type { Metadata } from "next";
import CategoryLanding, { categoryMetadata } from "@/components/CategoryLanding";

export const metadata: Metadata = categoryMetadata("match-pellets");

export default function MatchPelletsCategoryPage() {
  return <CategoryLanding slug="match-pellets" />;
}
