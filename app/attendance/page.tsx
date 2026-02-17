"use client";
import React, { useEffect, useState } from "react";

interface AttendanceRecord {
  subject: string;
  credit_hours: number;
  attended: number;
  total_classes: number;
  percentage: number;
}

import Sidebar from "../components/Sidebar";

const AttendancePage: React.FC = () => {
  const [attendance, setAttendance] = useState<AttendanceRecord[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchAttendance = async () => {
      try {
        const storedUser = sessionStorage.getItem("user");
        if (storedUser) {
          const user = JSON.parse(storedUser);
          const res = await fetch("/api/attendance", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ student_id: user.student_id }),
          });
          const data = await res.json();
          setAttendance(data.attendance);
        }
      } catch (error) {
        console.error("Error fetching attendance:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchAttendance();
  }, []);

  if (loading)
    return (
      <div className="flex items-center justify-center h-screen text-gray-300 bg-[#121212]">
        Loading Attendance...
      </div>
    );

  return (
    <div className="flex min-h-screen bg-[#121212] text-white">
      <Sidebar />
      {/* Main Content */}
      <main className="flex-1 p-10">
        <h1 className="text-3xl font-bold mb-6 text-purple-500">Attendance Overview 📘</h1>

        <div className="grid md:grid-cols-3 sm:grid-cols-2 gap-8">
          {attendance.map((item, index) => (
            <div
              key={index}
              className="bg-[#1E1E1E] p-6 rounded-2xl shadow-lg flex flex-col items-center justify-center hover:scale-105 transition-transform"
            >
              <div className="relative w-24 h-24 mb-4">
                <svg className="w-full h-full transform -rotate-90">
                  <circle
                    cx="50%"
                    cy="50%"
                    r="40%"
                    stroke="#333"
                    strokeWidth="10"
                    fill="transparent"
                  />
                  <circle
                    cx="50%"
                    cy="50%"
                    r="40%"
                    stroke={item.percentage >= 75 ? "#10B981" : "#F59E0B"}
                    strokeWidth="10"
                    fill="transparent"
                    strokeDasharray="251.2"
                    strokeDashoffset={`${251.2 - (item.percentage / 100) * 251.2}`}
                    strokeLinecap="round"
                  />
                </svg>
                <div className="absolute inset-0 flex items-center justify-center text-lg font-bold">
                  {item.percentage}%
                </div>
              </div>
              <p className="text-lg font-semibold text-purple-400">{item.subject}</p>
              <p className="text-lg font-semibold text-purple-100">{item.credit_hours}</p>
              <p className="text-sm text-gray-400">
                {item.attended}/{item.total_classes} Classes
              </p>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
};

export default AttendancePage;
