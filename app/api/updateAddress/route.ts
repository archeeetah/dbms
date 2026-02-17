import { NextResponse } from "next/server";
import { createConnection } from "../../lib/db";

export async function POST(req: Request) {
  try {
    const { email, address } = await req.json();
    const db = await createConnection();
    await db.query("UPDATE STUDENT SET address = ? WHERE email = ?", [address, email]);
    return NextResponse.json({ message: "Address updated" }, { status: 200 });
  } catch (error) {
    console.error(error);
    return NextResponse.json({ message: "Error updating address" }, { status: 500 });
  }
}
