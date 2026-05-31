/** Seeded picsum URLs — stable placeholders that won't 404 like removed Unsplash photos. */
export function portfolioImage(seed: string, width: number, height: number) {
  return `https://picsum.photos/seed/${encodeURIComponent(seed)}/${width}/${height}`;
}

export const images = {
  hero: "/images/profile moon.jpg",
  aboutPortrait: portfolioImage("portfolio-portrait", 800, 1000),
} as const;

