import { createConnection } from "../../lib/db";
import { NextResponse } from "next/server";

export async function GET() {
  try {
    const db = await createConnection();
    const [rows] = await db.query("SELECT DepartmentID, DepartmentName FROM Department");
    return NextResponse.json(rows);
  } catch (error) {
    console.error(error);
    return NextResponse.json({ message: "Error fetching departments" }, { status: 500 });
  }
}
