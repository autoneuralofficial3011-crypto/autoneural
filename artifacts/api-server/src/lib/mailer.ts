import nodemailer, { type Transporter } from "nodemailer";
import { logger } from "./logger";

/**
 * Enquiries are delivered by email rather than stored in a database.
 *
 * Required environment variables:
 *   SMTP_HOST   e.g. smtp.gmail.com
 *   SMTP_PORT   e.g. 465
 *   SMTP_USER   the mailbox that sends the message
 *   SMTP_PASS   an app password (never the account password)
 *   MAIL_TO     comma-separated recipients for enquiries
 *   MAIL_FROM   optional; defaults to SMTP_USER
 *
 * When SMTP is not configured the server still accepts submissions and logs
 * them at warn level, so an enquiry is never silently dropped during setup.
 */

const host = process.env["SMTP_HOST"];
const port = Number(process.env["SMTP_PORT"] ?? 465);
const user = process.env["SMTP_USER"];
const pass = process.env["SMTP_PASS"];

/** Where enquiries go when MAIL_TO is not set. */
const DEFAULT_RECIPIENTS = [
  "priyanshumaity.tech@gmail.com",
  "autoneural.official3011@gmail.com",
  "official@autoneural.in",
].join(",");

export const mailRecipients = (process.env["MAIL_TO"] ?? DEFAULT_RECIPIENTS)
  .split(",")
  .map((address) => address.trim())
  .filter(Boolean);

const from = process.env["MAIL_FROM"] ?? user;

export const isMailConfigured = Boolean(
  host && user && pass && mailRecipients.length > 0,
);

let transporter: Transporter | null = null;

function getTransporter(): Transporter | null {
  if (!isMailConfigured) return null;

  transporter ??= nodemailer.createTransport({
    host,
    port,
    secure: port === 465,
    auth: { user: user as string, pass: pass as string },
  });

  return transporter;
}

export type MailPayload = {
  subject: string;
  text: string;
  html: string;
  replyTo?: string;
};

/**
 * Sends an email. Returns `false` when mail is not configured or delivery
 * failed — the caller decides what to tell the visitor.
 */
export async function sendMail(payload: MailPayload): Promise<boolean> {
  const transport = getTransporter();

  if (!transport) {
    logger.warn(
      { subject: payload.subject },
      "SMTP is not configured — submission logged instead of emailed",
    );
    logger.info({ body: payload.text }, "Submission contents");
    return false;
  }

  try {
    await transport.sendMail({
      from,
      to: mailRecipients.join(","),
      subject: payload.subject,
      text: payload.text,
      html: payload.html,
      ...(payload.replyTo ? { replyTo: payload.replyTo } : {}),
    });
    return true;
  } catch (err) {
    logger.error({ err, subject: payload.subject }, "Failed to send email");
    logger.info({ body: payload.text }, "Submission contents");
    return false;
  }
}

/** Escapes user-supplied text before it goes into the HTML body. */
export function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}
