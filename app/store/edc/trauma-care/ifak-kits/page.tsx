import type { Metadata } from "next";
import CategoryLanding, { categoryMetadata } from "@/components/CategoryLanding";

export const metadata: Metadata = categoryMetadata("ifak-kits");

export default function IfakKitsPage() {
  return <CategoryLanding slug="ifak-kits" />;
}
