import Image from "next/image";
import Link from "next/link";
import type { Project } from "@/lib/data";
import ProjectCard from "./ProjectCard";

type SectionPreviewProps = {
  id: string;
  eyebrow: string;
  title: string;
  description: string;
  href: string;
  projects?: Project[];
  creationImages?: { id: string; title: string; image: string }[];
  bordered?: boolean;
};

export default function SectionPreview({
  id,
  eyebrow,
  title,
  description,
  href,
  projects,
  creationImages,
  bordered = true,
}: SectionPreviewProps) {
  return (
    <section
      id={id}
      className={`scroll-mt-24 py-16 md:py-24 ${bordered ? "border-t border-border" : ""}`}
    >
      <div className="mx-auto max-w-7xl px-6 md:px-10 lg:px-12">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-[11px] font-medium uppercase tracking-[0.28em] text-muted">
              {eyebrow}
            </p>
            <h2 className="mt-3 font-display text-3xl tracking-tight text-foreground md:text-4xl">
              {title}
            </h2>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-muted">
              {description}
            </p>
          </div>
          <Link
            href={href}
            className="group inline-flex shrink-0 items-center gap-2 text-sm font-medium text-foreground transition-all duration-300 ease-in-out hover:text-accent"
          >
            View all work
            <span className="transition-transform duration-300 ease-in-out group-hover:translate-x-1">
              →
            </span>
          </Link>
        </div>

        {projects && projects.length > 0 && (
          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {projects.map((project) => (
              <ProjectCard
                key={project.id}
                title={project.title}
                category={project.category}
                image={project.image}
                aspect="aspect-[4/3]"
              />
            ))}
          </div>
        )}

        {creationImages && creationImages.length > 0 && (
          <div className="creations-scroll mt-10 flex gap-4 overflow-x-auto pb-2 md:gap-5">
            {creationImages.map((item) => (
              <Link
                key={item.id}
                href={href}
                className="group w-[58vw] shrink-0 sm:w-[38vw] md:w-[28vw] lg:w-[22vw]"
              >
                <div className="relative aspect-[3/4] overflow-hidden bg-border">
                  <Image
                    src={item.image}
                    alt={item.title}
                    fill
                    className="object-cover transition-all duration-300 ease-in-out group-hover:scale-[1.04]"
                    sizes="(max-width: 768px) 58vw, 22vw"
                  />
                  <div className="absolute inset-0 bg-foreground/0 transition-all duration-300 ease-in-out group-hover:bg-foreground/12" />
                </div>
                <p className="mt-3 text-sm text-foreground/70 transition-all duration-300 ease-in-out group-hover:text-accent">
                  {item.title}
                </p>
              </Link>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
