import { NextResponse } from "next/server";
import { createConnection } from "../../lib/db";

export async function POST(req: Request) {
  try {
    const { student_id } = await req.json();
    const db = await createConnection();

    const [rows]: any = await db.query(
      `
      SELECT 
          t.DayOrder,
          t.StartTime,
          t.EndTime,
          c.CourseName,
          r.RoomNumber,
          r.Building
      FROM Timetable t
      JOIN Course c ON t.CourseID = c.CourseID
      LEFT JOIN Room r ON c.RoomID = r.RoomID
      WHERE t.student_id = ?
      ORDER BY t.DayOrder, t.StartTime;
      `,
      [student_id]
    );

    await db.end();
    return NextResponse.json({ timetable: rows }, { status: 200 });
  } catch (error) {
    console.error("Error fetching timetable:", error);
    return NextResponse.json(
      { message: "Internal Server Error" },
      { status: 500 }
    );
  }
}
