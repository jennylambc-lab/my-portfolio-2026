export const site = {
  name: "Jenny Lam",
  monogram: { first: "J", last: "L" },
  role: "Art and Design Lover",
  tagline:
    "Crafting thoughtful visual narratives and spatial experiences, rooted in strong design thinking and creative problem-solving",
  email: "jennylambc@gmail.com",
  location: "Hong Kong",
  bio: [
    "Hello and welcome! My passion for art and design began at a young age, and it continues to drive my career journey today. I love combining spatial design with graphic storytelling. ",
    "Through my academic training and freelance graphic design experience, I have developed strong design thinking and logical problem-solving skills that allow me to approach every project from a unique perspective.",
    "As I take my steps into the industry, I am eager to bring my dedication, technical skills, and fresh eye to a collaborative team.",
    "Please feel free to explore my portfolio, and don't hesitate to reach out if you would like to connect or discuss how we can work together!",
  ],
  skills: [
    "Adobe Creative Suite",
    "AutoCAD",
    "3ds Max",
    "Hand sketching",
  ],
} as const;

export function pageTitle(section?: string) {
  return section ? `${section} — ${site.name}` : `${site.name} — ${site.role}`;
}
