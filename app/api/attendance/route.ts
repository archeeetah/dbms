import { NextResponse } from "next/server";
import { createConnection } from "../../lib/db";

export async function POST(req: Request) {
  try {
    const { student_id } = await req.json();
    const db = await createConnection();

    const [rows]: any = await db.query(
      `SELECT 
          c.CourseName AS subject,
          c.Credits AS credit_hours,
          SUM(a.Status IN ('Present','Excused')) AS attended,
          COUNT(a.AttendanceID) AS total_classes,
          ROUND(SUM(a.Status IN ('Present','Excused')) / COUNT(a.AttendanceID) * 100, 1) AS percentage
       FROM Attendance a
       JOIN Course c ON a.CourseID = c.CourseID
       WHERE a.student_id = ?
       GROUP BY a.CourseID
       ORDER BY c.CourseName;`,
      [student_id]
    );

    return NextResponse.json({ attendance: rows }, { status: 200 });
  } catch (error) {
    console.error(error);
    return NextResponse.json({ message: "Internal Server Error" }, { status: 500 });
  }
}
