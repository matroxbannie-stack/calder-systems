import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import { isAdminAuthorized, unauthorizedResponse } from "@/lib/admin-auth";
import { inquiryStatusSchema, INQUIRY_STATUSES } from "@/lib/validations/inquiry";
import { makeReferenceId } from "@/lib/mailer";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET(request: Request) {
  if (!isAdminAuthorized(request)) return unauthorizedResponse();

  const { searchParams } = new URL(request.url);
  const status = searchParams.get("status");

  const where =
    status && (INQUIRY_STATUSES as readonly string[]).includes(status)
      ? { status: status as (typeof INQUIRY_STATUSES)[number] }
      : {};

  try {
    const inquiries = await db.projectInquiry.findMany({
      where,
      orderBy: { createdAt: "desc" },
    });

    return NextResponse.json({
      inquiries: inquiries.map((item) => ({
        ...item,
        referenceId: makeReferenceId(item.id),
      })),
    });
  } catch (error) {
    console.error("Failed to load inquiries:", error);
    return NextResponse.json(
      { error: "Failed to load inquiries." },
      { status: 500 }
    );
  }
}

export async function PATCH(request: Request) {
  if (!isAdminAuthorized(request)) return unauthorizedResponse();

  let payload: unknown;
  try {
    payload = await request.json();
  } catch {
    return NextResponse.json(
      { error: "Invalid request body." },
      { status: 400 }
    );
  }

  const parsed = inquiryStatusSchema.safeParse(payload);
  if (!parsed.success) {
    return NextResponse.json(
      { error: "Invalid inquiry id or status." },
      { status: 400 }
    );
  }

  try {
    const updated = await db.projectInquiry.update({
      where: { id: parsed.data.id },
      data: { status: parsed.data.status },
    });

    return NextResponse.json({
      inquiry: { ...updated, referenceId: makeReferenceId(updated.id) },
    });
  } catch (error) {
    console.error("Failed to update inquiry:", error);
    return NextResponse.json(
      { error: "Inquiry not found or could not be updated." },
      { status: 404 }
    );
  }
}