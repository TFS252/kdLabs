import pool from "@/lib/db";
import { NextResponse } from "next/server";

export async function GET(request, { params }) {
  try {
    const { id } = params;
    const isSlug = isNaN(id);
    const col = isSlug ? "p.slug" : "p.id";
    const [rows] = await pool.query(
      `SELECT p.*, c.name as category_name, s.name as subcategory_name
       FROM products p
       LEFT JOIN categories    c ON p.category_id    = c.id AND c.is_deleted = 0
       LEFT JOIN subcategories s ON p.subcategory_id = s.id AND s.is_deleted = 0
       WHERE ${col} = ? AND p.is_active = 1 AND p.is_deleted = 0`,
      [id],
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

export async function PUT(request, { params }) {
  try {
    const body = await request.json();
    if (body.toggle_active === true) {
      await pool.query(
        "UPDATE products SET is_active = NOT is_active WHERE id=? AND is_deleted=0",
        [params.id],
      );
      return NextResponse.json({ success: true, message: "Status toggled" });
    }
    const {
      name,
      slug,
      category_id,
      subcategory_id,
      description,
      image1,
      image2,
      additional_info,
      meta_title,
      meta_description,
      keywords,
      is_active,
    } = body;
    await pool.query(
      `UPDATE products SET name=?,slug=?,category_id=?,subcategory_id=?,description=?,image1=?,image2=?,additional_info=?,meta_title=?,meta_description=?,keywords=?,is_active=?
       WHERE id=? AND is_deleted=0`,
      [
        name,
        slug,
        category_id || null,
        subcategory_id || null,
        description || null,
        image1 || null,
        image2 || null,
        additional_info ? JSON.stringify(additional_info) : null,
        meta_title || null,
        meta_description || null,
        keywords || null,
        is_active ?? 1,
        params.id,
      ],
    );
    return NextResponse.json({ success: true });
  } catch (e) {
    return NextResponse.json(
      { success: false, message: e.message },
      { status: 500 },
    );
  }
}

export async function DELETE(request, { params }) {
  try {
    await pool.query("UPDATE products SET is_deleted=1 WHERE id=?", [
      params.id,
    ]);
    return NextResponse.json({ success: true, message: "Product deleted" });
  } catch (e) {
    return NextResponse.json(
      { success: false, message: e.message },
      { status: 500 },
    );
  }
}
