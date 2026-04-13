import { writeFile, mkdir } from "fs/promises";
import path from "path";
import { NextResponse } from "next/server";
export async function POST(request) {
  try {
    const formData = await request.formData();
    const file = formData.get("file");
    const type = formData.get("type") || "general"; // 👈 blog / review / etc
    if (!file)
      return NextResponse.json(
        { success: false, message: "No file" },
        { status: 400 },
      );
    const timestamp = Date.now();
    const safeName = file.name.replace(/[^a-zA-Z0-9._-]/g, "-");
    const fileName = `${timestamp}-${safeName}`;
    const uploadDir = path.join(process.cwd(), "uploads", type);
    await mkdir(uploadDir, { recursive: true });
    await writeFile(
      path.join(uploadDir, fileName),
      Buffer.from(await file.arrayBuffer()),
    );
    return NextResponse.json({
      success: true,
      url: `/api/image/${type}/${fileName}`,
    });
  } catch (e) {
    return NextResponse.json(
      { success: false, message: e.message },
      { status: 500 },
    );
  }
}
