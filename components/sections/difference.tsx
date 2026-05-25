import { Check, X } from "lucide-react";
import { difference } from "@/lib/content";

export function Difference() {
  return (
    <section
      id="how-it-works"
      className="mx-auto w-full max-w-[var(--content-max-width)] px-4 py-24 sm:px-8 lg:px-12"
    >
      <div className="mx-auto mb-12 max-w-3xl text-center">
        <h2 className="heading-gradient text-3xl font-medium sm:text-4xl">
          {difference.heading}
        </h2>
        <p className="mt-4 text-base text-[var(--muted-foreground)] sm:text-lg">
          {difference.lead}
        </p>
      </div>

      <div className="grid gap-5 md:grid-cols-2">
        {difference.columns.map((column, i) => {
          const positive = i === 1;
          const Icon = positive ? Check : X;
          return (
            <div
              key={column.label}
              className="rounded-2xl border border-[var(--card-border)] bg-[var(--card-bg)] p-7 backdrop-blur sm:p-9"
            >
              <div className="text-sm font-medium uppercase tracking-[0.18em] text-[var(--muted-foreground)]">
                {column.label}
              </div>
              <ul className="mt-5 flex flex-col gap-4">
                {column.points.map((point, j) => (
                  <li
                    key={j}
                    className="flex gap-3 text-sm text-[var(--foreground)] sm:text-base"
                  >
                    <Icon
                      className="mt-0.5 h-4 w-4 flex-shrink-0"
                      style={{ color: positive ? "var(--accent)" : "var(--muted-foreground)" }}
                      aria-hidden
                    />
                    {point}
                  </li>
                ))}
              </ul>
            </div>
          );
        })}
      </div>
    </section>
  );
}
