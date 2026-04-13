
import pool from "@/lib/db";
import { NextResponse } from "next/server";

export async function GET(request) {
  try {
    const { searchParams } = new URL(request.url);
    const published = searchParams.get("published");
    const showAll   = searchParams.get("all") === "1";

    const conds  = ["is_deleted = 0"];
    if (!showAll && published === "1") conds.push("is_published = 1");
    if (!showAll && !published)        conds.push("is_active = 1");

    const where = "WHERE " + conds.join(" AND ");
    const [rows] = await pool.query(`SELECT * FROM blogs ${where} ORDER BY created_at DESC`);
    return NextResponse.json({ success: true, data: rows });
  } catch (e) {
    return NextResponse.json({ success: false, message: e.message }, { status: 500 });
  }
}

export async function POST(request) {
  try {
    const { title, slug, content, image, meta_title, meta_description, is_published } = await request.json();
    if (!title || !slug) return NextResponse.json({ success: false, message: "Title and slug required" }, { status: 400 });
    const [r] = await pool.query(
      "INSERT INTO blogs (title,slug,content,image,meta_title,meta_description,is_published) VALUES (?,?,?,?,?,?,?)",
      [title, slug, content||null, image||null, meta_title||null, meta_description||null, is_published ?? 1]
    );
    return NextResponse.json({ success: true, data: { id: r.insertId } }, { status: 201 });
  } catch (e) {
    return NextResponse.json({ success: false, message: e.message }, { status: 500 });
  }
}
