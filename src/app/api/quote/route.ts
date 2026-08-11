import { NextResponse } from "next/server";
import { z } from "zod";

const QuoteSchema = z.object({
  name: z.string().min(2, "Please enter your name"),
  email: z.string().email("Enter a valid email address"),
  org: z.string().min(2, "Organization name is required"),
  service: z.string().optional(),
  budget: z.string().optional(),
  subject: z.string().optional(),
  message: z.string().min(10, "Message is too short").max(5000),
});

export async function POST(req: Request) {
  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ success: false, error: "Invalid JSON body." }, { status: 400 });
  }

  const parsed = QuoteSchema.safeParse(body);
  if (!parsed.success) {
    const issues = parsed.error.issues.map((i) => ({
      path: i.path.join("."),
      message: i.message,
    }));
    return NextResponse.json(
      { success: false, error: "Please fix the highlighted fields.", issues },
      { status: 400 }
    );
  }

  return NextResponse.json({
    success: true,
    message: "Request received. We'll be in touch within one business day.",
  });
}
