import type { Metadata } from "next";
import AboutView from "@/components/views/AboutView";

export const metadata: Metadata = {
  title: "Our Story",
  description:
    "The story of Tifa Fashion — a Florence-born atelier dedicated to timeless craftsmanship and quiet luxury.",
};

export default function AboutPage() {
  return <AboutView />;
}
