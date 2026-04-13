import pool from "@/lib/db";
import { NextResponse } from "next/server";
export async function GET() {
  try { const [rows]=await pool.query("SELECT * FROM settings WHERE id=1"); return NextResponse.json({ success:true, data:rows[0]||{} }); }
  catch(e) { return NextResponse.json({ success:false, message:e.message }, { status:500 }); }
}
export async function PUT(request) {
  try {
    const { site_name,logo,meta_title,meta_description,keywords }=await request.json();
    await pool.query("INSERT INTO settings (id,site_name,logo,meta_title,meta_description,keywords) VALUES (1,?,?,?,?,?) ON DUPLICATE KEY UPDATE site_name=?,logo=?,meta_title=?,meta_description=?,keywords=?",[site_name,logo,meta_title,meta_description,keywords,site_name,logo,meta_title,meta_description,keywords]);
    return NextResponse.json({ success:true });
  } catch(e) { return NextResponse.json({ success:false, message:e.message }, { status:500 }); }
}
