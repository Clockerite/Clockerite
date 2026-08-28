export interface ShopProduct {
  slug: string;
  name: string;
  category: string;
  price: string;
  description: string;
  status: "Concept" | "In development" | "Planned";
  accent: string;
  shape: "soft" | "stack" | "orb" | "frame";
  featured?: boolean;
}

// Temporary product concepts for evaluating the Shop design. Nothing here is for sale yet.
export const shopProducts: ShopProduct[] = [
  { slug: "spark-desk-object", name: "Spark Desk Object", category: "Objects", price: "$—", description: "A small tactile marker for ideas worth returning to.", status: "In development", accent: "#3b82f6", shape: "orb", featured: true },
  { slug: "field-notes-01", name: "Field Notes 01", category: "Print", price: "$—", description: "A compact notebook for fragments, diagrams, and rough beginnings.", status: "Concept", accent: "#d879ab", shape: "stack" },
  { slug: "clockerite-icons", name: "Clockerite Icon Set", category: "Digital", price: "$—", description: "Friendly working icons with a slightly hand-built edge.", status: "Planned", accent: "#2da772", shape: "frame" },
  { slug: "after-hours-poster", name: "After Hours Print", category: "Print", price: "$—", description: "A limited color study drawn from the After Hours motion project.", status: "Concept", accent: "#9a6de0", shape: "soft" },
  { slug: "signal-loop-pack", name: "Signal Loop Pack", category: "Digital", price: "$—", description: "Small animated loops made for screens, streams, and experiments.", status: "Planned", accent: "#e69343", shape: "orb" },
];
