import type { Metadata } from "next";
import CategoryLanding, { categoryMetadata } from "@/components/CategoryLanding";

export const metadata: Metadata = categoryMetadata("ammo-boxes");

export default function AmmoBoxesCategoryPage() {
  return <CategoryLanding slug="ammo-boxes" />;
}
