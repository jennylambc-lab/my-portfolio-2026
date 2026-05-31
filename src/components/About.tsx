import Image from "next/image";
import { images } from "@/lib/images";
import { site } from "@/lib/site";

export default function About() {
  return (
    <section
      id="about"
      className="scroll-mt-24 border-t border-border py-20 md:py-28"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-10 lg:px-12">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-16 lg:items-center">
          <div className="relative aspect-[4/5] max-w-md overflow-hidden bg-border lg:max-w-none">
            <Image
              src={images.aboutPortrait}
              alt={`Portrait of ${site.name}`}
              fill
              className="object-cover object-top grayscale transition-all duration-300 ease-in-out hover:grayscale-0"
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
          </div>

          <div>
            <p className="text-[11px] font-medium uppercase tracking-[0.28em] text-muted">
              Profile Introduction
            </p>
            <h2 className="mt-3 font-display text-4xl tracking-tight text-foreground md:text-5xl">
              About Me
            </h2>
            <div className="mt-8 space-y-5 text-base leading-relaxed text-muted md:text-[17px] md:leading-[1.75]">
              {site.bio.map((paragraph) => (
                <p key={paragraph.slice(0, 32)}>{paragraph}</p>
              ))}
            </div>

            <ul className="mt-10 flex flex-wrap gap-x-8 gap-y-3 border-t border-border pt-10">
              {site.skills.map((skill) => (
                <li
                  key={skill}
                  className="text-[13px] font-medium tracking-wide text-foreground/70"
                >
                  {skill}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
