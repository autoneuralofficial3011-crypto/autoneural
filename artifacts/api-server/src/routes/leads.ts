import { Router, type IRouter } from "express";
import { escapeHtml, sendMail } from "../lib/mailer";
import { leadInputSchema, type LeadInput } from "../lib/schemas";
import { logger } from "../lib/logger";
import { parseBody } from "../lib/validation";

const router: IRouter = Router();

function reference(): string {
  return `AN-${Date.now().toString(36).toUpperCase()}`;
}

function textBody(lead: LeadInput, ref: string, receivedAt: string): string {
  return [
    "New project enquiry from the Autoneural website",
    "",
    `Reference: ${ref}`,
    `Received:  ${receivedAt}`,
    `Page:      ${lead.source}`,
    "",
    `Name:      ${lead.name}`,
    `Company:   ${lead.company || "Not provided"}`,
    `Email:     ${lead.email}`,
    `Phone:     ${lead.phone}`,
    `Needs:     ${lead.service}`,
    "",
    "Message:",
    lead.message,
  ].join("\n");
}

function htmlBody(lead: LeadInput, ref: string, receivedAt: string): string {
  const row = (label: string, value: string) =>
    `<tr>
      <td style="padding:6px 14px 6px 0;color:#7a6b5b;font:500 13px system-ui,sans-serif;white-space:nowrap">${label}</td>
      <td style="padding:6px 0;color:#17110c;font:600 14px system-ui,sans-serif">${escapeHtml(value)}</td>
    </tr>`;

  return `<div style="font-family:system-ui,-apple-system,sans-serif;max-width:640px">
    <p style="margin:0 0 4px;font:700 12px system-ui;letter-spacing:.14em;text-transform:uppercase;color:#d36a26">New enquiry</p>
    <h2 style="margin:0 0 18px;font-size:22px;color:#17110c">${escapeHtml(lead.name)}${
      lead.company ? ` — ${escapeHtml(lead.company)}` : ""
    }</h2>
    <table style="border-collapse:collapse;margin-bottom:20px">
      ${row("Reference", ref)}
      ${row("Received", receivedAt)}
      ${row("Page", lead.source)}
      ${row("Email", lead.email)}
      ${row("Phone", lead.phone)}
      ${row("Needs", lead.service)}
    </table>
    <div style="border-left:3px solid #d36a26;padding:4px 0 4px 14px">
      <p style="margin:0;white-space:pre-wrap;font-size:14px;line-height:1.7;color:#3b332b">${escapeHtml(
        lead.message,
      )}</p>
    </div>
    <p style="margin:22px 0 0;font-size:12px;color:#9a8d80">
      Reply directly to this email to reach ${escapeHtml(lead.name)}.
    </p>
  </div>`;
}

router.post("/leads", async (req, res, next) => {
  const lead = parseBody(leadInputSchema, req.body, res);
  if (!lead) return;

  try {
    const ref = reference();
    const receivedAt = new Date().toISOString();

    const delivered = await sendMail({
      subject: `New enquiry — ${lead.name}${lead.company ? ` (${lead.company})` : ""} · ${lead.service}`,
      text: textBody(lead, ref, receivedAt),
      html: htmlBody(lead, ref, receivedAt),
      replyTo: lead.email,
    });

    logger.info({ reference: ref, source: lead.source, delivered }, "Lead received");

    res.status(201).json({ reference: ref, receivedAt, delivered });
  } catch (err) {
    next(err);
  }
});

export default router;
