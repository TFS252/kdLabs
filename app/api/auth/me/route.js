import { getAdminFromCookie } from "@/lib/auth";
import { NextResponse } from "next/server";
export async function GET() {
  const admin = await getAdminFromCookie();
  if (!admin)
    return NextResponse.json(
      { success: false, message: "Unauthorized" },
      { status: 401 },
    );
  return NextResponse.json({ success: true, data: admin });
}
