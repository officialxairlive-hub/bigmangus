import type { Metadata } from "next";
import CategoryLanding, { categoryMetadata } from "@/components/CategoryLanding";

export const metadata: Metadata = categoryMetadata("hobby-pellets");

export default function HobbyPelletsCategoryPage() {
  return <CategoryLanding slug="hobby-pellets" />;
}
