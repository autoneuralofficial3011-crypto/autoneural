import { z } from "zod/v4";

/**
 * Request shapes for the public forms. These mirror the OpenAPI spec in
 * `lib/api-spec/openapi.yaml` — keep them in sync when the spec changes.
 */
export const leadInputSchema = z.object({
  name: z.string().trim().min(2).max(120),
  company: z.string().trim().max(160).optional(),
  email: z.string().trim().max(200).pipe(z.email()),
  phone: z
    .string()
    .trim()
    .min(6)
    .max(24)
    .regex(/^[+0-9][0-9\s()\-]{5,23}$/, "Enter a valid phone number"),
  service: z.string().trim().min(2).max(120),
  message: z.string().trim().min(10).max(4000),
  source: z.string().trim().max(80).default("website"),
});

export type LeadInput = z.infer<typeof leadInputSchema>;

export const subscriberInputSchema = z.object({
  email: z.string().trim().toLowerCase().max(200).pipe(z.email()),
  source: z.string().trim().max(80).default("footer"),
});

export type SubscriberInput = z.infer<typeof subscriberInputSchema>;
