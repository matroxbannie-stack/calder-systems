import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import { inquirySchema } from "@/lib/validations/inquiry";
import { makeReferenceId, sendInquiryEmails } from "@/lib/mailer";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function POST(request: Request) {
  let payload: unknown;

  try {
    payload = await request.json();
  } catch {
    return NextResponse.json(
      { error: "Invalid request body." },
      { status: 400 }
    );
  }

  const parsed = inquirySchema.safeParse(payload);

  if (!parsed.success) {
    const fieldErrors: Record<string, string> = {};
    for (const issue of parsed.error.issues) {
      const key = String(issue.path[0] ?? "form");
      if (!fieldErrors[key]) fieldErrors[key] = issue.message;
    }
    return NextResponse.json(
      { error: "Please correct the highlighted fields.", fieldErrors },
      { status: 400 }
    );
  }

  try {
    const inquiry = await db.projectInquiry.create({ data: parsed.data });
    const referenceId = makeReferenceId(inquiry.id);

    const mailResult = await sendInquiryEmails({
      referenceId,
      ...parsed.data,
    });

    return NextResponse.json(
      { success: true, referenceId, emailSent: mailResult.sent },
      { status: 201 }
    );
  } catch (error) {
    console.error("Failed to store inquiry:", error);
    return NextResponse.json(
      { error: "We could not record your inquiry. Please try again shortly." },
      { status: 500 }
    );
  }
}