import { z } from "zod";

export const leadSubmissionSchema = z.object({
  fullName: z
    .string()
    .min(3, "Informe nome completo")
    .max(120, "Por favor, use no máximo 120 caracteres."),
  email: z
    .string()
    .email("Digite um e-mail válido")
    .regex(/.+@.+\..+/, "Forneça um e-mail válido"),
  organization: z
    .string()
    .min(2, "Informe a instituição")
    .max(140, "Máximo de 140 caracteres"),
  interest: z.enum(["course-edition", "custom-workshop", "partnership", "other"], {
    required_error: "Selecione o interesse"
  }),
  notes: z
    .string()
    .max(500, "Limite de 500 caracteres")
    .optional()
    .or(z.literal("")),
  consent: z.literal(true, {
    errorMap: () => ({ message: "É necessário aceitar o contato" })
  }),
  source: z.string().max(200).optional()
});

export type LeadSubmissionInput = z.infer<typeof leadSubmissionSchema>;

export const analyticsEventSchema = z.object({
  eventName: z.enum([
    "cta_doc_click",
    "cta_github_click",
    "cta_premium_lead",
    "cta_install_copy"
  ]),
  timestamp: z.string().datetime().optional(),
  persona: z.enum(["student", "professor", "developer"]).optional(),
  ctaVariant: z.string().regex(/^v[0-9]+$/).optional(),
  metadata: z
    .record(z.union([z.string(), z.number()]))
    .refine((value) => Object.keys(value).length <= 10, {
      message: "Inclua no máximo 10 chaves em metadata"
    })
    .optional()
});

export type AnalyticsEventInput = z.infer<typeof analyticsEventSchema>;
