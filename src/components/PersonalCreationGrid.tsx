import Image from "next/image";

type Creation = {
  id: string;
  title: string;
  image: string;
};

type PersonalCreationGridProps = {
  items: readonly Creation[];
  layout?: "scroll" | "grid";
};

export default function PersonalCreationGrid({
  items,
  layout = "grid",
}: PersonalCreationGridProps) {
  if (layout === "scroll") {
    return (
      <div className="creations-scroll flex gap-5 overflow-x-auto pb-4 md:gap-6">
        {items.map((item) => (
          <CreationCard key={item.id} item={item} className="w-[72vw] shrink-0 sm:w-[45vw] md:w-[32vw]" />
        ))}
      </div>
    );
  }

  return (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {items.map((item) => (
        <CreationCard key={item.id} item={item} className="w-full" aspect="aspect-[3/4]" />
      ))}
    </div>
  );
}

function CreationCard({
  item,
  className,
  aspect = "aspect-[3/4]",
}: {
  item: Creation;
  className: string;
  aspect?: string;
}) {
  return (
    <article className={`group ${className}`}>
      <a href="#" className="block">
        <div className={`relative ${aspect} overflow-hidden bg-border`}>
          <Image
            src={item.image}
            alt={item.title}
            fill
            className="object-cover transition-all duration-300 ease-in-out group-hover:scale-[1.05]"
            sizes="(max-width: 768px) 72vw, 33vw"
          />
          <div className="absolute inset-0 bg-foreground/0 transition-all duration-300 ease-in-out group-hover:bg-foreground/15" />
        </div>
        <p className="mt-4 text-sm font-medium text-foreground/70 transition-all duration-300 ease-in-out group-hover:text-accent">
          {item.title}
        </p>
      </a>
    </article>
  );
}
