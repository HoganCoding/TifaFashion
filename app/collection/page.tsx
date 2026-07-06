import type { Metadata } from "next";
import CollectionView from "@/components/views/CollectionView";

export const metadata: Metadata = {
  title: "Collection",
  description:
    "Explore the full Tifa Fashion lookbook — outerwear, eveningwear, ready-to-wear, and accessories crafted in limited runs.",
};

export default function CollectionPage() {
  return <CollectionView />;
}
