export interface VideoEntry {
  youtubeUrl: string;
  title: string;
  description?: string;
  category?: string;
}

export const videos: VideoEntry[] = [
  // Temporary embed test. Replace or remove this entry when real content is ready.
  {
    youtubeUrl: "https://www.youtube.com/watch?v=M7lc1UVf-VE",
    title: "Embedded video test",
    description:
      "A temporary YouTube entry used to verify playback, responsive sizing, and the video-panel system.",
    category: "Test content",
  },
];
