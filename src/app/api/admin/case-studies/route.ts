import { NextResponse } from "next/server";
import { Prisma } from "@prisma/client";
import { db } from "@/lib/db";
import { isAdminAuthorized, unauthorizedResponse } from "@/lib/admin-auth";
import { caseStudySchema } from "@/lib/validations/case-study";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET(request: Request) {
  if (!isAdminAuthorized(request)) return unauthorizedResponse();

  try {
    const caseStudies = await db.caseStudy.findMany({
      orderBy: { createdAt: "desc" },
    });
    return NextResponse.json({ caseStudies });
  } catch (error) {
    console.error("Failed to load case studies:", error);
    return NextResponse.json(
      { error: "Failed to load case studies." },
      { status: 500 }
    );
  }
}

export async function POST(request: Request) {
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

  const parsed = caseStudySchema.safeParse(payload);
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
    const created = await db.caseStudy.create({
      data: {
        ...parsed.data,
        metrics: parsed.data.metrics as unknown as Prisma.InputJsonValue,
      },
    });
    return NextResponse.json({ caseStudy: created }, { status: 201 });
  } catch (error) {
    if (
      error instanceof Prisma.PrismaClientKnownRequestError &&
      error.code === "P2002"
    ) {
      return NextResponse.json(
        { error: "A case study with this slug already exists." },
        { status: 409 }
      );
    }
    console.error("Failed to create case study:", error);
    return NextResponse.json(
      { error: "Failed to create case study." },
      { status: 500 }
    );
  }
}

export async function DELETE(request: Request) {
  if (!isAdminAuthorized(request)) return unauthorizedResponse();

  const { searchParams } = new URL(request.url);
  const id = searchParams.get("id");

  if (!id) {
    return NextResponse.json(
      { error: "Case study id is required." },
      { status: 400 }
    );
  }

  try {
    await db.caseStudy.delete({ where: { id } });
    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Failed to delete case study:", error);
    return NextResponse.json(
      { error: "Case study not found or could not be deleted." },
      { status: 404 }
    );
  }
}