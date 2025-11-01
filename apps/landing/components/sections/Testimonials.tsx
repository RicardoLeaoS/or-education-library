import { Quote } from "lucide-react";
import { copy } from "@copy";

export function Testimonials() {
  const testimonials = copy.testimonials;

  if (!testimonials) {
    return null;
  }

  return (
    <section className="container-responsive py-20" id="testimonials">
      <div className="mx-auto max-w-2xl text-center">
        <h2 className="text-3xl font-bold text-neutral-900 sm:text-4xl">{testimonials.headline}</h2>
      </div>
      <div className="mt-10 grid gap-6 md:grid-cols-2">
        {testimonials.testimonials.map((item) => (
          <figure
            key={item.author}
            className="relative rounded-3xl border border-neutral-200 bg-white p-6 shadow-sm"
          >
            <Quote className="absolute -top-4 left-6 h-8 w-8 text-primary opacity-20" />
            <blockquote className="text-neutral-700">{item.quote}</blockquote>
            <figcaption className="mt-6 text-sm font-medium text-neutral-900">
              {item.author}
              <span className="mt-0.5 block text-neutral-500">{item.role}</span>
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}
