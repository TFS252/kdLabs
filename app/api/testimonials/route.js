import pool from "@/lib/db";
import { NextResponse } from "next/server";

export async function GET(request) {
  try {
    const { searchParams } = new URL(request.url);
    const showAll = searchParams.get("all") === "1";
    const conds = ["is_deleted = 0"];
    if (!showAll) conds.push("is_active = 1");
    const [rows] = await pool.query(
      `SELECT * FROM testimonials WHERE ${conds.join(" AND ")} ORDER BY created_at DESC`,
    );
    return NextResponse.json({ success: true, data: rows });
  } catch (e) {
    return NextResponse.json(
      { success: false, message: e.message },
      { status: 500 },
    );
  }
}

export async function POST(request) {
  try {
    const { name, message, image } = await request.json();
    if (!name)
      return NextResponse.json(
        { success: false, message: "Name required" },
        { status: 400 },
      );
    const [r] = await pool.query(
      "INSERT INTO testimonials (name, message, image) VALUES (?,?,?)",
      [name, message || null, image || null],
    );
    return NextResponse.json(
      { success: true, data: { id: r.insertId } },
      { status: 201 },
    );
  } catch (e) {
    return NextResponse.json(
      { success: false, message: e.message },
      { status: 500 },
    );
  }
}
