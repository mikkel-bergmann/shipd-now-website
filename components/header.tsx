import Link from "next/link";
import { ThemeSelector } from "@/components/theme-selector";
import { hero, links, nav } from "@/lib/content";

export function Header() {
  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-[var(--header-border)] bg-[var(--header-bg)] backdrop-blur">
      <div className="mx-auto flex h-16 w-full max-w-[var(--content-max-width)] items-center justify-between gap-4 px-4 sm:px-8 lg:px-12">
        <Link
          href="/"
          className="text-lg font-medium tracking-tight text-[var(--foreground)]"
        >
          shipd
        </Link>

        <nav className="hidden items-center gap-7 text-sm md:flex">
          {nav.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              {...("external" in item && item.external
                ? { target: "_blank", rel: "noreferrer" }
                : {})}
              className="text-[var(--link)] transition hover:text-[var(--link-hover)]"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <ThemeSelector />
          {/* TODO: replace placeholder download href with the real URL. */}
          <Link
            href={links.download}
            className="inline-flex h-9 items-center rounded-full bg-[var(--primary-bg)] px-4 text-sm font-medium text-[var(--primary-text)] transition hover:bg-[var(--primary-hover-bg)]"
          >
            {hero.primaryCta.replace("Download ", "")}
          </Link>
        </div>
      </div>
    </header>
  );
}
