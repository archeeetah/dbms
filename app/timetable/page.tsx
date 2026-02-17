"use client";
import React, { useEffect, useState } from "react";
import Sidebar from "../components/Sidebar";

interface TimetableRecord {
  CourseName: string;
  Credits: number;
  FacultyName: string;
  FacultyEmail: string;
  Specialization: string;
  DepartmentName: string;
  RoomNumber: string;
  Building: string;
}

const TimetablePage: React.FC = () => {
  const [timetable, setTimetable] = useState<TimetableRecord[]>([]);
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    let interval: NodeJS.Timeout;
  
    const fetchTimetable = async () => {
      try {
        const storedUser = sessionStorage.getItem("user");
        if (storedUser) {
          const user = JSON.parse(storedUser);
          const res = await fetch("/api/timetable", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ student_id: user.student_id }),
          });
          const data = await res.json();
          setTimetable(data.timetable || []);
        }
      } catch (error) {
        console.error("Error fetching timetable:", error);
      } finally {
        setLoading(false);
      }
    };
  
    fetchTimetable();
    interval = setInterval(fetchTimetable, 15000);
  
    return () => clearInterval(interval);
  }, []);
  

  if (loading)
    return (
      <div className="flex items-center justify-center h-screen text-gray-300 bg-[#121212]">
        Loading Timetable...
      </div>
    );

  return (
    <div className="flex min-h-screen bg-[#121212] text-white">
      {/* Sidebar */}
      <Sidebar/>

      {/* Main Content */}
      <main className="flex-1 p-10">
        <h1 className="text-3xl font-bold mb-6 text-purple-500">Time Table 📚</h1>

        {timetable.length === 0 ? (
          <p className="text-gray-400 text-center mt-10">No courses found for your timetable.</p>
        ) : (
          <div className="grid md:grid-cols-3 sm:grid-cols-2 gap-8">
            {timetable.map((item, index) => (
              <div
                key={index}
                className="bg-[#1E1E1E] p-6 rounded-2xl shadow-lg hover:scale-105 transition-transform border border-gray-700"
              >
                <h2 className="text-xl font-semibold text-purple-400 mb-2">{item.CourseName}</h2>
                <p className="text-sm text-gray-400 mb-1">
                  <span className="font-semibold text-gray-300">Credits:</span> {item.Credits}
                </p>

                <div className="border-t border-gray-700 my-3"></div>

                <p className="text-sm text-gray-300">
                  <span className="font-semibold text-purple-300">Faculty:</span> {item.FacultyName}
                </p>
                <p className="text-sm text-gray-400">{item.FacultyEmail}</p>
                <p className="text-sm text-gray-400 italic">
                  {item.Specialization}
                </p>

                <div className="border-t border-gray-700 my-3"></div>

                <p className="text-sm text-gray-300">
                  <span className="font-semibold text-purple-300">Room:</span> {item.RoomNumber}
                </p>
                <p className="text-sm text-gray-400">
                  <span className="font-semibold text-purple-300">Building:</span> {item.Building}
                </p>

                <p className="text-sm text-gray-400 mt-2">
                  <span className="font-semibold text-purple-300">Department:</span> {item.DepartmentName}
                </p>
              </div>
            ))}
          </div>
        )}
      </main>
    </div>
  );
};

export default TimetablePage;
