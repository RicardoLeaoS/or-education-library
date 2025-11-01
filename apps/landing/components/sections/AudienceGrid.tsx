import { GraduationCap, Laptop, Presentation } from "lucide-react";
import { copy } from "@copy";

const iconMap = {
  GraduationCap,
  Presentation,
  Laptop
};

export function AudienceGrid() {
  const items = copy.audiences;

  return (
    <section className="container-responsive py-16" id="audiences">
      <div className="grid gap-8 md:grid-cols-3">
        {items.map((audience) => {
          const Icon = iconMap[audience.icon as keyof typeof iconMap] ?? GraduationCap;
          return (
            <article
              key={audience.persona}
              className="rounded-3xl border border-neutral-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
            >
              <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-full bg-primary/10 text-primary">
                <Icon className="h-6 w-6" />
              </div>
              <h3 className="text-xl font-semibold text-neutral-900">{audience.title}</h3>
              <p className="mt-3 text-neutral-600">{audience.description}</p>
            </article>
          );
        })}
      </div>
    </section>
  );
}
