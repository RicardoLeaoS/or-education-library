import { Beaker, BookOpen, Github, NotebookPen } from "lucide-react";
import { copy } from "@copy";

const iconMap = {
  BookOpen,
  NotebookPen,
  Beaker,
  Github
};

export function ResourceHighlights() {
  const resources = copy.resources;

  return (
    <section className="container-responsive py-20">
      <div className="mx-auto max-w-2xl text-center">
        <h2 className="text-3xl font-bold text-neutral-900 sm:text-4xl">{resources.headline}</h2>
        <p className="mt-4 text-neutral-600">{resources.description}</p>
      </div>
      <div className="mt-12 grid gap-8 md:grid-cols-2">
        {resources.items.map((item) => {
          const Icon = iconMap[item.icon as keyof typeof iconMap] ?? BookOpen;
          return (
            <article
              key={item.title}
              className="flex flex-col gap-4 rounded-3xl border border-neutral-200 bg-white p-6 shadow-sm"
            >
              <div className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-secondary/10 text-secondary">
                <Icon className="h-6 w-6" />
              </div>
              <div>
                <h3 className="text-xl font-semibold text-neutral-900">{item.title}</h3>
                <p className="mt-2 text-neutral-600">{item.description}</p>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
