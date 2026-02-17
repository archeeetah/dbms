// app/api/user/route.ts
import { NextResponse } from "next/server";
import { createConnection } from "../../lib/db";

export async function POST(req: Request) {
  try {
    const { email } = await req.json();
    const db = await createConnection();

    const [rows]: any = await db.query("SELECT * FROM STUDENT WHERE email = ?", [email]);
    if (rows.length === 0) {
      return NextResponse.json({ message: "User not found" }, { status: 404 });
    }

    return NextResponse.json({ user: rows[0] }, { status: 200 });
  } catch (error) {
    console.error(error);
    return NextResponse.json({ message: "Internal Server Error" }, { status: 500 });
  }
}
