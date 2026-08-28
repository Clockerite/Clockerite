export type ShopProductType = "Book" | "Script" | "System" | "UI Asset" | "Model" | "Graphic" | "Template";
export type ProductStatus = "Featured" | "New" | "Free" | "Preview";

export interface ShopMedia {
  label: string;
  accent: string;
  variant: "book" | "interface" | "system" | "object" | "graphic";
}

export interface ShopProduct {
  slug: string;
  name: string;
  subtitle?: string;
  type: ShopProductType;
  category: string;
  categorySlug: string;
  priceCents: number;
  description: string;
  longDescription: string;
  creator: string;
  tags: string[];
  status: ProductStatus;
  featured?: boolean;
  publishedAt: string;
  popularity: number;
  media: ShopMedia[];
  included: string[];
  compatibility?: string[];
  version?: string;
  book?: {
    author: string;
    level: "Beginner" | "Intermediate" | "Advanced";
    pages: number;
    format: string;
    edition: string;
    topic: string;
    series?: string;
  };
}

export interface ShopCategory {
  slug: string;
  name: string;
  shortName: string;
  description: string;
  accent: string;
  productTypes?: ShopProductType[];
  featured?: boolean;
}

export const shopCategories: ShopCategory[] = [
  { slug: "books", name: "Books & Tutorials", shortName: "Books", description: "Structured guides for learning by building real things.", accent: "#6f63e8", productTypes: ["Book"], featured: true },
  { slug: "assets", name: "Asset Store", shortName: "Assets", description: "A broad shelf of reusable models, interfaces, graphics, templates, and systems.", accent: "#3b82f6", productTypes: ["Script", "System", "UI Asset", "Model", "Graphic", "Template"], featured: true },
  { slug: "scripts", name: "Scripts & Systems", shortName: "Scripts", description: "Reusable behavior, tools, and foundations for projects that need to move.", accent: "#d05b9d", productTypes: ["Script", "System"] },
  { slug: "ui-assets", name: "UI Assets", shortName: "UI", description: "Interface kits and components built to be adapted rather than merely dropped in.", accent: "#2da772", productTypes: ["UI Asset"] },
  { slug: "models", name: "Models", shortName: "Models", description: "Readable, game-ready object studies and modular environment pieces.", accent: "#9a6de0", productTypes: ["Model"] },
  { slug: "graphics", name: "Graphics & Templates", shortName: "Graphics", description: "Visual building blocks for presentations, releases, and digital spaces.", accent: "#e69343", productTypes: ["Graphic", "Template"] },
];

