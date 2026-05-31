import Image from "next/image";

type ProjectCardProps = {
  title: string;
  category: string;
  image: string;
  span?: string;
  aspect?: string;
};

export default function ProjectCard({
  title,
  category,
  image,
  span = "",
  aspect = "aspect-[4/3]",
}: ProjectCardProps) {
  return (
    <article
      className={`group relative overflow-hidden ${span}`}
    >
      <a href="#" className="block">
        <div className={`relative ${aspect} overflow-hidden bg-border`}>
          <Image
            src={image}
            alt={title}
            fill
            className="object-cover transition-all duration-300 ease-in-out group-hover:scale-[1.04]"
            sizes="(max-width: 1024px) 100vw, 50vw"
          />
          <div className="absolute inset-0 bg-foreground/0 transition-all duration-300 ease-in-out group-hover:bg-foreground/20" />
          <div className="absolute inset-x-0 bottom-0 translate-y-full p-6 transition-all duration-300 ease-in-out group-hover:translate-y-0">
            <p className="text-sm font-medium text-white">{title}</p>
            <p className="mt-1 text-xs tracking-wide text-white/80">
              View project →
            </p>
          </div>
        </div>
        <div className="mt-4 flex items-baseline justify-between gap-4 border-b border-transparent pb-4 transition-all duration-300 ease-in-out group-hover:border-border">
          <h3 className="font-display text-xl tracking-tight text-foreground transition-all duration-300 ease-in-out group-hover:text-accent md:text-2xl">
            {title}
          </h3>
          <span className="shrink-0 text-[11px] font-medium uppercase tracking-[0.2em] text-muted">
            {category}
          </span>
        </div>
      </a>
    </article>
  );
}
