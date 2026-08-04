import { NextResponse } from "next/server";
import { z } from "zod";

const contactSchema = z.object({
  name: z.string().min(2),
  email: z.string().email(),
  phone: z.string().min(7),
  eventDate: z.string().optional(),
  serviceInterest: z.string().min(1),
  message: z.string().min(10),
});

export async function POST(request: Request) {
  const body = await request.json().catch(() => null);
  const parsed = contactSchema.safeParse(body);

  if (!parsed.success) {
    return NextResponse.json({ error: "Invalid submission" }, { status: 400 });
  }

  // TODO (Phase 3): forward to email (Resend/SendGrid) and/or a CRM/Google Sheet.
  // Keeping this minimal per the "minimal backend" requirement in the TRD.
  console.log("New enquiry:", parsed.data);

  return NextResponse.json({ ok: true });
}
