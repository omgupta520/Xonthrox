import nodemailer from "nodemailer";

let transporter = null;

function getTransporter() {
  if (transporter) return transporter;

  const user = process.env.GMAIL_USER;
  const pass = process.env.GMAIL_APP_PASSWORD;

  if (!user || !pass) {
    console.warn("⚠️  GMAIL_USER / GMAIL_APP_PASSWORD not set — email notifications disabled.");
    return null;
  }

  transporter = nodemailer.createTransport({
    service: "gmail",
    auth: { user, pass },
  });

  return transporter;
}

/**
 * Sends a notification email. Never throws — logs and swallows errors so a
 * failed email never breaks the API response to the visitor.
 */
export async function sendNotificationEmail({ subject, html, replyTo }) {
  const t = getTransporter();
  if (!t) return;

  const to = process.env.NOTIFY_EMAIL || process.env.GMAIL_USER;

  try {
    await t.sendMail({
      from: `"Xonthrox Website" <${process.env.GMAIL_USER}>`,
      to,
      replyTo,
      subject,
      html,
    });
    console.log(`📧 Notification email sent to ${to}`);
  } catch (err) {
    console.error("Email send error:", err.message);
  }
}
