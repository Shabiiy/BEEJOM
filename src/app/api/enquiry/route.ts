import { NextResponse } from "next/server";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { name, contact, message, type } = body ?? {};

    if (!name || typeof name !== "string" || name.trim().length < 2) {
      return NextResponse.json({ ok: false, error: "Please share your name." }, { status: 400 });
    }
    if (!contact || typeof contact !== "string" || contact.trim().length < 4) {
      return NextResponse.json({ ok: false, error: "Please provide an email or phone number." }, { status: 400 });
    }
    if (!message || typeof message !== "string" || message.trim().length < 5) {
      return NextResponse.json({ ok: false, error: "Please tell us a little about your visit or enquiry." }, { status: 400 });
    }

    return NextResponse.json({
      ok: true,
      id: `ENQ-${Date.now().toString(36).toUpperCase()}`,
      type: type || "general",
      receivedAt: new Date().toISOString(),
      message: "Thank you. Your enquiry has been received by the Beejom team.",
    });
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid request payload." }, { status: 400 });
  }
}
