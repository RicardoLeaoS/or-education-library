"use client";

import { useTransition, useState } from "react";
import { z } from "zod";
import { copy } from "@copy";
import { leadSubmissionSchema } from "@validators";
import { trackEvent } from "@analytics";

interface FieldError {
  field: keyof z.infer<typeof leadSubmissionSchema>;
  message: string;
}

const interestOptions = [
  { value: "course-edition", label: "Course Edition" },
  { value: "custom-workshop", label: "Workshop Personalizado" },
  { value: "partnership", label: "Parceria Acadêmica" },
  { value: "other", label: "Outro" }
] as const;

export function LeadForm() {
  const copyForm = copy.leadForm;
  const [errors, setErrors] = useState<FieldError[]>([]);
  const [statusMessage, setStatusMessage] = useState<string | null>(null);
  const [statusType, setStatusType] = useState<"success" | "error" | null>(null);
  const [isPending, startTransition] = useTransition();

  if (!copyForm) {
    return null;
  }

  function setFieldError(field: FieldError["field"], message: string) {
    setErrors((prev) => {
      const withoutField = prev.filter((error) => error.field !== field);
      return [...withoutField, { field, message }];
    });
  }

  async function handleSubmit(formData: FormData) {
    const raw = Object.fromEntries(formData.entries());
    const validated = leadSubmissionSchema.safeParse({
      fullName: raw.fullName,
      email: raw.email,
      organization: raw.organization,
      interest: raw.interest,
      notes: raw.notes,
      consent: raw.consent === "on",
      source: raw.source
    });

    if (!validated.success) {
      setStatusType("error");
      setStatusMessage(copyForm.errorMessage);
      setErrors(
        validated.error.issues.map((issue) => ({
          field: issue.path[0] as FieldError["field"],
          message: issue.message
        }))
      );
      return;
    }

    setErrors([]);
    setStatusMessage(null);
    setStatusType(null);

    startTransition(async () => {
      try {
        const response = await fetch("/api/leads", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ ...validated.data, source: validated.data.source ?? "landing" })
        });

        if (!response.ok) {
          throw new Error("Falha ao enviar lead");
        }

        setStatusType("success");
        setStatusMessage(copyForm.successMessage);
        trackEvent({ eventName: "cta_premium_lead" });
        (document.getElementById("lead-form") as HTMLFormElement | null)?.reset();
      } catch (error) {
        console.error(error);
        setStatusType("error");
        setStatusMessage(copyForm.errorMessage);
      }
    });
  }

  function errorFor(field: FieldError["field"]) {
    return errors.find((item) => item.field === field)?.message;
  }

  return (
    <section className="container-responsive py-20" id="lead-form">
      <div className="mx-auto max-w-2xl">
        <h2 className="text-3xl font-bold text-neutral-900 sm:text-4xl">{copyForm.headline}</h2>
        <p className="mt-3 text-neutral-600">{copyForm.description}</p>
        <form
          className="mt-8 space-y-6"
          aria-describedby={statusType ? "lead-form-status" : undefined}
          onSubmit={(event) => {
            event.preventDefault();
            void handleSubmit(new FormData(event.currentTarget));
          }}
        >
          <div className="grid gap-6 sm:grid-cols-2">
            <div>
              <label className="block text-sm font-medium text-neutral-700" htmlFor="fullName">
                Nome completo
              </label>
              <input
                id="fullName"
                name="fullName"
                type="text"
                className="mt-2 w-full rounded-xl border border-neutral-300 bg-white px-4 py-3 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary"
                aria-invalid={errorFor("fullName") ? "true" : undefined}
                aria-describedby={errorFor("fullName") ? "error-fullName" : undefined}
              />
              {errorFor("fullName") ? (
                <p id="error-fullName" className="mt-2 text-sm text-red-600">
                  {errorFor("fullName")}
                </p>
              ) : null}
            </div>
            <div>
              <label className="block text-sm font-medium text-neutral-700" htmlFor="email">
                E-mail institucional
              </label>
              <input
                id="email"
                name="email"
                type="email"
                className="mt-2 w-full rounded-xl border border-neutral-300 bg-white px-4 py-3 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary"
                aria-invalid={errorFor("email") ? "true" : undefined}
                aria-describedby={errorFor("email") ? "error-email" : undefined}
              />
              {errorFor("email") ? (
                <p id="error-email" className="mt-2 text-sm text-red-600">
                  {errorFor("email")}
                </p>
              ) : null}
            </div>
            <div>
              <label className="block text-sm font-medium text-neutral-700" htmlFor="organization">
                Organização
              </label>
              <input
                id="organization"
                name="organization"
                type="text"
                className="mt-2 w-full rounded-xl border border-neutral-300 bg-white px-4 py-3 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary"
                aria-invalid={errorFor("organization") ? "true" : undefined}
                aria-describedby={errorFor("organization") ? "error-organization" : undefined}
              />
              {errorFor("organization") ? (
                <p id="error-organization" className="mt-2 text-sm text-red-600">
                  {errorFor("organization")}
                </p>
              ) : null}
            </div>
            <div>
              <label className="block text-sm font-medium text-neutral-700" htmlFor="interest">
                Interesse
              </label>
              <select
                id="interest"
                name="interest"
                className="mt-2 w-full rounded-xl border border-neutral-300 bg-white px-4 py-3 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary"
                aria-invalid={errorFor("interest") ? "true" : undefined}
                aria-describedby={errorFor("interest") ? "error-interest" : undefined}
              >
                <option value="">Selecione</option>
                {interestOptions.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
              {errorFor("interest") ? (
                <p id="error-interest" className="mt-2 text-sm text-red-600">
                  {errorFor("interest")}
                </p>
              ) : null}
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium text-neutral-700" htmlFor="notes">
              Observações (opcional)
            </label>
            <textarea
              id="notes"
              name="notes"
              rows={4}
              className="mt-2 w-full rounded-xl border border-neutral-300 bg-white px-4 py-3 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary"
              aria-invalid={errorFor("notes") ? "true" : undefined}
              aria-describedby={errorFor("notes") ? "error-notes" : undefined}
            />
            {errorFor("notes") ? (
              <p id="error-notes" className="mt-2 text-sm text-red-600">
                {errorFor("notes")}
              </p>
            ) : null}
          </div>
          <div className="flex items-start gap-3">
            <input
              id="consent"
              name="consent"
              type="checkbox"
              className="mt-1 h-5 w-5 rounded border-neutral-300 text-primary focus:ring-primary"
              aria-invalid={errorFor("consent") ? "true" : undefined}
              aria-describedby={errorFor("consent") ? "error-consent" : undefined}
            />
            <label htmlFor="consent" className="text-sm text-neutral-600">
              {copyForm.consentLabel}
            </label>
          </div>
          {errorFor("consent") ? (
            <p id="error-consent" className="text-sm text-red-600">{errorFor("consent")}</p>
          ) : null}

          <button
            type="submit"
            className="inline-flex items-center justify-center rounded-full bg-secondary px-6 py-3 text-white transition hover:-translate-y-0.5 hover:bg-secondary/90"
            disabled={isPending}
          >
            {isPending ? "Enviando..." : "Enviar"}
          </button>

          {statusMessage ? (
            <p
              id="lead-form-status"
              role="status"
              aria-live="polite"
              className={`rounded-xl p-4 text-sm ${
                statusType === "success" ? "bg-green-50 text-emerald-700" : "bg-red-50 text-red-600"
              }`}
            >
              {statusMessage}
            </p>
          ) : null}
        </form>
      </div>
    </section>
  );
}
