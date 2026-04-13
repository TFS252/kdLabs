import pool from "@/lib/db";
import { NextResponse } from "next/server";

// GET single enquiry
export async function GET(request, { params }) {
  try {
    const [rows] = await pool.query(
      `SELECT r.*, p.name as product_name, p.slug as product_slug
       FROM requests r
       LEFT JOIN products p ON r.product_id = p.id AND p.is_deleted = 0
       WHERE r.id = ? AND r.is_deleted = 0`,
      [params.id],
    );
    if (!rows.length)
      return NextResponse.json(
        { success: false, message: "Not found" },
        { status: 404 },
      );
    return NextResponse.json({ success: true, data: rows[0] });
  } catch (e) {
    return NextResponse.json(
      { success: false, message: e.message },
      { status: 500 },
    );
  }
}

// PUT — Admin updates status and/or admin_notes
export async function PUT(request, { params }) {
  try {
    const { status, admin_notes } = await request.json();

    const allowed = ["pending", "completed", "rejected"];
    if (status && !allowed.includes(status)) {
      return NextResponse.json(
        { success: false, message: "Invalid status value" },
        { status: 400 },
      );
    }

    const updates = ["admin_updated_at = NOW()"];
    const values = [];

    if (status !== undefined) {
      updates.push("status = ?");
      values.push(status);
    }
    if (admin_notes !== undefined) {
      updates.push("admin_notes = ?");
      values.push(admin_notes?.trim() || null);
    }

    values.push(params.id);

    await pool.query(
      `UPDATE requests SET ${updates.join(", ")} WHERE id = ? AND is_deleted = 0`,
      values,
    );
    return NextResponse.json({ success: true, message: "Enquiry updated" });
  } catch (e) {
    return NextResponse.json(
      { success: false, message: e.message },
      { status: 500 },
    );
  }
}

// DELETE — soft delete
export async function DELETE(request, { params }) {
  try {
    await pool.query("UPDATE requests SET is_deleted=1 WHERE id=?", [
      params.id,
    ]);
    return NextResponse.json({ success: true, message: "Enquiry deleted" });
  } catch (e) {
    return NextResponse.json(
      { success: false, message: e.message },
      { status: 500 },
    );
  }
}
