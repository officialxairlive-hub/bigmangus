import type { Metadata } from "next";
import CategoryLanding, { categoryMetadata } from "@/components/CategoryLanding";

export const metadata: Metadata = categoryMetadata("bbs");

export default function BbsCategoryPage() {
  return <CategoryLanding slug="bbs" />;
}
