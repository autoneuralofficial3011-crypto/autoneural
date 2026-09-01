import type { Response } from "express";
import { z } from "zod/v4";

/**
 * Turns a Zod failure into the `ApiErrorBody` shape declared in the OpenAPI spec.
 */
export function sendValidationError(res: Response, error: z.ZodError): void {
  res.status(400).json({
    error: "Validation failed",
    details: error.issues.map((issue) => ({
      path: issue.path.join("."),
      message: issue.message,
    })),
  });
}

/**
 * Parses a request body and writes a 400 response when it does not match.
 * Returns `null` when the response has already been sent.
 */
export function parseBody<T extends z.ZodType>(
  schema: T,
  body: unknown,
  res: Response,
): z.infer<T> | null {
  const result = schema.safeParse(body);

  if (!result.success) {
    sendValidationError(res, result.error);
    return null;
  }

  return result.data;
}
