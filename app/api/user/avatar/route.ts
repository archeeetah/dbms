import { NextResponse } from "next/server";
import { createConnection } from "../../../lib/db";
import fs from "fs";
import path from "path";

export const runtime = "nodejs";

export async function POST(req: Request) {
  try {
    const formData = await req.formData();
    const file = formData.get("avatar") as File;
    const student_id = formData.get("student_id") as string;

    if (!file || !student_id) {
      return NextResponse.json(
        { message: "Missing file or student_id" },
        { status: 400 }
      );
    }

    // Convert the uploaded file to a buffer
    const bytes = await file.arrayBuffer();
    const buffer = Buffer.from(bytes);

    // Create an uploads folder if it doesn't exist
    const uploadDir = path.join(process.cwd(), "public/uploads");
    if (!fs.existsSync(uploadDir)) fs.mkdirSync(uploadDir, { recursive: true });

    // Create a file path (unique)
    const fileName = `${student_id}_${Date.now()}_${file.name}`;
    const filePath = path.join(uploadDir, fileName);

    // Save file locally
    fs.writeFileSync(filePath, buffer);

    // Create the public URL
    const imageUrl = `/uploads/${fileName}`;

    // Update DB with the new avatar_url
    const db = await createConnection();
    await db.query(
      "UPDATE Student SET avatar_url = ? WHERE student_id = ?",
      [imageUrl, student_id]
    );

    return NextResponse.json({ success: true, avatar_url: imageUrl });
  } catch (error) {
    console.error("Avatar upload error:", error);
    return NextResponse.json(
      { message: "Error uploading avatar" },
      { status: 500 }
    );
  }
}
