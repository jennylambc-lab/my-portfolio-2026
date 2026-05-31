import Image from "next/image";
import Link from "next/link";
import { images } from "@/lib/images";
import { site } from "@/lib/site";

export default function Hero() {
  return (
    <section className="relative min-h-[92vh] overflow-hidden pt-24 md:pt-28">
      <div className="mx-auto grid max-w-7xl gap-12 px-6 md:px-10 lg:grid-cols-12 lg:items-end lg:gap-8 lg:px-12 lg:pb-16">
        <div className="lg:col-span-7 lg:pb-8">
          <p className="mb-6 text-[11px] font-medium uppercase tracking-[0.28em] text-muted">
            {site.role}
          </p>
          <h1 className="font-display text-[clamp(2.75rem,7vw,5.5rem)] leading-[1.05] tracking-tight text-foreground">
            {site.name}
          </h1>
          <p className="mt-8 max-w-lg text-base leading-relaxed text-muted md:text-lg">
            {site.tagline}
          </p>
          <Link
            href="#work-previews"
            className="group mt-10 inline-flex items-center gap-3 rounded-full bg-accent px-8 py-4 text-sm font-medium tracking-wide text-white transition-all duration-300 ease-in-out hover:scale-[1.03] hover:bg-accent-hover hover:translate-y-[-2px] active:scale-[0.98]"
          >
            View Selected Work
            <span className="inline-block transition-transform duration-300 ease-in-out group-hover:translate-x-1">
              →
            </span>
          </Link>
        </div>

        <div className="relative lg:col-span-5">
          <div className="relative aspect-[3/4] overflow-hidden bg-border md:aspect-[4/5]">
            <Image
              src={images.hero}
              alt={`Editorial work by ${site.name}`}
              fill
              className="object-cover object-center transition-transform duration-700 ease-in-out hover:scale-[1.02]"
              sizes="(max-width: 1024px) 100vw, 40vw"
              priority
            />
          </div>
          <div className="absolute -bottom-4 -left-4 hidden h-24 w-24 border border-accent/30 md:block" />
        </div>
      </div>

      <div className="mx-auto mt-16 max-w-7xl px-6 md:px-10 lg:px-12">
        <div className="h-px w-full bg-border" />
      </div>
    </section>
  );
}
