
import pool from "@/lib/db";
import { NextResponse } from "next/server";

export async function PUT(request, { params }) {
  try {
    const body = await request.json();
    if (body.toggle_active === true) {
      await pool.query("UPDATE content SET is_active = NOT is_active WHERE id=? AND is_deleted=0", [params.id]);
      return NextResponse.json({ success: true, message: "Status toggled" });
    }
    const { title, slug, description } = body;
    await pool.query(
      "UPDATE content SET title=?, slug=?, description=? WHERE id=? AND is_deleted=0",
      [title, slug, description || null, params.id]
    );
    return NextResponse.json({ success: true });
  } catch (e) {
    return NextResponse.json({ success: false, message: e.message }, { status: 500 });
  }
}

export async function DELETE(request, { params }) {
  try {
    await pool.query("UPDATE content SET is_deleted=1 WHERE id=?", [params.id]);
    return NextResponse.json({ success: true, message: "Content deleted" });
  } catch (e) {
    return NextResponse.json({ success: false, message: e.message }, { status: 500 });
  }
}
