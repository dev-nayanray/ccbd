import { NextResponse } from "next/server";
import { contactSchema } from "@/lib/content/validation";
import { db } from "@/lib/db";

export const runtime = "nodejs";

export async function POST(req: Request) {
  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json(
      { ok: false, error: "Invalid request body." },
      { status: 400 }
    );
  }

  const parsed = contactSchema.safeParse(body);
  if (!parsed.success) {
    const firstError = parsed.error.issues[0];
    return NextResponse.json(
      {
        ok: false,
        error: firstError?.message ?? "Please check the form and try again.",
        fields: parsed.error.issues.map((i) => ({ path: i.path, message: i.message })),
      },
      { status: 422 }
    );
  }

  const { name, email, projectType, budget, message, company } = parsed.data;

  // Honeypot: if filled, silently accept but don't store.
  if (company && company.length > 0) {
    return NextResponse.json({ ok: true });
  }

  try {
    await db.contactSubmission.create({
      data: { name, email, projectType, budget, message },
    });
  } catch (err) {
    console.error("[contact] DB write failed:", err);
    // Don't leak DB errors to the client; still report success-soft fail.
    return NextResponse.json(
      { ok: false, error: "We couldn't save your message. Please try again or email us directly." },
      { status: 500 }
    );
  }

  // Lightweight server log for the team (would be replaced by email/Resend in prod).
  console.log(`[contact] New submission from ${name} <${email}> · ${projectType} · ${budget}`);

  return NextResponse.json({
    ok: true,
    message: "Thanks! We'll get back to you within 1 business day.",
  });
}
