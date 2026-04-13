import pool from "@/lib/db";
import { NextResponse } from "next/server";

// ================= GET =================
export async function GET(request) {
  try {
    const { searchParams } = new URL(request.url);

    const page = parseInt(searchParams.get("page") || "1");
    const limit = parseInt(searchParams.get("limit") || "10");

    const conds = ["s.is_deleted = 0"];
    const params = [];

    const category_id = searchParams.get("category_id");
    const search = searchParams.get("search");
    const active = searchParams.get("is_active");

    if (category_id) {
      conds.push("s.category_id = ?");
      params.push(category_id);
    }

    if (search) {
      conds.push("s.name LIKE ?");
      params.push(`%${search}%`);
    }

    if (active === "true") conds.push("s.is_active = 1");
    else if (active === "false") conds.push("s.is_active = 0");

    const where = "WHERE " + conds.join(" AND ");

    const baseQuery = `
      SELECT s.*, c.name AS category_name
      FROM subcategories s
      LEFT JOIN categories c 
        ON s.category_id = c.id AND c.is_deleted = 0
      ${where}
    `;

    if (page > 0) {
      const offset = (page - 1) * limit;

      const [[{ total }]] = await pool.query(
        `SELECT COUNT(*) as total FROM subcategories s ${where}`,
        params,
      );

      const [rows] = await pool.query(
        `${baseQuery} ORDER BY s.created_at DESC LIMIT ? OFFSET ?`,
        [...params, limit, offset],
      );

      return NextResponse.json({
        success: true,
        data: rows,
        pagination: {
          total,
          page,
          limit,
          totalPages: Math.ceil(total / limit),
        },
      });
    }

    const [rows] = await pool.query(`${baseQuery} ORDER BY s.name ASC`, params);

    return NextResponse.json({ success: true, data: rows });
  } catch (e) {
    return NextResponse.json(
      { success: false, message: e.message },
      { status: 500 },
    );
  }
}

// ================= POST =================
export async function POST(request) {
  try {
    const {
      name,
      slug,
      category_id,
      image,
      description,
      meta_description,
      is_active,
    } = await request.json();

    if (!name || !slug || !category_id) {
      return NextResponse.json(
        { success: false, message: "Name, slug, category required" },
        { status: 400 },
      );
    }

    // ✅ category exists
    const [cat] = await pool.query(
      "SELECT id FROM categories WHERE id=? AND is_deleted=0",
      [category_id],
    );

    if (cat.length === 0) {
      return NextResponse.json(
        { success: false, message: "Invalid category" },
        { status: 400 },
      );
    }

    // ✅ slug duplicate
    const [existing] = await pool.query(
      "SELECT id FROM subcategories WHERE slug=? AND is_deleted=0",
      [slug],
    );

    if (existing.length > 0) {
      return NextResponse.json(
        { success: false, message: "Slug already exists" },
        { status: 400 },
      );
    }

    const [r] = await pool.query(
      `INSERT INTO subcategories
      (name, slug, category_id, image, description, meta_description, is_active)
      VALUES (?, ?, ?, ?, ?, ?, ?)`,
      [
        name.trim(),
        slug.trim(),
        category_id,
        image || null,
        description || null,
        meta_description || description || null,
        is_active ?? 1,
      ],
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
