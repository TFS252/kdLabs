import pool from "@/lib/db";
import { NextResponse } from "next/server";

// ================= GET =================
export async function GET(request) {
  try {
    const { searchParams } = new URL(request.url);

    const active = searchParams.get("is_active");
    const page = parseInt(searchParams.get("page") || "0");
    const limit = parseInt(searchParams.get("limit") || "10");
    const search = searchParams.get("search") || "";

    const conds = ["is_deleted = 0"];
    const params = [];

    if (active == "true") {
      conds.push("is_active = 1");
    } else if (active == "false") {
      conds.push("is_active = 0");
    }

    if (search) {
      conds.push("name LIKE ?");
      params.push(`%${search}%`);
    }

    const where = "WHERE " + conds.join(" AND ");

    // 👉 PAGINATED
    if (page > 0) {
      const offset = (page - 1) * limit;

      const [[{ total }]] = await pool.query(
        `SELECT COUNT(*) as total FROM categories ${where}`,
        params,
      );

      const [rows] = await pool.query(
        `SELECT * FROM categories ${where}
         ORDER BY created_at DESC
         LIMIT ? OFFSET ?`,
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

    // 👉 ALL DATA
    const [rows] = await pool.query(
      `SELECT * FROM categories ${where} ORDER BY name ASC`,
      params,
    );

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
    const { name, slug, image, description, meta_description, is_active } =
      await request.json();

    if (!name || !slug) {
      return NextResponse.json(
        { success: false, message: "Name and slug required" },
        { status: 400 },
      );
    }

    const [r] = await pool.query(
      `INSERT INTO categories 
      (name, slug, image, description, meta_description, is_active) 
      VALUES (?, ?, ?, ?, ?, ?)`,
      [
        name,
        slug,
        image || null,
        description || null,
        meta_description || description || null, // ✅ fallback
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
