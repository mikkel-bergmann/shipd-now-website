import { problem } from "@/lib/content";

export function Problem() {
  return (
    <section className="mx-auto w-full max-w-[var(--content-max-width)] px-4 py-24 sm:px-8 lg:px-12">
      <div className="mx-auto max-w-3xl">
        <h2 className="heading-gradient text-3xl font-medium sm:text-4xl">
          {problem.heading}
        </h2>
        <div className="mt-6 space-y-5">
          {problem.body.map((para, i) => (
            <p key={i} className="text-base text-[var(--muted-foreground)] sm:text-lg">
              {para}
            </p>
          ))}
        </div>
      </div>
    </section>
  );
}
