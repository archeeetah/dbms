import { createConnection } from '@/app/lib/db';
import { NextResponse } from 'next/server';

export async function POST(request) {
  try {
    const body = await request.json();
    const { first_name, last_name, register_no, dob, gender, email, mobile_number, batch_year, current_semester, DegreeID, password } = body;

    if (!email.endsWith('@srmist.edu.in')) {
      return NextResponse.json({ message: 'Email must be an SRMIST email' }, { status: 400 });
    }

    if (!/^RA\d{13}$/.test(register_no)) {
      return NextResponse.json({ message: 'Invalid Registration Number Format' }, { status: 400 });
    }

    if (!password || password.length < 6) {
      return NextResponse.json({ message: 'Password must be at least 6 characters long' }, { status: 400 });
    }

    if (!/^\d{10}$/.test(mobile_number)) {
      return NextResponse.json({ message: 'Mobile number must be 10 digits' }, { status: 400 });
    }

    const db = await createConnection();
    const [existing] = await db.query('SELECT * FROM Student WHERE email = ? OR register_no = ?', [email, register_no]);

    if (existing.length > 0) {
      return NextResponse.json({ message: 'Student already exists' }, { status: 409 });
    }

    const sql = `INSERT INTO Student (first_name, last_name, register_no, dob, gender, email, mobile_number, batch_year, current_semester, DegreeID, password)
                 VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`;

    await db.query(sql, [first_name, last_name, register_no, dob, gender, email, mobile_number, batch_year, current_semester, DegreeID, password]);

    return NextResponse.json({ message: 'Signup successful' }, { status: 201 });
  } catch (error) {
    console.error(error);
    return NextResponse.json({ message: 'Internal Server Error' }, { status: 500 });
  }
}
