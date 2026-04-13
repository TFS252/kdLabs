import { readFile, access } from "fs/promises";
import path from "path";
import { NextResponse } from "next/server";

export async function GET(request, context) {
  try {
    const params = await context.params;
    const parts = params.path;

    if (!parts || parts.length === 0) {
      return NextResponse.json({ message: "Invalid path" }, { status: 400 });
    }

    // ✅ sanitize
    const safeParts = parts.map((p) => path.basename(p));
    const filePath = path.join(process.cwd(), "uploads", ...safeParts);

    // ✅ check file exists
    try {
      await access(filePath);
    } catch {
      return NextResponse.json({ message: "Image not found" }, { status: 404 });
    }

    const buffer = await readFile(filePath);

    const ext = path.extname(filePath).toLowerCase();

    const mime = {
      ".jpg": "image/jpeg",
      ".jpeg": "image/jpeg",
      ".png": "image/png",
      ".webp": "image/webp",
      ".gif": "image/gif",
      ".svg": "image/svg+xml",
    };

    // ✅ reject non-image files
    if (!mime[ext]) {
      return NextResponse.json(
        { message: "Invalid image type" },
        { status: 400 },
      );
    }

    return new NextResponse(buffer, {
      headers: {
        "Content-Type": mime[ext],
        "Cache-Control": "public, max-age=31536000",
      },
    });
  } catch (err) {
    console.error("IMAGE ERROR:", err);
    return NextResponse.json({ message: "Server error" }, { status: 500 });
  }
}
