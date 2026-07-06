export type Look = {
  id: string;
  title: string;
  category: string;
  aspect: "portrait" | "square";
};

// No product photography yet — pages render an art-directed placeholder
// plate (see components/PlaceholderPlate.tsx) using these fields. Swap in
// real imagery by rendering <Image> instead of <PlaceholderPlate> once
// photography is available.
export const collections: Look[] = [
  { id: "01", title: "The Ivory Coat", category: "Outerwear", aspect: "portrait" },
  { id: "02", title: "Silk Column Dress", category: "Eveningwear", aspect: "portrait" },
  { id: "03", title: "Tailored Wool Suit", category: "Ready-to-Wear", aspect: "portrait" },
  { id: "04", title: "Cashmere Wrap", category: "Accessories", aspect: "square" },
  { id: "05", title: "The Atelier Trench", category: "Outerwear", aspect: "portrait" },
  { id: "06", title: "Draped Satin Gown", category: "Eveningwear", aspect: "portrait" },
  { id: "07", title: "Structured Blazer", category: "Ready-to-Wear", aspect: "portrait" },
  { id: "08", title: "Leather Gloves", category: "Accessories", aspect: "square" },
  { id: "09", title: "The Heritage Scarf", category: "Accessories", aspect: "square" },
];

export const values = [
  { title: "Ethically Sourced", detail: "Every textile is traced to its origin and certified fair-trade." },
  { title: "Made to Last", detail: "Constructed by master ateliers using century-old techniques." },
  { title: "Limited Edition", detail: "Each collection is produced in small, numbered runs." },
  { title: "Timeless Design", detail: "Silhouettes built to outlive the season they were born in." },
];

export const journal = [
  {
    id: "craft-of-silence",
    title: "The Craft of Silence: Inside Our Atelier",
    excerpt:
      "A quiet workshop in Florence where every stitch is placed by hand — and why that matters more than ever.",
  },
  {
    id: "future-of-luxury",
    title: "What Luxury Means in an Age of Excess",
    excerpt:
      "Our creative director on restraint, permanence, and designing for the next hundred years.",
  },
];

export const boutiques = [
  { city: "Milan", address: "Via Monte Napoleone 12, 20121 Milano" },
  { city: "Paris", address: "24 Rue Saint-Honoré, 75001 Paris" },
  { city: "Ho Chi Minh City", address: "Đồng Khởi, Quận 1, TP.HCM" },
];
