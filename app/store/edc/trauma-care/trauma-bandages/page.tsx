import type { Metadata } from "next";
import CategoryLanding, { categoryMetadata } from "@/components/CategoryLanding";

export const metadata: Metadata = categoryMetadata("trauma-bandages");

export default function TraumaBandagesPage() {
  return <CategoryLanding slug="trauma-bandages" />;
}
