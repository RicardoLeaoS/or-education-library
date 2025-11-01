"use client";

import { motion } from "framer-motion";
import { CheckCircle2, MailPlus, Sparkles } from "lucide-react";
import Link from "next/link";
import { copy } from "@copy";
import { trackEvent } from "@analytics";

const iconForPlan = {
  email: MailPlus,
  dedicated: Sparkles,
  community: CheckCircle2
};

export function PremiumPlans() {
  const section = copy.premium;

  if (!section) {
    return null;
  }

  return (
    <section className="container-responsive pb-20 pt-16" id="plans">
      <div className="mx-auto max-w-3xl text-center">
        <h2 className="text-3xl font-bold text-neutral-900 sm:text-4xl">{section.headline}</h2>
        <p className="mt-4 text-neutral-600">{section.subheading}</p>
      </div>
      <div className="mt-12 grid gap-8 lg:grid-cols-3">
        <motion.article
          className="flex h-full flex-col gap-4 rounded-3xl border border-neutral-200 bg-white p-6 shadow-sm"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.4 }}
        >
          <h3 className="text-lg font-semibold text-neutral-900">Plano Gratuito</h3>
          <p className="text-sm uppercase tracking-wide text-secondary">Para começar agora</p>
          <ul className="mt-4 space-y-3 text-neutral-600">
            {section.freePlan.map((item) => (
              <li key={item} className="flex items-start gap-2">
                <CheckCircle2 className="mt-1 h-4 w-4 text-secondary" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </motion.article>
        {section.plans.map((plan) => {
          const Icon = iconForPlan[plan.supportLevel] ?? Sparkles;
          return (
            <motion.article
              key={plan.slug}
              className="flex h-full flex-col gap-4 rounded-3xl border border-primary/40 bg-white p-6 shadow-md"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45 }}
            >
              <div className="flex items-center gap-3">
                <span className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-primary/10 text-primary">
                  <Icon className="h-6 w-6" />
                </span>
                <div>
                  <p className="text-sm uppercase tracking-wide text-primary">{plan.price}</p>
                  <h3 className="text-xl font-semibold text-neutral-900">{plan.title}</h3>
                </div>
              </div>
              <ul className="mt-6 space-y-3 text-neutral-600">
                {plan.description.map((benefit) => (
                  <li key={benefit} className="flex items-start gap-2">
                    <CheckCircle2 className="mt-1 h-4 w-4 text-primary" />
                    <span>{benefit}</span>
                  </li>
                ))}
              </ul>
              <Link
                href={plan.ctaHref}
                className="mt-auto inline-flex items-center justify-center rounded-full bg-primary px-6 py-3 font-medium text-white shadow-lg transition hover:-translate-y-0.5 hover:bg-primary/90"
                onClick={() => trackEvent({ eventName: "cta_premium_lead", metadata: { plan: plan.slug } })}
              >
                {plan.ctaLabel}
              </Link>
            </motion.article>
          );
        })}
      </div>
    </section>
  );
}
