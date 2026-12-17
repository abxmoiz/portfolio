import { NextResponse } from "next/server";
import { z } from "zod";
import { sendContactNotification } from "@/lib/email";

const contactSchema = z.object({
  name: z.string().trim().min(1, "Name is required.").max(120),
  email: z.string().trim().email("Please enter a valid email address.").max(200),
  message: z.string().trim().min(1, "Message is required.").max(5000),
  company: z.string().optional(),
});

export async function POST(req: Request) {
  try {
    const rawBody: unknown = await req.json();
    const parsed = contactSchema.safeParse(rawBody);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || "Name, email, and message are required." },
        { status: 400 },
      );
    }

    const { name, email, message, company } = parsed.data;

    // Honeypot check: return success silently for automated spam
    if (company && company.trim().length > 0) {
      return NextResponse.json({ ok: true });
    }

    const emailResult = await sendContactNotification({
      name,
      email,
      message,
    });

    if (!emailResult.ok) {
      return NextResponse.json(
        {
          ok: false,
          fallback: true,
          error:
            emailResult.error ||
            "Direct email delivery is not configured yet. Please use Gmail Web or copy the email address.",
        },
        { status: 503 },
      );
    }

    return NextResponse.json({ ok: true, emailSent: true });
  } catch {
    return NextResponse.json({ error: "Failed to send message." }, { status: 500 });
  }
}
