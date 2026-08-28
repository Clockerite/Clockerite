export const blogCategories = ["Scripting", "Building", "Modeling", "UI/UX", "Design", "Projects"] as const;

export type BlogCategory = (typeof blogCategories)[number];

export interface BlogPostPreview {
  slug: string;
  title: string;
  category: BlogCategory;
  excerpt: string;
  readingTime: string;
  date: string;
  sections?: BlogPostSection[];
}

export interface BlogPostSection {
  heading?: string;
  paragraphs: string[];
  visual?: "signal" | "space" | "form";
}

// Temporary preview entries: replace these with real published posts as the blog grows.
export const blogPosts: BlogPostPreview[] = [
  {
    slug: "signals-before-scripts",
    title: "Start with signals, not scripts",
    category: "Scripting",
    excerpt:
      "A practical note on defining the behavior a system needs before deciding how the code should be arranged.",
    readingTime: "4 min read",
    date: "2026-08-27",
    sections: [
      {
        paragraphs: [
          "A script is usually easier to write after the behavior has been described without code. Start with the signals: what changes, what should notice, and what must remain independent.",
          "That small pause creates clearer boundaries. It also makes the eventual implementation easier to test because each signal has a visible purpose.",
        ],
        visual: "signal",
      },
      {
        heading: "Let behavior lead the structure",
        paragraphs: [
          "When the desired response is clear, the shape of the code tends to follow. Systems stay smaller, dependencies become easier to see, and changes are less likely to travel somewhere unexpected.",
        ],
        visual: "form",
      },
      {
        heading: "Name the moments that matter",
        paragraphs: [
          "Begin with the moments a player or user can actually notice. A door opens, a state changes, a tool becomes available, or a piece of feedback confirms that an action landed. These observable moments make a better planning language than a premature list of classes and files.",
          "Once those moments are named, it becomes easier to decide which system owns each response and which systems only need to listen. The implementation gains a direction without becoming rigid too early.",
        ],
        visual: "signal",
      },
      {
        heading: "Keep ownership narrow",
        paragraphs: [
          "A useful signal describes something that happened; it should not quietly become permission for every listener to change everything. Narrow ownership keeps an interaction understandable when the project becomes larger.",
          "If one module owns the state and other modules respond through small, explicit effects, debugging remains a sequence that can be followed rather than a search through unrelated side effects.",
        ],
      },
      {
        heading: "Prototype the sequence",
        paragraphs: [
          "Before polishing the final architecture, build the smallest complete sequence. Trigger the signal, observe the response, and confirm the fallback behavior. A thin vertical slice exposes missing assumptions much earlier than a large collection of disconnected utilities.",
          "This is also where timing becomes visible. Interactions that looked simple on paper may need cancellation, debouncing, or a clear final state when users act faster than expected.",
        ],
        visual: "space",
      },
      {
        heading: "Design for interruption",
        paragraphs: [
          "Real interactions rarely occur in a perfect order. A player can leave an area midway through an animation, a request can finish after a view has changed, and a second action can arrive before the first has settled.",
          "Treating interruption as a normal path produces calmer systems. Each response should know how to stop, how to be replaced, and which final state is authoritative.",
        ],
      },
      {
        heading: "Make feedback proportional",
        paragraphs: [
          "Not every signal deserves a large animation or a loud notification. Small state changes can use a shift in color or weight, while important transitions can claim more space and time. Proportional feedback keeps the interface expressive without making it noisy.",
          "The best test is whether someone can understand what changed without having their attention pulled away from what they were already doing.",
        ],
        visual: "form",
      },
      {
        heading: "Test the boundaries",
        paragraphs: [
          "Test the signal at the edges of its intended life: before initialization, during rapid repetition, after cleanup, and while another state change is underway. These cases reveal whether the boundary is real or only works along the happy path.",
          "A boundary that survives those conditions is easier to reuse because its callers do not need private knowledge of its internal timing.",
        ],
      },
      {
        heading: "Refine after evidence",
        paragraphs: [
          "Once the complete behavior works, refine the names and structure around what the prototype taught you. Some signals will combine naturally; others will need to split because they represent different moments after all.",
          "This order keeps abstraction connected to evidence. The resulting code is not merely tidy—it describes the actual experience the project needs to deliver.",
        ],
        visual: "signal",
      },
      {
        heading: "Leave a readable trail",
        paragraphs: [
          "Future changes become safer when the path from action to response remains visible. Keep event names concrete, keep listeners close to their effects, and document the few ordering guarantees that genuinely matter.",
          "The goal is not to predict every future feature. It is to make the next change understandable enough that it can be added without rediscovering the whole system.",
        ],
      },
    ],
  },
  {
    slug: "spaces-that-guide-players",
    title: "Building spaces that guide the player",
    category: "Building",
    excerpt:
      "How silhouette, spacing, and landmarks can quietly direct movement without covering the environment in instructions.",
    readingTime: "5 min read",
    date: "2026-08-20",
  },
  {
    slug: "readable-model-silhouettes",
    title: "Modeling for readable silhouettes",
    category: "Modeling",
    excerpt:
      "A short exploration of shape hierarchy and why a model should remain recognizable before its smallest details arrive.",
    readingTime: "3 min read",
    date: "2026-08-12",
  },
  {
    slug: "tools-that-remove-repetition",
    title: "Small tools that remove repeated work",
    category: "Scripting",
    excerpt:
      "A look at the modest utilities that make building faster without turning a project into a framework.",
    readingTime: "4 min read",
    date: "2026-08-04",
  },
  {
    slug: "landmarks-rhythm-player-flow",
    title: "Landmarks, rhythm, and player flow",
    category: "Building",
    excerpt:
      "Using changes in scale and rhythm to make a space legible before a player has learned its layout.",
    readingTime: "6 min read",
    date: "2026-07-26",
  },
  {
    slug: "detail-at-a-distance",
    title: "Detail that survives at a distance",
    category: "Modeling",
    excerpt:
      "Choosing which details support the form and which disappear once the camera moves back.",
    readingTime: "3 min read",
    date: "2026-07-17",
  },
  {
    slug: "interfaces-that-belong",
    title: "Interfaces that belong to the world",
    category: "UI/UX",
    excerpt:
      "How type, motion, and feedback can make an interface feel native to its project instead of layered on top.",
    readingTime: "5 min read",
    date: "2026-07-09",
  },
  {
    slug: "clear-state-transitions",
    title: "Making state changes easy to read",
    category: "UI/UX",
    excerpt:
      "A practical note on giving interactions enough feedback without making every response demand attention.",
    readingTime: "4 min read",
    date: "2026-06-30",
  },
];
