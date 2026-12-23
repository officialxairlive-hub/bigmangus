import type { Metadata } from "next";
import CategoryLanding, { categoryMetadata } from "@/components/CategoryLanding";

export const metadata: Metadata = categoryMetadata("tire-inflators");

export default function TireInflatorsPage() {
  return <CategoryLanding slug="tire-inflators" />;
}
