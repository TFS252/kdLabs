import pool from "@/lib/db";
import { NextResponse } from "next/server";

// ================= PUT (SMART UPDATE) =================
export async function PUT(request, context) {
  try {
    const { id } = await context.params;
    const body = await request.json();

    const fields = [];
    const values = [];

    // ================= NAME =================
    if (body.name !== undefined) {
      fields.push("name=?");
      values.push(body.name.trim());
    }

    // ================= SLUG =================
    if (body.slug !== undefined) {
      const [existing] = await pool.query(
        "SELECT id FROM categories WHERE slug=? AND id!=? AND is_deleted=0",
        [body.slug, id],
      );

      if (existing.length > 0) {
        return NextResponse.json(
          { success: false, message: "Slug already exists" },
          { status: 400 },
        );
      }

      fields.push("slug=?");
      values.push(body.slug.trim());
    }

    // ================= IMAGE =================
    if (body.image !== undefined) {
      fields.push("image=?");
      values.push(body.image || null);
    }

    // ================= DESCRIPTION =================
    if (body.description !== undefined) {
      fields.push("description=?");
      values.push(body.description || null);
    }

    // ================= META DESCRIPTION =================
    if (body.meta_description !== undefined) {
      fields.push("meta_description=?");
      values.push(body.meta_description || null);
    }

    // ================= STATUS =================
    if (body.is_active !== undefined) {
      fields.push("is_active=?");
      values.push(body.is_active ? 1 : 0);
    }

    // ❌ nothing to update
    if (fields.length === 0) {
      return NextResponse.json(
        { success: false, message: "No fields provided" },
        { status: 400 },
      );
    }

    values.push(id);

    const [result] = await pool.query(
      `UPDATE categories 
       SET ${fields.join(", ")} 
       WHERE id=? AND is_deleted=0`,
      values,
    );

    if (result.affectedRows === 0) {
      return NextResponse.json(
        { success: false, message: "Category not found" },
        { status: 404 },
      );
    }

    return NextResponse.json({
      success: true,
      message: "Category updated successfully",
    });
  } catch (e) {
    console.error("PUT ERROR:", e);
    return NextResponse.json(
      { success: false, message: e.message },
      { status: 500 },
    );
  }
}

// ================= PATCH (STATUS TOGGLE / QUICK UPDATE) =================
export async function PATCH(request, context) {
  try {
    const { id } = await context.params;
    const body = await request.json();

    // 🔥 Toggle status
    if (body.toggle_active === true) {
      const [result] = await pool.query(
        `UPDATE categories 
         SET is_active = NOT is_active 
         WHERE id=? AND is_deleted=0`,
        [id],
      );

      if (result.affectedRows === 0) {
        return NextResponse.json(
          { success: false, message: "Category not found" },
          { status: 404 },
        );
      }

      return NextResponse.json({
        success: true,
        message: "Status toggled successfully",
      });
    }

    // 🔥 Direct status set
    if (body.is_active !== undefined) {
      await pool.query(
        `UPDATE categories 
         SET is_active=? 
         WHERE id=? AND is_deleted=0`,
        [body.is_active ? 1 : 0, id],
      );

      return NextResponse.json({
        success: true,
        message: "Status updated",
      });
    }

    return NextResponse.json(
      { success: false, message: "Invalid PATCH request" },
      { status: 400 },
    );
  } catch (e) {
    console.error("PATCH ERROR:", e);
    return NextResponse.json(
      { success: false, message: e.message },
      { status: 500 },
    );
  }
}

// ================= DELETE (SOFT DELETE) =================
export async function DELETE(request, context) {
  try {
    const { id } = await context.params;

    const [result] = await pool.query(
      "UPDATE categories SET is_deleted=1 WHERE id=?",
      [id],
    );

    if (result.affectedRows === 0) {
      return NextResponse.json(
        { success: false, message: "Category not found" },
        { status: 404 },
      );
    }

    return NextResponse.json({
      success: true,
      message: "Category deleted successfully",
    });
  } catch (e) {
    console.error("DELETE ERROR:", e);
    return NextResponse.json(
      { success: false, message: e.message },
      { status: 500 },
    );
  }
}
