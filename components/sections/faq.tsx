import { Plus } from "lucide-react";
import { faq } from "@/lib/content";

export function Faq() {
  return (
    <section
      id="faq"
      className="mx-auto w-full max-w-[var(--content-max-width)] px-4 py-24 sm:px-8 lg:px-12"
    >
      <div className="mx-auto max-w-3xl">
        <h2 className="heading-gradient mb-10 text-3xl font-medium sm:text-4xl">
          Frequently asked
        </h2>

        <div className="flex flex-col gap-3">
          {faq.map((item) => (
            <details
              key={item.question}
              className="group rounded-xl border border-[var(--card-border)] bg-[var(--card-bg)] px-5 backdrop-blur transition hover:border-[var(--card-border-hover)] [&_summary::-webkit-details-marker]:hidden"
            >
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-5 text-base font-medium text-[var(--foreground)]">
                {item.question}
                <Plus
                  className="h-4 w-4 flex-shrink-0 text-[var(--muted-foreground)] transition-transform duration-200 group-open:rotate-45"
                  aria-hidden
                />
              </summary>
              <p className="pb-5 text-sm text-[var(--muted-foreground)] sm:text-base">
                {item.answer}
              </p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
