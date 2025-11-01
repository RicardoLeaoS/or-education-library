import { Binary, LineChart, Share2 } from "lucide-react";
import Link from "next/link";
import { copy } from "@copy";

const iconMap = {
  Binary,
  LineChart,
  Share2
};

export function ProblemsShowcase() {
  const content = copy.problems;

  return (
    <section className="container-responsive py-20" id="docs">
      <div className="mx-auto max-w-3xl text-center">
        <span className="text-sm font-semibold uppercase tracking-wide text-secondary">Modelos prontos</span>
        <h2 className="mt-3 text-3xl font-bold text-neutral-900 sm:text-4xl">{content.headline}</h2>
        <p className="mt-4 text-neutral-600">{content.description}</p>
      </div>
      <div className="mt-12 grid gap-6 md:grid-cols-3">
        {content.clusters.map((cluster) => {
          const Icon = iconMap[cluster.icon as keyof typeof iconMap] ?? LineChart;
          return (
            <div key={cluster.title} className="rounded-3xl border border-neutral-200 bg-white p-6 shadow-sm">
              <div className="flex items-center gap-3">
                <div className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-primary/10 text-primary">
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="text-lg font-semibold text-neutral-900">{cluster.title}</h3>
              </div>
              <ul className="mt-4 space-y-2 text-neutral-600">
                {cluster.items.map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <span className="mt-1 h-1.5 w-1.5 rounded-full bg-primary" aria-hidden />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          );
        })}
      </div>
      <div className="mt-10 text-center">
        <Link
          href={content.cta.href}
          className="inline-flex items-center justify-center rounded-full border border-primary px-6 py-3 text-primary transition hover:bg-primary hover:text-white"
        >
          {content.cta.label}
        </Link>
      </div>
    </section>
  );
}
