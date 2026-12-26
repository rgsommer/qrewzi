import type { MetadataRoute } from "next";

// Next.js sitemap.xml convention — served at /sitemap.xml.
// One entry per public marketing route. Pricing priority slightly bumped
// because that's the conversion page.
export default function sitemap(): MetadataRoute.Sitemap {
  const base = "https://www.qrewzi.com";
  // Bump this when page content changes; a fresh date on every build tells
  // crawlers nothing.
  const now = new Date("2026-11-11");
  // The pages brought up to date with the product on 2026-12-12.
  const dec12 = new Date("2026-12-12");
  // The pages brought up to date again on 2026-12-15.
  const dec15 = new Date("2026-12-15");
  const p = (path: string, priority: number, changeFrequency: "daily" | "weekly" | "monthly", lastModified = now) => ({
    url: `${base}${path}`,
    lastModified,
    changeFrequency,
    priority,
  });

  return [
    p("/",              1.0, "weekly", dec12),
    p("/escape-rooms",  0.95, "weekly", dec12),
    // The pages that answer a teacher's question in so many words.
    p("/classroom-scavenger-hunt", 0.95, "monthly"),
    p("/qr-code-scavenger-hunt", 0.9, "monthly"),
    p("/ai-scavenger-hunt-generator", 0.9, "monthly"),
    p("/review-games", 0.9, "monthly"),
    p("/study-and-test", 0.9, "monthly", dec15),
    p("/online-tests", 0.9, "monthly", dec12),
    p("/gamified-studying", 0.9, "monthly", dec12),
    p("/goosechase-alternative", 0.85, "monthly"),
    p("/kahoot-alternative", 0.85, "monthly", dec12),
    p("/compare", 0.85, "monthly", dec12),
    p("/game-modes",    0.9, "monthly", dec15),
    p("/face-off",      0.9, "monthly", dec15),
    p("/trivia-night",  0.9, "monthly", dec12),
    p("/imagineit",     0.9, "monthly"),
    p("/think-pair-share", 0.9, "monthly"),
    p("/social-emotional-learning", 0.9, "monthly"),
    p("/youth-groups",  0.85, "monthly"),
    p("/murder-mystery-party", 0.85, "monthly", new Date("2026-11-22")),
    p("/prayer",        0.85, "monthly"),
    p("/teams",         0.85, "monthly", dec12),
    p("/features",      0.8, "monthly", dec15),
    p("/how-it-works",  0.8, "monthly", dec12),
    p("/pricing",       0.7, "monthly"),
    p("/free",          0.6, "monthly", dec12),
    p("/about",         0.5, "monthly", dec12),
    p("/app",           0.6, "monthly", new Date("2026-11-28")),
    p("/support",       0.4, "monthly", new Date("2026-12-26")),
    p("/contact",       0.4, "monthly", new Date("2026-11-28")),
    p("/privacy",       0.3, "monthly"),
    p("/delete-data",   0.2, "monthly"),
    p("/terms",         0.3, "monthly"),
  ];
}
