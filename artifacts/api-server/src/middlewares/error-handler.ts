import type { NextFunction, Request, Response } from "express";
import { logger } from "../lib/logger";

export function notFoundHandler(_req: Request, res: Response): void {
  res.status(404).json({ error: "Not found" });
}

export function errorHandler(
  err: unknown,
  _req: Request,
  res: Response,
  _next: NextFunction,
): void {
  logger.error({ err }, "Unhandled request error");

  if (res.headersSent) return;

  res.status(500).json({ error: "Internal server error" });
}
