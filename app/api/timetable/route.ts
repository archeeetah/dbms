import { NextResponse } from "next/server";
import { createConnection } from "../../lib/db";

export async function POST(req: Request) {
  try {
    const { student_id } = await req.json();
    const db = await createConnection();

    const [rows]: any = await db.query(
      `
      SELECT 
    c.CourseName,
    c.Credits,
    f.FacultyName,
    f.Email,
    f.Specialization,
    d.DepartmentName,
    r.RoomNumber,
    r.Building
FROM StudentCourse sc
JOIN Course c ON sc.CourseID = c.CourseID
LEFT JOIN Faculty f ON f.FacultyID = c.FacultyID
LEFT JOIN Department d ON f.DepartmentID = d.DepartmentID
LEFT JOIN Room r ON c.RoomID = r.RoomID
WHERE sc.StudentID = ?
ORDER BY c.CourseName;
      `,
      [student_id]
    );

    return NextResponse.json({ timetable: rows }, { status: 200 });
  } catch (error) {
    console.error("Error fetching timetable:", error);
    return NextResponse.json({ message: "Internal Server Error" }, { status: 500 });
  }
}
