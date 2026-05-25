import Link from "next/link";
import { ArrowRight, Github } from "lucide-react";
import { downloadCta, hero, links } from "@/lib/content";

export function DownloadCta() {
  return (
    <section
      id="download"
      className="mx-auto w-full max-w-[var(--content-max-width)] px-4 py-24 sm:px-8 lg:px-12"
    >
      <div className="rounded-3xl border border-[var(--card-border)] bg-[var(--card-bg)] px-6 py-16 text-center backdrop-blur sm:px-12">
        <h2 className="heading-gradient mx-auto max-w-2xl text-3xl font-medium sm:text-4xl">
          {downloadCta.heading}
        </h2>
        <p className="mx-auto mt-5 max-w-2xl text-base text-[var(--muted-foreground)] sm:text-lg">
          {downloadCta.body}
        </p>

        <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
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
      </div>
    </section>
  );
}
