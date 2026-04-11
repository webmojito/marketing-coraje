import { Router } from "express";
import nodemailer from "nodemailer";
import { logger } from "../lib/logger";

const router = Router();

router.post("/email/contact", async (req, res) => {
  const { nome, cognome, azienda, email, messaggio } = req.body as Record<string, string>;

  if (!nome || !email || !messaggio) {
    res.status(400).json({ ok: false, error: "Campi obbligatori mancanti." });
    return;
  }

  try {
    const smtpUser = process.env["SMTP_USER"];
    const smtpPass = process.env["SMTP_PASS"];

    if (smtpUser && smtpPass) {
      const transporter = nodemailer.createTransport({
        host: process.env["SMTP_HOST"] ?? "smtp.gmail.com",
        port: Number(process.env["SMTP_PORT"] ?? 587),
        secure: false,
        auth: { user: smtpUser, pass: smtpPass },
      });

      const html = `
        <h2 style="color:#FF007A;font-family:sans-serif">Nuova richiesta dal sito CORAJE</h2>
        <table style="font-family:sans-serif;font-size:15px;border-collapse:collapse">
          <tr><td style="padding:6px 16px 6px 0;font-weight:bold;color:#2d3748">Nome</td><td>${nome} ${cognome ?? ""}</td></tr>
          <tr><td style="padding:6px 16px 6px 0;font-weight:bold;color:#2d3748">Azienda</td><td>${azienda ?? "—"}</td></tr>
          <tr><td style="padding:6px 16px 6px 0;font-weight:bold;color:#2d3748">Email</td><td><a href="mailto:${email}">${email}</a></td></tr>
          <tr><td style="padding:6px 16px 6px 0;font-weight:bold;color:#2d3748;vertical-align:top">Messaggio</td><td style="white-space:pre-wrap">${messaggio}</td></tr>
        </table>
      `;

      await transporter.sendMail({
        from: `"CORAJE Website" <${smtpUser}>`,
        to: "jessica.roccia@coraje.it",
        replyTo: email,
        subject: `[CORAJE] Nuova richiesta da ${nome} ${cognome ?? ""}`.trim(),
        html,
      });

      logger.info({ email, nome }, "Contact email sent");
    } else {
      logger.warn("SMTP_USER/SMTP_PASS not set — email not sent");
    }

    res.json({ ok: true });
  } catch (err) {
    logger.error({ err }, "Failed to send email");
    res.status(500).json({ ok: false, error: "Errore nell'invio della mail." });
  }
});

export default router;
