import { useId } from "react";
import { copy } from "@copy";

function buildFaqJsonLd() {
  const content = copy.faq;
  if (!content) {
    return null;
  }

  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: content.entries.map((entry) => ({
      "@type": "Question",
      name: entry.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: entry.answer
      }
    }))
  } satisfies Record<string, unknown>;
}

export function FAQAccordion() {
  const faq = copy.faq;
  const scriptId = useId();

  if (!faq) {
    return null;
  }

  const jsonLd = buildFaqJsonLd();

  return (
    <section className="container-responsive pb-20" id="faq">
      <div className="mx-auto max-w-2xl text-center">
        <h2 className="text-3xl font-bold text-neutral-900 sm:text-4xl">{faq.headline}</h2>
      </div>
      <div className="mt-8 space-y-4">
        {faq.entries.map((entry) => (
          <details
            key={entry.anchor}
            id={entry.anchor}
            className="group rounded-2xl border border-neutral-200 bg-white p-4 shadow-sm"
          >
            <summary className="cursor-pointer text-lg font-medium text-neutral-900 outline-none focus-visible:ring-2 focus-visible:ring-primary">
              {entry.question}
            </summary>
            <p className="mt-3 text-neutral-600">{entry.answer}</p>
          </details>
        ))}
      </div>
      {jsonLd ? (
        <script
          id={`faq-json-${scriptId}`}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      ) : null}
    </section>
  );
}
