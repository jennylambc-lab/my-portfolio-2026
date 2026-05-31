import { portfolioImage } from "./images";

export const navItems = [
  { label: "Graphic Design", href: "/graphic-design" },
  { label: "Exhibition Design", href: "/exhibition-design" },
  { label: "Personal Creation", href: "/personal-creation" },
  { label: "Profile Introduction", href: "/#about" },
  { label: "Contact Info", href: "/#contact" },
] as const;

export type Project = {
  id: string;
  title: string;
  category: string;
  image: string;
  span?: string;
  aspect?: string;
};

export const graphicDesignProjects: Project[] = [
  {
    id: "gd-1",
    title: "Meridian Brand System",
    category: "Graphic Design",
    image: portfolioImage("gd-meridian", 1200, 1500),
    span: "lg:col-span-7 lg:row-span-2",
    aspect: "aspect-[4/5] lg:aspect-auto lg:min-h-[520px]",
  },
  {
    id: "gd-2",
    title: "Quiet Form Magazine",
    category: "Graphic Design",
    image: portfolioImage("gd-quiet-form", 1200, 900),
    span: "lg:col-span-5",
    aspect: "aspect-[4/3]",
  },
  {
    id: "gd-3",
    title: "Atlas Type Foundry",
    category: "Graphic Design",
    image: portfolioImage("gd-atlas-type", 1200, 900),
    span: "lg:col-span-6",
    aspect: "aspect-[4/3]",
  },
  {
    id: "gd-4",
    title: "Solstice Packaging",
    category: "Graphic Design",
    image: portfolioImage("gd-solstice", 1200, 900),
    span: "lg:col-span-6",
    aspect: "aspect-[4/3]",
  },
];

export const exhibitionDesignProjects: Project[] = [
  {
    id: "ex-1",
    title: "Liminal Pavilion",
    category: "Exhibition Design",
    image: portfolioImage("ex-liminal", 1200, 900),
    span: "lg:col-span-5",
    aspect: "aspect-[4/3]",
  },
  {
    id: "ex-2",
    title: "Spatial Narratives",
    category: "Exhibition Design",
    image: portfolioImage("ex-spatial", 1200, 750),
    span: "lg:col-span-7",
    aspect: "aspect-[16/10]",
  },
  {
    id: "ex-3",
    title: "Archive of Light",
    category: "Exhibition Design",
    image: portfolioImage("ex-archive", 1200, 900),
    span: "lg:col-span-6",
    aspect: "aspect-[4/3]",
  },
  {
    id: "ex-4",
    title: "Horizon Gallery",
    category: "Exhibition Design",
    image: portfolioImage("ex-horizon", 1200, 900),
    span: "lg:col-span-6",
    aspect: "aspect-[4/3]",
  },
];

export const personalCreations = [
  {
    id: "pc-1",
    title: "Chromatic Studies",
    image: portfolioImage("pc-chromatic", 800, 1067),
  },
  {
    id: "pc-2",
    title: "Paper & Light",
    image: portfolioImage("pc-paper-light", 800, 1067),
  },
  {
    id: "pc-3",
    title: "Urban Fragments",
    image: portfolioImage("pc-urban", 800, 1067),
  },
  {
    id: "pc-4",
    title: "Negative Space",
    image: portfolioImage("pc-negative", 800, 1067),
  },
  {
    id: "pc-5",
    title: "Material Echo",
    image: portfolioImage("pc-material", 800, 1067),
  },
  {
    id: "pc-6",
    title: "Silent Geometry",
    image: portfolioImage("pc-geometry", 800, 1067),
  },
] as const;

export const sectionPreviews = {
  graphicDesign: {
    eyebrow: "Selected Work",
    title: "Graphic Design",
    description:
      "Brand systems, editorial layouts, and visual identities rooted in restraint and clarity.",
    href: "/graphic-design",
  },
  exhibitionDesign: {
    eyebrow: "Spatial Practice",
    title: "Exhibition Design",
    description:
      "Immersive environments that translate narrative into physical experience.",
    href: "/exhibition-design",
  },
  personalCreation: {
    eyebrow: "Creative Sandbox",
    title: "Personal Creation",
    description:
      "Experiments in form, color, and material — visual studies beyond client briefs.",
    href: "/personal-creation",
  },
} as const;

export const socialLinks = [
  { label: "LinkedIn", href: "https://linkedin.com" },
  { label: "Instagram", href: "https://instagram.com" },
  { label: "Behance", href: "https://behance.net" },
] as const;
