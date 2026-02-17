import { createConnection } from '../../lib/db';
import { NextResponse } from 'next/server';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    console.log("📥 Request body:", body);

    const { email, password } = body;

    if (!email || !password) {
      return NextResponse.json({ message: 'Email and password required' }, { status: 400 });
    }

    if (!email.endsWith('@srmist.edu.in')) {
      return NextResponse.json({ message: 'Email must be an SRMIST email' }, { status: 400 });
    }

    const db = await createConnection();
    console.log("Database connected");

    const [rows]: any = await db.query('SELECT * FROM Student WHERE email = ?', [email]);
    console.log("Query result:", rows);

    if (!rows || rows.length === 0) {
      return NextResponse.json({ message: 'User not found. Please sign up.' }, { status: 404 });
    }

    const user = rows[0];
    console.log("Found user:", user);

    // Compare plain text passwords
    if (user.password !== password) {
      console.log("Password mismatch");
      return NextResponse.json({ message: 'Invalid password' }, { status: 401 });
    }

    console.log("Login successful");
    return NextResponse.json({ message: 'Login successful', user }, { status: 200 });

  } catch (error) {
    console.error("Login error:", error);
    return NextResponse.json({ message: 'Internal Server Error', error: error.message }, { status: 500 });
  }
}
