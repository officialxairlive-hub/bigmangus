import type { Metadata } from "next";
import CategoryLanding, { categoryMetadata } from "@/components/CategoryLanding";

export const metadata: Metadata = categoryMetadata("tourniquets");

export default function TourniquetsPage() {
  return <CategoryLanding slug="tourniquets" />;
}
