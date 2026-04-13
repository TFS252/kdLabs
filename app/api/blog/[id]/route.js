
import pool from "@/lib/db";
import { NextResponse } from "next/server";

export async function GET(request, { params }) {
  try {
    const { id } = params;
    const isSlug = isNaN(id);
    const [rows] = await pool.query(
      `SELECT * FROM blogs WHERE ${isSlug ? "slug" : "id"} = ? AND is_published = 1 AND is_deleted = 0`,
      [id]
    );
    if (!rows.length) return NextResponse.json({ success: false, message: "Not found" }, { status: 404 });
    return NextResponse.json({ success: true, data: rows[0] });
  } catch (e) {
    return NextResponse.json({ success: false, message: e.message }, { status: 500 });
  }
}

export async function PUT(request, { params }) {
  try {
    const body = await request.json();
    if (body.toggle_active === true) {
      await pool.query("UPDATE blogs SET is_active = NOT is_active WHERE id=? AND is_deleted=0", [params.id]);
      return NextResponse.json({ success: true, message: "Status toggled" });
    }
    const { title, slug, content, image, meta_title, meta_description, is_published } = body;
    await pool.query(
      "UPDATE blogs SET title=?,slug=?,content=?,image=?,meta_title=?,meta_description=?,is_published=? WHERE id=? AND is_deleted=0",
      [title, slug, content||null, image||null, meta_title||null, meta_description||null, is_published ?? 1, params.id]
    );
    return NextResponse.json({ success: true });
  } catch (e) {
    return NextResponse.json({ success: false, message: e.message }, { status: 500 });
  }
}

export async function DELETE(request, { params }) {
  try {
    await pool.query("UPDATE blogs SET is_deleted=1 WHERE id=?", [params.id]);
    return NextResponse.json({ success: true, message: "Blog deleted" });
  } catch (e) {
    return NextResponse.json({ success: false, message: e.message }, { status: 500 });
  }
}
