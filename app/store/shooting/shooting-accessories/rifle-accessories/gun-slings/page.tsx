import type { Metadata } from "next";
import CategoryLanding, { categoryMetadata } from "@/components/CategoryLanding";

export const metadata: Metadata = categoryMetadata("gun-slings");

export default function GunSlingsCategoryPage() {
  return <CategoryLanding slug="gun-slings" />;
}
