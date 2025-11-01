import { copy } from "@copy";

export function HowItWorks() {
  const content = copy.howItWorks;

  return (
    <section className="container-responsive py-20" id="how-it-works">
      <div className="grid gap-10 lg:grid-cols-2">
        <div>
          <h2 className="text-3xl font-bold text-neutral-900 sm:text-4xl">{content.headline}</h2>
          <ol className="mt-6 space-y-4 text-neutral-600">
            {content.steps.map((step, index) => (
              <li key={step} className="flex gap-4">
                <span className="mt-1 inline-flex h-8 w-8 flex-none items-center justify-center rounded-full bg-primary text-white">
                  {index + 1}
                </span>
                <p>{step}</p>
              </li>
            ))}
          </ol>
        </div>
        <div className="rounded-3xl border border-neutral-200 bg-neutral-900/95 p-6 text-sm text-neutral-100 shadow-xl">
          <p className="text-neutral-300">Instalação</p>
          <pre className="mt-2 overflow-x-auto rounded-xl bg-neutral-800/80 p-4 text-xs text-primary-foreground">
            <code>{content.installCommand}</code>
          </pre>
          <p className="mt-6 text-neutral-300">Exemplo Pyomo</p>
          <pre className="mt-2 max-h-72 overflow-x-auto rounded-xl bg-neutral-800/80 p-4 text-xs leading-relaxed">
            <code>{`from oredu.models import transportation_problem\n\nsupply = {\n    "Factory1": 100,\n    "Factory2": 150\n}\ndemand = {\n    "Market1": 80,\n    "Market2": 120,\n    "Market3": 50\n}\ncosts = {\n    ("Factory1", "Market1"): 2,\n    ("Factory1", "Market2"): 4,\n    ("Factory1", "Market3"): 5,\n    ("Factory2", "Market1"): 3,\n    ("Factory2", "Market2"): 1,\n    ("Factory2", "Market3"): 2\n}\n\nmodel = transportation_problem.create(supply, demand, costs)\nsolution = transportation_problem.solve(model)\nprint(solution.total_cost)`}</code>
          </pre>
          <p className="mt-4 text-sm text-neutral-400">{content.exampleCaption}</p>
        </div>
      </div>
    </section>
  );
}