// Temporary storefront content. Replace these entries with real catalog records later.
export const shopProducts: ShopProduct[] = [
  {
    slug: "scripting-from-signals",
    name: "Scripting from Signals",
    subtitle: "Design behavior before writing code",
    type: "Book", category: "Books & Tutorials", categorySlug: "books", priceCents: 2400,
    description: "A practical guide to planning readable systems before the first function is written.",
    longDescription: "Learn to translate behavior into signals, boundaries, and testable responsibilities. The examples focus on Roblox-flavored scripting, while the thinking applies to interactive systems more broadly.",
    creator: "Clockerite", tags: ["scripting", "architecture", "roblox", "beginner"], status: "Featured", featured: true, publishedAt: "2026-08-20", popularity: 96,
    media: [
      { label: "Front cover", accent: "#536cf0", variant: "book" },
      { label: "Chapter layout", accent: "#9a6de0", variant: "interface" },
      { label: "System diagrams", accent: "#2da772", variant: "system" },
    ],
    included: ["Digital PDF edition", "Example diagrams", "Companion exercise files"],
    book: { author: "Joni / Clockerite", level: "Beginner", pages: 184, format: "PDF", edition: "First edition", topic: "Scripting architecture", series: "Build Clearly" },
  },
  {
    slug: "interfaces-that-belong",
    name: "Interfaces That Belong",
    subtitle: "UI that feels native to the world around it",
    type: "Book", category: "Books & Tutorials", categorySlug: "books", priceCents: 2800,
    description: "A visual tutorial book about hierarchy, interaction, and designing UI with a sense of place.",
    longDescription: "A project-led exploration of interface composition: hierarchy, spacing, interaction states, responsive behavior, and the small visual decisions that keep a screen from feeling pasted onto its world.",
    creator: "Clockerite", tags: ["ui", "ux", "design", "intermediate"], status: "New", featured: true, publishedAt: "2026-08-25", popularity: 91,
    media: [
      { label: "Front cover", accent: "#d05b9d", variant: "book" },
      { label: "Interface spread", accent: "#3b82f6", variant: "interface" },
      { label: "Component notes", accent: "#e69343", variant: "graphic" },
    ],
    included: ["Digital PDF edition", "Interface worksheets", "Component checklist"],
    compatibility: ["Any modern design tool"],
    book: { author: "Joni / Clockerite", level: "Intermediate", pages: 216, format: "PDF", edition: "First edition", topic: "UI / UX", series: "Build Clearly" },
  },
  {
    slug: "readable-worlds",
    name: "Readable Worlds",
    subtitle: "Shape, rhythm, and landmarks for environment design",
    type: "Book", category: "Books & Tutorials", categorySlug: "books", priceCents: 2600,
    description: "A field guide to building environments players can understand without instruction overlays.",
    longDescription: "Use silhouette, rhythm, contrast, landmarks, and deliberate repetition to guide attention through digital environments. Each chapter turns one spatial principle into a compact study.",
    creator: "Clockerite", tags: ["building", "modeling", "level design", "intermediate"], status: "Preview", featured: true, publishedAt: "2026-08-12", popularity: 84,
    media: [
      { label: "Front cover", accent: "#2da772", variant: "book" },
      { label: "Environment study", accent: "#e69343", variant: "object" },
      { label: "Landmark diagrams", accent: "#3b82f6", variant: "system" },
    ],
    included: ["Digital PDF edition", "Planning templates", "Visual study pack"],
    book: { author: "Joni / Clockerite", level: "Intermediate", pages: 196, format: "PDF", edition: "Preview edition", topic: "Environment design", series: "Build Clearly" },
  },
  {
    slug: "state-machine-starter",
    name: "State Machine Starter",
    type: "System", category: "Scripts & Systems", categorySlug: "scripts", priceCents: 1800,
    description: "A readable state foundation for interactive Roblox systems.",
    longDescription: "A compact, documented state-machine foundation intended for adaptation. It keeps transitions explicit, exposes clear lifecycle hooks, and avoids hiding behavior behind unnecessary abstraction.",
    creator: "Clockerite", tags: ["roblox", "luau", "system", "state"], status: "Featured", publishedAt: "2026-08-18", popularity: 88,
    media: [{ label: "System overview", accent: "#d05b9d", variant: "system" }, { label: "API preview", accent: "#536cf0", variant: "interface" }],
    included: ["Luau source files", "Setup guide", "Example implementation"], compatibility: ["Roblox Studio", "Luau"], version: "0.9 preview",
  },
  {
    slug: "interaction-signal-kit",
    name: "Interaction Signal Kit",
    type: "Script", category: "Scripts & Systems", categorySlug: "scripts", priceCents: 0,
    description: "Small signal utilities for decoupling common interactions.",
    longDescription: "A free starter set of focused signal utilities designed for small projects and prototypes. The package favors readable APIs and intentionally limited scope.",
    creator: "Clockerite", tags: ["roblox", "luau", "signals", "free"], status: "Free", publishedAt: "2026-08-27", popularity: 82,
    media: [{ label: "Package map", accent: "#2da772", variant: "system" }, { label: "Code example", accent: "#536cf0", variant: "interface" }],
    included: ["Luau source files", "Quick-start example"], compatibility: ["Roblox Studio", "Luau"], version: "1.0 preview",
  },
  {
    slug: "quiet-interface-kit",
    name: "Quiet Interface Kit",
    type: "UI Asset", category: "UI Assets", categorySlug: "ui-assets", priceCents: 1400,
    description: "A restrained set of adaptable controls, panels, and navigation pieces.",
    longDescription: "A small UI foundation centered on spacing, hierarchy, and interaction clarity. Components are designed as starting points rather than a locked visual theme.",
    creator: "Clockerite", tags: ["ui", "components", "roblox", "design"], status: "New", publishedAt: "2026-08-26", popularity: 79,
    media: [{ label: "Component board", accent: "#2da772", variant: "interface" }, { label: "Dark theme", accent: "#9a6de0", variant: "interface" }, { label: "Layout examples", accent: "#3b82f6", variant: "system" }],
    included: ["Component source", "Light and dark tokens", "Usage notes"], compatibility: ["Roblox Studio"], version: "0.8 preview",
  },
  {
    slug: "modular-workshop-pack",
    name: "Modular Workshop Pack",
    type: "Model", category: "Models", categorySlug: "models", priceCents: 2200,
    description: "Readable workshop pieces for assembling compact creative spaces.",
    longDescription: "A modular set of worktables, shelving, storage, lamps, and smaller props designed around clean silhouettes and flexible placement.",
    creator: "Clockerite", tags: ["modeling", "environment", "roblox", "modular"], status: "Featured", publishedAt: "2026-08-15", popularity: 86,
    media: [{ label: "Workshop overview", accent: "#9a6de0", variant: "object" }, { label: "Modular pieces", accent: "#e69343", variant: "object" }, { label: "Scale reference", accent: "#3b82f6", variant: "system" }],
    included: ["18 modular models", "Material variants", "Scale reference scene"], compatibility: ["Roblox Studio"], version: "1.0 preview",
  },
  {
    slug: "signal-icons",
    name: "Signal Icons",
    type: "Graphic", category: "Graphics & Templates", categorySlug: "graphics", priceCents: 900,
    description: "Forty compact interface symbols with a soft technical character.",
    longDescription: "A focused icon family for actions, status, navigation, and tools. The shapes share consistent optical sizing and line weight across the set.",
    creator: "Clockerite", tags: ["icons", "ui", "svg", "graphics"], status: "New", publishedAt: "2026-08-24", popularity: 72,
    media: [{ label: "Icon sheet", accent: "#e69343", variant: "graphic" }, { label: "Interface use", accent: "#2da772", variant: "interface" }],
    included: ["40 SVG icons", "PNG exports", "Usage guide"], compatibility: ["SVG-compatible design tools"], version: "1.0 preview",
  },
  {
    slug: "project-map-template",
    name: "Project Map Template",
    type: "Template", category: "Graphics & Templates", categorySlug: "graphics", priceCents: 0,
    description: "A free visual worksheet for mapping features, dependencies, and unknowns.",
    longDescription: "A flexible project-planning sheet that keeps goals, moving parts, dependencies, risks, and next actions visible without becoming a project-management system.",
    creator: "Clockerite", tags: ["planning", "template", "free", "project"], status: "Free", publishedAt: "2026-08-28", popularity: 77,
    media: [{ label: "Template preview", accent: "#536cf0", variant: "system" }, { label: "Filled example", accent: "#d05b9d", variant: "graphic" }],
    included: ["Printable PDF", "Editable SVG"], compatibility: ["PDF reader", "SVG-compatible editor"], version: "1.0 preview",
  },
];

export const formatShopPrice = (priceCents: number) => priceCents === 0 ? "Free" : new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" }).format(priceCents / 100);

export const getShopCategory = (slug: string) => shopCategories.find((category) => category.slug === slug);

export const getProductsForCategory = (slug: string) => {
  const category = getShopCategory(slug);
  if (!category) return [];
  return shopProducts.filter((product) => category.productTypes?.includes(product.type));
};

export const getRelatedProducts = (product: ShopProduct, limit = 3) => shopProducts
  .filter((candidate) => candidate.slug !== product.slug)
  .map((candidate) => ({ candidate, score: candidate.tags.filter((tag) => product.tags.includes(tag)).length + (candidate.categorySlug === product.categorySlug ? 2 : 0) }))
  .sort((a, b) => b.score - a.score || b.candidate.popularity - a.candidate.popularity)
  .slice(0, limit)
  .map(({ candidate }) => candidate);
