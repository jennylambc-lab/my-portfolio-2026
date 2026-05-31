import { socialLinks } from "@/lib/data";
import { site } from "@/lib/site";

export default function Contact() {
  const year = new Date().getFullYear();

  return (
    <footer id="contact" className="scroll-mt-24 border-t border-border">
      <section className="py-24 md:py-32">
        <div className="mx-auto max-w-7xl px-6 text-center md:px-10 lg:px-12">
          <p className="text-[11px] font-medium uppercase tracking-[0.28em] text-muted">
            Contact Info
          </p>
          <h2 className="mt-4 font-display text-[clamp(2.5rem,6vw,4.5rem)] leading-tight tracking-tight text-foreground">
            Let&apos;s Connect
          </h2>
          <p className="mx-auto mt-5 max-w-md text-base text-muted">
            Available for opportunities, collaborations, and creative
            commissions.
          </p>

          <a
            href={`mailto:${site.email}`}
            className="mt-10 inline-block font-display text-2xl text-foreground transition-all duration-300 ease-in-out hover:text-accent md:text-3xl"
          >
            {site.email}
          </a>

          <nav
            className="mt-12 flex flex-wrap items-center justify-center gap-8"
            aria-label="Social links"
          >
            {socialLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm font-medium tracking-wide text-foreground/70 transition-all duration-300 ease-in-out hover:text-accent"
              >
                {link.label}
              </a>
            ))}
          </nav>
        </div>
      </section>

      <div className="border-t border-border py-6">
        <p className="text-center text-xs tracking-wide text-muted">
          © {year} {site.name}. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
