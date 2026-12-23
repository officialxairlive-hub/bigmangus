import type { Metadata } from "next";
import CategoryLanding, { categoryMetadata } from "@/components/CategoryLanding";

export const metadata: Metadata = categoryMetadata("expandable-batons");

export default function ExpandableBatonsPage() {
  return <CategoryLanding slug="expandable-batons" />;
}
