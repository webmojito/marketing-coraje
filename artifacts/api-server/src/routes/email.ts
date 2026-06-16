import { Router } from "express";
import nodemailer from "nodemailer";
import { logger } from "../lib/logger";

const router = Router();

router.post("/email/contact", async (req, res) => {
  const { nome, cognome, email, cellulare, azienda, aiuto } = req.body as Record<string, string>;

  if (!nome || !cognome || !email || !cellulare) {
    res.status(400).json({ ok: false, error: "Compila tutti i campi obbligatori: Nome, Cognome, Email e Cellulare." });
    return;
  }

  const now = new Date().toLocaleString("it-IT", { timeZone: "Europe/Rome" });

  const html = `
    <!DOCTYPE html>
    <html lang="it">
    <head><meta charset="UTF-8" /></head>
    <body style="margin:0;padding:0;background:#f4f4f5;font-family:Arial,Helvetica,sans-serif">
      <table width="100%" cellpadding="0" cellspacing="0" style="background:#f4f4f5;padding:32px 0">
        <tr><td align="center">
          <table width="600" cellpadding="0" cellspacing="0" style="background:#ffffff;border-radius:16px;overflow:hidden;box-shadow:0 4px 24px rgba(0,0,0,0.08)">

            <!-- Header gradient bar -->
            <tr>
              <td style="background:linear-gradient(90deg,#FF007A,#FF5E00,#9D00FF);height:6px;font-size:0">&nbsp;</td>
            </tr>

            <!-- Logo + title -->
            <tr>
              <td style="padding:32px 40px 24px">
                <p style="margin:0 0 4px;font-size:11px;font-weight:700;letter-spacing:2px;color:#9D00FF;text-transform:uppercase">CORAJE · Digital Marketing</p>
                <h1 style="margin:0;font-size:22px;font-weight:800;color:#2d3748">Nuova richiesta dal sito</h1>
                <p style="margin:6px 0 0;font-size:13px;color:#718096">Ricevuta il ${now}</p>
              </td>
            </tr>

            <!-- Divider -->
            <tr><td style="padding:0 40px"><hr style="border:none;border-top:1px solid #e2e8f0;margin:0" /></td></tr>

            <!-- Fields -->
            <tr>
              <td style="padding:24px 40px">
                <table width="100%" cellpadding="0" cellspacing="0">

                  <tr>
                    <td style="padding:10px 0;width:140px;vertical-align:top">
                      <span style="font-size:11px;font-weight:700;letter-spacing:1px;text-transform:uppercase;color:#9D00FF">Nome</span>
                    </td>
                    <td style="padding:10px 0;vertical-align:top">
                      <span style="font-size:15px;font-weight:600;color:#2d3748">${escapeHtml(nome)} ${escapeHtml(cognome)}</span>
                    </td>
                  </tr>

                  <tr style="background:#f7f8fa">
                    <td style="padding:10px 0 10px 12px;width:140px;vertical-align:top;border-radius:8px 0 0 8px">
                      <span style="font-size:11px;font-weight:700;letter-spacing:1px;text-transform:uppercase;color:#9D00FF">Email</span>
                    </td>
                    <td style="padding:10px 12px 10px 0;vertical-align:top;border-radius:0 8px 8px 0">
                      <a href="mailto:${escapeHtml(email)}" style="font-size:15px;color:#FF007A;text-decoration:none;font-weight:600">${escapeHtml(email)}</a>
                    </td>
                  </tr>

                  <tr>
                    <td style="padding:10px 0;width:140px;vertical-align:top">
                      <span style="font-size:11px;font-weight:700;letter-spacing:1px;text-transform:uppercase;color:#9D00FF">Cellulare</span>
                    </td>
                    <td style="padding:10px 0;vertical-align:top">
                      <a href="tel:${escapeHtml(cellulare)}" style="font-size:15px;color:#FF007A;text-decoration:none;font-weight:600">${escapeHtml(cellulare)}</a>
                    </td>
                  </tr>

                  ${azienda ? `
                  <tr style="background:#f7f8fa">
                    <td style="padding:10px 0 10px 12px;width:140px;vertical-align:top;border-radius:8px 0 0 8px">
                      <span style="font-size:11px;font-weight:700;letter-spacing:1px;text-transform:uppercase;color:#9D00FF">Azienda</span>
                    </td>
                    <td style="padding:10px 12px 10px 0;vertical-align:top;border-radius:0 8px 8px 0">
                      <span style="font-size:15px;color:#2d3748;font-weight:600">${escapeHtml(azienda)}</span>
                    </td>
                  </tr>
                  ` : ''}

                  ${aiuto ? `
                  <tr>
                    <td style="padding:10px 0;width:140px;vertical-align:top">
                      <span style="font-size:11px;font-weight:700;letter-spacing:1px;text-transform:uppercase;color:#9D00FF">Come aiutarli</span>
                    </td>
                    <td style="padding:10px 0;vertical-align:top">
                      <span style="font-size:15px;color:#2d3748;white-space:pre-wrap">${escapeHtml(aiuto)}</span>
                    </td>
                  </tr>
                  ` : ''}

                </table>
              </td>
            </tr>

            <!-- CTA -->
            <tr>
              <td style="padding:8px 40px 32px">
                <a href="mailto:${escapeHtml(email)}"
                   style="display:inline-block;background:linear-gradient(90deg,#FF007A,#FF5E00);color:#ffffff;font-weight:700;font-size:14px;padding:12px 28px;border-radius:999px;text-decoration:none">
                  Rispondi a ${escapeHtml(nome)}
                </a>
              </td>
            </tr>

            <!-- Footer -->
            <tr>
              <td style="background:#f7f8fa;padding:20px 40px;border-top:1px solid #e2e8f0">
                <p style="margin:0;font-size:12px;color:#a0aec0">Questa email è stata generata automaticamente dal sito <strong>coraje-smarketing.it</strong></p>
              </td>
            </tr>

          </table>
        </td></tr>
      </table>
    </body>
    </html>
  `;

  try {
    const smtpUser = process.env["SMTP_USER"];
    const smtpPass = process.env["SMTP_PASS"];

    if (smtpUser && smtpPass) {
      const smtpPort = Number(process.env["SMTP_PORT"] ?? 587);
      const transporter = nodemailer.createTransport({
        host: process.env["SMTP_HOST"] ?? "smtp.gmail.com",
        port: smtpPort,
        secure: smtpPort === 465,
        auth: { user: smtpUser, pass: smtpPass },
      });

      await transporter.sendMail({
        from: `"CORAJE Website" <${smtpUser}>`,
        to: "jessica.roccia@coraje.it",
        replyTo: email,
        subject: `[CORAJE] Nuova richiesta da ${nome} ${cognome}`.trim(),
        html,
      });

      logger.info({ email, nome, cognome, cellulare }, "Contact email sent");
    } else {
      logger.warn("SMTP_USER/SMTP_PASS not set — email not sent");
    }

    res.json({ ok: true });
  } catch (err) {
    logger.error({ err }, "Failed to send email");
    res.status(500).json({ ok: false, error: "Errore nell'invio della mail. Riprova o contattaci via WhatsApp." });
  }
});

function escapeHtml(str: string): string {
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

export default router;
