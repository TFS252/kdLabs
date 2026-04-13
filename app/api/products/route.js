
import pool from "@/lib/db";
import { NextResponse } from "next/server";

export async function GET(request) {
  try {
    const { searchParams } = new URL(request.url);
    const page           = parseInt(searchParams.get("page")  || "1");
    const limit          = parseInt(searchParams.get("limit") || "12");
    const search         = searchParams.get("search") || "";
    const category_id    = searchParams.get("category_id");
    const subcategory_id = searchParams.get("subcategory_id");
    const showAll        = searchParams.get("all") === "1"; // admin
    const offset         = (page - 1) * limit;

    const conds  = ["p.is_deleted = 0"];
    const params = [];

    if (!showAll)        { conds.push("p.is_active = 1"); }
    if (search)          { conds.push("(p.name LIKE ? OR p.description LIKE ?)"); params.push(`%${search}%`, `%${search}%`); }
    if (category_id)     { conds.push("p.category_id = ?");    params.push(category_id); }
    if (subcategory_id)  { conds.push("p.subcategory_id = ?"); params.push(subcategory_id); }

    const where = "WHERE " + conds.join(" AND ");

    const [[{ total }]] = await pool.query(`SELECT COUNT(*) as total FROM products p ${where}`, params);
    const [rows] = await pool.query(
      `SELECT p.*, c.name as category_name, s.name as subcategory_name
       FROM products p
       LEFT JOIN categories    c ON p.category_id    = c.id AND c.is_deleted = 0
       LEFT JOIN subcategories s ON p.subcategory_id = s.id AND s.is_deleted = 0
       ${where}
       ORDER BY p.created_at DESC LIMIT ? OFFSET ?`,
      [...params, limit, offset]
    );

    return NextResponse.json({ success: true, data: rows, pagination: { total, page, limit, totalPages: Math.ceil(total / limit) } });
  } catch (e) {
    return NextResponse.json({ success: false, message: e.message }, { status: 500 });
  }
}

export async function POST(request) {
  try {
    const { name, slug, category_id, subcategory_id, description, image1, image2, additional_info, meta_title, meta_description, keywords, is_active } = await request.json();
    if (!name || !slug) return NextResponse.json({ success: false, message: "Name and slug required" }, { status: 400 });
    const [r] = await pool.query(
      `INSERT INTO products (name,slug,category_id,subcategory_id,description,image1,image2,additional_info,meta_title,meta_description,keywords,is_active)
       VALUES (?,?,?,?,?,?,?,?,?,?,?,?)`,
      [name, slug, category_id||null, subcategory_id||null, description||null, image1||null, image2||null, additional_info ? JSON.stringify(additional_info) : null, meta_title||null, meta_description||null, keywords||null, is_active ?? 1]
    );
    return NextResponse.json({ success: true, data: { id: r.insertId } }, { status: 201 });
  } catch (e) {
    return NextResponse.json({ success: false, message: e.message }, { status: 500 });
  }
}
