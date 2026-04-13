import pool from "@/lib/db";
import { signToken, COOKIE_NAME } from "@/lib/auth";
import { NextResponse } from "next/server";
import bcrypt from "bcryptjs";
export async function POST(request) {
  try {
    const { username, password } = await request.json();
    if (!username || !password)
      return NextResponse.json(
        { success: false, message: "Username and password required" },
        { status: 400 },
      );
    const [rows] = await pool.query("SELECT * FROM admins WHERE username = ?", [
      username,
    ]);
    if (!rows.length)
      return NextResponse.json(
        { success: false, message: "Invalid credentials" },
        { status: 401 },
      );

    console.log("DB PASSWORD:", rows[0]);
    console.log("DB PASSWORD:", rows[0].password_hash);
    const valid = await bcrypt.compare(password, rows[0].password_hash);
    console.log("Match result:", valid);
    if (!valid)
      return NextResponse.json(
        { success: false, message: "Invalid credentials" },
        { status: 401 },
      );
    const token = signToken({ id: rows[0].id, username: rows[0].username });
    console.log("Generated Token:", token);
    const response = NextResponse.json({ success: true, message: "Logged in" });
    response.cookies.set(COOKIE_NAME, token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      maxAge: 60 * 60 * 24 * 7,
      path: "/",
    });
    return response;
  } catch (error) {
    return NextResponse.json(
      { success: false, message: error.message },
      { status: 500 },
    );
  }
}
