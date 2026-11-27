import { timingSafeEqual } from "crypto";
import { NextResponse } from "next/server";

function safeEqual(a: string, b: string): boolean {
  const bufA = Buffer.from(a);
  const bufB = Buffer.from(b);
  if (bufA.length !== bufB.length) return false;
  return timingSafeEqual(bufA, bufB);
}

export function isAdminAuthorized(request: Request): boolean {
  const expected = process.env.ADMIN_ACCESS_KEY;
  if (!expected) return false;

  const provided = request.headers.get("x-admin-key");
  if (!provided) return false;

  return safeEqual(provided, expected);
}

export function unauthorizedResponse() {
  return NextResponse.json(
    { error: "Unauthorized. A valid CEO access key is required." },
    { status: 401 }
  );
}