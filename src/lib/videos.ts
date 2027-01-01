// Everything shown on the /videos page for parents.
//
// To show a platform, paste your profile link into `profileUrl`.
// To add a new video, copy the example line into `videos`, newest first.
// A platform with no profile link and no videos stays hidden.
//
//   { title: "Why x² · x³ = x⁵", url: "https://www.youtube.com/watch?v=...", date: "2027-01-01" },

export interface Video {
  title: string;
  url: string;
  /** YYYY-MM-DD */
  date: string;
}

export interface Platform {
  id: "youtube" | "instagram" | "tiktok" | "x" | "telegram";
  name: string;
  profileUrl: string;
  videos: Video[];
}

export const PLATFORMS: Platform[] = [
  { id: "youtube", name: "YouTube", profileUrl: "https://www.youtube.com/@misspamteacheswritinganddebate", videos: [] },
  { id: "instagram", name: "Instagram", profileUrl: "", videos: [] },
  { id: "tiktok", name: "TikTok", profileUrl: "", videos: [] },
  { id: "x", name: "X", profileUrl: "", videos: [] },
  { id: "telegram", name: "Telegram", profileUrl: "", videos: [] },
];

/** The video id of a YouTube watch, Shorts or youtu.be link, or null. */
export function youtubeId(url: string): string | null {
  const m = url.match(/(?:youtube\.com\/(?:watch\?(?:.*&)?v=|shorts\/)|youtu\.be\/)([\w-]{11})/);
  return m ? m[1] : null;
}
