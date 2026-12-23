import type { Metadata } from "next";
import CategoryLanding, { categoryMetadata } from "@/components/CategoryLanding";

export const metadata: Metadata = categoryMetadata("pepper-spray");

export default function PepperSprayPage() {
  return <CategoryLanding slug="pepper-spray" />;
}
