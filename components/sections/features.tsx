import { Activity, GitBranch, Sparkles, Target, type LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";
import { features, type FeatureIcon } from "@/lib/content";

const icons: Record<FeatureIcon, LucideIcon> = {
  activity: Activity,
  target: Target,
  "git-branch": GitBranch,
  sparkles: Sparkles,
};

export function Features() {
  return (
    <section
      id="features"
      className="mx-auto w-full max-w-[var(--content-max-width)] px-4 py-24 sm:px-8 lg:px-12"
    >
      <div className="mb-16 max-w-3xl">
        <h2 className="heading-gradient text-3xl font-medium sm:text-4xl">
          What you get
        </h2>
        <p className="mt-4 text-base text-[var(--muted-foreground)] sm:text-lg">
          No new forms, no status meetings, no % complete estimates. Just a
          live picture computed from the work itself.
        </p>
      </div>

      <div className="flex flex-col gap-6">
        {features.map((feature, i) => {
          const Icon = icons[feature.icon];
          const reversed = i % 2 === 1;
          return (
            <article
              key={feature.number}
              className={cn(
                "flex flex-col gap-6 rounded-2xl border border-[var(--card-border)] bg-[var(--card-bg)] p-7 backdrop-blur transition hover:border-[var(--card-border-hover)] sm:p-9 md:flex-row md:items-start md:gap-10",
                reversed && "md:flex-row-reverse",
              )}
            >
              <div className="flex items-center gap-4 md:w-1/3 md:flex-col md:items-start">
                <span className="text-sm font-medium tracking-[0.2em] text-[var(--muted-foreground)]">
                  {feature.number}
                </span>
                <span className="inline-flex h-12 w-12 items-center justify-center rounded-xl border border-[var(--chip-border)] bg-[var(--chip-bg)] text-[var(--accent)]">
                  <Icon className="h-5 w-5" aria-hidden />
                </span>
                <h3 className="text-xl font-medium text-[var(--foreground)] md:mt-2">
                  {feature.title}
                </h3>
              </div>

              <ul className="flex flex-1 flex-col gap-3 md:pt-1">
                {feature.bullets.map((bullet, j) => (
                  <li
                    key={j}
                    className="flex gap-3 text-sm text-[var(--muted-foreground)] sm:text-base"
                  >
                    <span
                      aria-hidden
                      className="mt-2 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-[var(--accent)]"
                    />
                    {bullet}
                  </li>
                ))}
              </ul>
            </article>
          );
        })}
      </div>
    </section>
  );
}
