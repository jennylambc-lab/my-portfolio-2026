type WorkPageHeaderProps = {
  eyebrow: string;
  title: string;
  description: string;
};

export default function WorkPageHeader({
  eyebrow,
  title,
  description,
}: WorkPageHeaderProps) {
  return (
    <div className="mx-auto max-w-7xl px-6 pt-32 pb-12 md:px-10 md:pt-36 md:pb-16 lg:px-12">
      <p className="text-[11px] font-medium uppercase tracking-[0.28em] text-muted">
        {eyebrow}
      </p>
      <h1 className="mt-3 font-display text-[clamp(2.5rem,6vw,4.5rem)] leading-tight tracking-tight text-foreground">
        {title}
      </h1>
      <p className="mt-6 max-w-xl text-base leading-relaxed text-muted md:text-lg">
        {description}
      </p>
    </div>
  );
}
