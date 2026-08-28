export type SocialIconName = "roblox" | "instagram" | "x" | "twitch" | "github" | "discord" | "youtube";

export interface SocialProfile {
  label: string;
  icon: SocialIconName;
  href?: string;
}

// Add future profiles here. Entries without an href stay visibly unavailable
// rather than linking to a fake destination.
export const socialProfiles: SocialProfile[] = [
  {
    label: "Roblox",
    icon: "roblox",
    href: "https://www.roblox.com/users/297351032/profile",
  },
  {
    label: "Instagram",
    icon: "instagram",
    href: "https://www.instagram.com/clockerite/",
  },
  {
    label: "X",
    icon: "x",
    href: "https://x.com/Clockerite",
  },
  {
    label: "Twitch",
    icon: "twitch",
    href: "https://www.twitch.tv/clockerite",
  },
  {
    label: "GitHub",
    icon: "github",
    href: "https://github.com/Clockerite",
  },
  { label: "Discord", icon: "discord" },
  { label: "YouTube", icon: "youtube" },
];
