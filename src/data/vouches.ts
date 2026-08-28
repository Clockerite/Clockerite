export interface Vouch {
  id: string;
  name: string;
  username: string;
  timestamp: string;
  message: string;
  profileImage?: string;
  submittedAt?: string;
  status?: "pending" | "approved" | "rejected";
  relationship?: string;
}

// Public, approved vouches. A future moderation backend can replace this source.
export const vouches: Vouch[] = [
  { id: "example-user", name: "Example User", username: "@example", timestamp: "Today at 2:41 PM", message: "Clockerite is genuinely one of the best developers I've worked with. Always creative, reliable, and willing to go the extra mile." },
  { id: "another-user", name: "Another User", username: "@anotheruser", timestamp: "Yesterday at 8:17 PM", message: "Really impressed with the work you've been putting out. The projects always feel polished and thoughtfully made." },
  { id: "community-member", name: "Community Member", username: "@community", timestamp: "August 18 at 6:32 PM", message: "I've followed Clockerite for a while now and it's been awesome watching everything develop." },
  { id: "developer", name: "Developer", username: "@developer", timestamp: "August 15 at 4:12 PM", message: "Always enjoyed seeing the projects come together. There's a lot of thought behind the work." },
  { id: "friend", name: "Friend", username: "@friend", timestamp: "August 12 at 9:03 PM", message: "Great person to work with and always willing to help when something needs figuring out." },
  { id: "member", name: "Community Member", username: "@member", timestamp: "August 8 at 7:26 PM", message: "The attention to detail is what really stands out. Everything feels intentional." },
];
