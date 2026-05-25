import Link from "next/link";
import { ArrowRight, Github } from "lucide-react";
import { hero, links, stats } from "@/lib/content";

export function Hero() {
  return (
    <section className="relative mx-auto flex w-full max-w-[var(--content-max-width)] flex-col items-center px-4 pb-24 pt-36 text-center sm:px-8 lg:px-12 lg:pt-44">
      <span className="inline-flex items-center gap-2 rounded-full border border-[var(--chip-border)] bg-[var(--chip-bg)] px-3 py-1 text-xs uppercase tracking-[0.18em] text-[var(--chip-text)]">
        <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent)]" />
        {hero.pill}
      </span>

      <h1 className="heading-gradient mt-7 max-w-4xl text-4xl font-medium leading-[1.05] sm:text-5xl lg:text-6xl">
        {hero.headline}
      </h1>

      <p className="mt-6 max-w-2xl text-base text-[var(--muted-foreground)] sm:text-lg">
        {hero.subheadline}
      </p>

      <div className="mt-9 flex flex-col items-center gap-3 sm:flex-row">
        {/* TODO: replace placeholder download href with the real URL. */}
        <Link
          href={links.download}
          className="inline-flex h-11 items-center gap-2 rounded-full bg-[var(--primary-bg)] px-6 text-sm font-medium text-[var(--primary-text)] transition hover:bg-[var(--primary-hover-bg)]"
        >
          {hero.primaryCta}
          <ArrowRight className="h-4 w-4" aria-hidden />
        </Link>
        {/* TODO: replace placeholder GitHub href with the real URL. */}
        <Link
          href={links.github}
          target="_blank"
          rel="noreferrer"
          className="inline-flex h-11 items-center gap-2 rounded-full border border-[var(--button-border)] bg-[var(--button-bg)] px-6 text-sm font-medium text-[var(--button-text)] backdrop-blur transition hover:bg-[var(--button-hover-bg)]"
        >
          <Github className="h-4 w-4" aria-hidden />
          {hero.secondaryCta}
        </Link>
      </div>

      <ul className="mt-12 flex flex-wrap items-center justify-center gap-2">
        {stats.map((stat) => (
          <li
            key={stat.label}
            className="rounded-full border border-[var(--chip-border)] bg-[var(--chip-bg)] px-4 py-1.5 text-xs text-[var(--chip-text)]"
          >
            {stat.label}
          </li>
        ))}
      </ul>
    </section>
  );
}
