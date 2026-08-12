import { NextResponse } from "next/server";
import { contactFormSchema } from "@/lib/validation";

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid request body." }, { status: 400 });
  }

  const parsed = contactFormSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { ok: false, error: "Please check the form and try again.", issues: parsed.error.issues },
      { status: 422 }
    );
  }

  // TODO(owner): Wire this up to a real delivery service before launch —
  // e.g. Resend/SendGrid for email, or the Meta Graph API to post straight
  // into the gym's Messenger inbox. Requires an API key in .env.local
  // (see .env.example). Until then, submissions are only logged server-side.
  console.log("[contact] New inquiry:", parsed.data);

  return NextResponse.json({ ok: true });
}
