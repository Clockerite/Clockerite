export interface NavigationItem {
  href: string;
  label: string;
}

export interface DiscoverDestination extends NavigationItem {
  category: string;
  description: string;
  cta: string;
  featured?: boolean;
}

export const primaryNavigation: NavigationItem[] = [
  { href: "/portfolio/", label: "Portfolio" },
  { href: "/blog/", label: "Blog" },
  { href: "/shop/", label: "Shop" },
];

export const menuNavigation: NavigationItem[] = [
  { href: "/content/", label: "Content" },
  { href: "/projects/", label: "Projects" },
  { href: "/about/", label: "About" },
  { href: "/vouches/", label: "Vouches" },
];

export const discoverDestinations: DiscoverDestination[] = [
  {
    href: "/portfolio/",
    label: "Portfolio",
    category: "Work",
    description:
      "Development, games, builds, models, media, experiments, and future work.",
    cta: "View portfolio",
    featured: true,
  },
  {
    href: "/content/",
    label: "Content",
    category: "Explore",
    description:
      "The growing library for writing, tutorials, resources, media, and other published work.",
    cta: "Explore content",
  },
  {
    href: "/blog/",
    label: "Blog",
    category: "Writing",
    description:
      "Development thoughts, experiments, tutorials, ideas, and things worth sharing.",
    cta: "Read the blog",
  },
  {
    href: "/projects/",
    label: "Projects",
    category: "Building",
    description:
      "Current projects, experiments, studios, concepts, and things in progress.",
    cta: "Explore projects",
  },
  {
    href: "/shop/",
    label: "Shop",
    category: "Creations",
    description:
      "Digital products, assets, media, and future Clockerite creations.",
    cta: "Visit the shop",
  },
  {
    href: "/about/",
    label: "About",
    category: "Clockerite",
    description:
      "The identity, direction, and ideas behind what Clockerite is becoming.",
    cta: "About Clockerite",
  },
];

export const footerNavigation: NavigationItem[] = [
  ...primaryNavigation,
  ...menuNavigation.filter((item) => item.label !== "Vouches"),
];
