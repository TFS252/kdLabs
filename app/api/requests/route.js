import pool from "@/lib/db";
import { NextResponse } from "next/server";

// GET — Admin: list enquiries with filters + pagination
export async function GET(request) {
  try {
    const { searchParams } = new URL(request.url);
    const page = parseInt(searchParams.get("page") || "1");
    const limit = parseInt(searchParams.get("limit") || "20");
    const status = searchParams.get("status");
    const search = searchParams.get("search") || "";
    const from = searchParams.get("from");
    const to = searchParams.get("to");
    const offset = (page - 1) * limit;

    const conds = ["r.is_deleted = 0"];
    const params = [];

    if (status) {
      conds.push("r.status = ?");
      params.push(status);
    }
    if (search) {
      conds.push("(r.name LIKE ? OR r.phone LIKE ? OR r.email LIKE ?)");
      params.push(`%${search}%`, `%${search}%`, `%${search}%`);
    }
    if (from) {
      conds.push("DATE(r.created_at) >= ?");
      params.push(from);
    }
    if (to) {
      conds.push("DATE(r.created_at) <= ?");
      params.push(to);
    }

    const where = "WHERE " + conds.join(" AND ");

    const [[{ total }]] = await pool.query(
      `SELECT COUNT(*) as total FROM requests r ${where}`,
      params,
    );

    const [rows] = await pool.query(
      `SELECT r.*, p.name as product_name, p.slug as product_slug
       FROM requests r
       LEFT JOIN products p ON r.product_id = p.id AND p.is_deleted = 0
       ${where}
       ORDER BY r.created_at DESC
       LIMIT ? OFFSET ?`,
      [...params, limit, offset],
    );

    // Also return status counts for filter badges
    const [[counts]] = await pool.query(
      `SELECT
         COUNT(*) as total,
         SUM(status='pending')   as pending,
         SUM(status='completed') as completed,
         SUM(status='rejected')  as rejected
       FROM requests WHERE is_deleted=0`,
    );

    return NextResponse.json({
      success: true,
      data: rows,
      counts,
      pagination: { total, page, limit, totalPages: Math.ceil(total / limit) },
    });
  } catch (e) {
    return NextResponse.json(
      { success: false, message: e.message },
      { status: 500 },
    );
  }
}

// POST — User submits enquiry
export async function POST(request) {
  try {
    const { name, phone, email, product_id, message } = await request.json();
    if (!name?.trim())
      return NextResponse.json(
        { success: false, message: "Name is required" },
        { status: 400 },
      );
    if (!phone?.trim())
      return NextResponse.json(
        { success: false, message: "Phone is required" },
        { status: 400 },
      );

    const [r] = await pool.query(
      `INSERT INTO requests (name, phone, email, product_id, message, status)
       VALUES (?, ?, ?, ?, ?, 'pending')`,
      [
        name.trim(),
        phone.trim(),
        email?.trim() || null,
        product_id || null,
        message?.trim() || null,
      ],
    );

    return NextResponse.json(
      {
        success: true,
        data: { id: r.insertId },
        message: "Enquiry submitted successfully!",
      },
      { status: 201 },
    );
  } catch (e) {
    return NextResponse.json(
      { success: false, message: e.message },
      { status: 500 },
    );
  }
}
