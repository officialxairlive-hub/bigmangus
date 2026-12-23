import type { Metadata } from "next";
import CategoryLanding, { categoryMetadata } from "@/components/CategoryLanding";

export const metadata: Metadata = categoryMetadata("hobby-rifles");

export default function HobbyRiflesCategoryPage() {
  return <CategoryLanding slug="hobby-rifles" />;
}
