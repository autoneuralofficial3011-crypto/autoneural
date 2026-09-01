import { Router, type IRouter } from "express";
import { escapeHtml, sendMail } from "../lib/mailer";
import { subscriberInputSchema } from "../lib/schemas";
import { parseBody } from "../lib/validation";

const router: IRouter = Router();

router.post("/subscribers", async (req, res, next) => {
  const payload = parseBody(subscriberInputSchema, req.body, res);
  if (!payload) return;

  try {
    const delivered = await sendMail({
      subject: `Newsletter sign-up — ${payload.email}`,
      text: `New newsletter subscriber\n\nEmail:  ${payload.email}\nSource: ${payload.source}`,
      html: `<p style="font:400 14px system-ui,sans-serif">New newsletter subscriber:
        <strong>${escapeHtml(payload.email)}</strong> (from ${escapeHtml(payload.source)})</p>`,
      replyTo: payload.email,
    });

    res.status(201).json({ email: payload.email, delivered });
  } catch (err) {
    next(err);
  }
});

export default router;
