import { Resend } from "resend";

function getResendClient(): Resend | null {
  const key = process.env.RESEND_API_KEY?.trim();
  if (!key) return null;
  return new Resend(key);
}

function getFromEmail(): string {
  return (
    process.env.RESEND_FROM_EMAIL?.trim() ||
    "Portfolio <onboarding@resend.dev>"
  );
}

function getToEmail(): string {
  return process.env.ALERT_TO_EMAIL?.trim() || "abxmoiz.work@gmail.com";
}

function escapeHtml(text: string): string {
  return text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

export async function sendContactNotification(payload: {
  name: string;
  email: string;
  message: string;
}): Promise<{ ok: boolean; error?: string }> {
  const resend = getResendClient();
  if (!resend) {
    return { ok: false, error: "RESEND_API_KEY is not configured." };
  }

  try {
    const { error } = await resend.emails.send({
      from: getFromEmail(),
      to: [getToEmail()],
      replyTo: payload.email,
      subject: `Portfolio Inquiry from ${payload.name}`,
      html: `
        <div style="font-family:sans-serif;max-width:560px;line-height:1.5;">
          <h2 style="margin-bottom:8px;">New Portfolio Contact Inquiry</h2>
          <p><strong>Name:</strong> ${escapeHtml(payload.name)}</p>
          <p><strong>Email:</strong> ${escapeHtml(payload.email)}</p>
          <hr style="border:none;border-top:1px solid #e2e8f0;margin:16px 0;" />
          <p style="white-space:pre-line;">${escapeHtml(payload.message)}</p>
        </div>
      `,
      text: `Name: ${payload.name}\nEmail: ${payload.email}\n\n${payload.message}`,
    });

    if (error) {
      return { ok: false, error: error.message };
    }

    return { ok: true };
  } catch (err) {
    const msg = err instanceof Error ? err.message : "Unknown email error";
    return { ok: false, error: msg };
  }
}
