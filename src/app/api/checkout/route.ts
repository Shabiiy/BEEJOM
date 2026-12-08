import { NextResponse } from "next/server";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const items = Array.isArray(body?.items) ? body.items : [];
    if (items.length === 0) {
      return NextResponse.json({ ok: false, error: "Your basket is empty." }, { status: 400 });
    }

    return NextResponse.json({
      ok: true,
      referenceId: `ORD-${Date.now().toString(36).toUpperCase()}`,
      message: "Order enquiry recorded. Connect Shopify or payment adapter to complete live checkout.",
    });
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid request payload." }, { status: 400 });
  }
}
