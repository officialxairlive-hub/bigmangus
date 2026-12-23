import type { Metadata } from "next";
import CategoryLanding, { categoryMetadata } from "@/components/CategoryLanding";

export const metadata: Metadata = categoryMetadata("stickers");

export default function StickersCategoryPage() {
  return <CategoryLanding slug="stickers" />;
}
