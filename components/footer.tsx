import Link from "next/link";
import { ThemeSelector } from "@/components/theme-selector";
import { links, nav, version } from "@/lib/content";

const productLinks = nav.filter((n) => !("external" in n && n.external));

export function Footer() {
  return (
    <footer className="relative z-10 border-t border-[var(--header-border)] bg-[var(--header-bg)] backdrop-blur">
      <div className="mx-auto flex w-full max-w-[var(--content-max-width)] flex-col gap-10 px-4 py-12 sm:px-8 lg:px-12">
        <div className="flex flex-col justify-between gap-10 sm:flex-row">
          <div className="max-w-xs">
            <div className="text-lg font-medium tracking-tight text-[var(--foreground)]">
              shipd
            </div>
            <p className="mt-3 text-sm text-[var(--byline-text)]">
              The spec-driven command center for engineering organizations.
            </p>
          </div>

          <div className="flex gap-16">
            <div className="flex flex-col gap-3">
              <div className="text-xs uppercase tracking-[0.18em] text-[var(--byline-text)]">
                Product
              </div>
              {productLinks.map((item) => (
                <Link
                  key={item.label}
                  href={item.href}
                  className="text-sm text-[var(--link)] transition hover:text-[var(--link-hover)]"
                >
                  {item.label}
                </Link>
              ))}
            </div>

            <div className="flex flex-col gap-3">
              <div className="text-xs uppercase tracking-[0.18em] text-[var(--byline-text)]">
                Resources
              </div>
              {/* TODO: replace placeholder hrefs with the real URLs. */}
              <Link
                href={links.github}
                target="_blank"
                rel="noreferrer"
                className="text-sm text-[var(--link)] transition hover:text-[var(--link-hover)]"
              >
                GitHub
              </Link>
              <Link
                href={links.download}
                className="text-sm text-[var(--link)] transition hover:text-[var(--link-hover)]"
              >
                Download
              </Link>
            </div>
          </div>
        </div>

        <div className="flex flex-col items-start justify-between gap-4 border-t border-[var(--header-border)] pt-6 sm:flex-row sm:items-center">
          <div className="flex items-center gap-4 text-xs text-[var(--byline-text)]">
            <span>(c) {new Date().getFullYear()} shipd</span>
            <span className="rounded-full border border-[var(--chip-border)] px-2 py-0.5">
              {version}
            </span>
          </div>
          <ThemeSelector />
        </div>
      </div>
    </footer>
  );
}
