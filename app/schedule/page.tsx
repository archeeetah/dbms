"use client";
import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { ChevronLeft, ChevronRight, Clock } from "lucide-react";
import Sidebar from "../components/Sidebar";

interface TimetableEntry {
  DayOrder: number;
  StartTime: string;
  EndTime: string;
  CourseName: string;
  RoomNumber: string;
  Building: string;
}

const SchedulePage: React.FC = () => {
  const [dayOrder, setDayOrder] = useState<number>(1);
  const [schedule, setSchedule] = useState<TimetableEntry[]>([]);
  const [loading, setLoading] = useState(true);

  // 🕒 Auto-detect current day order (Mon–Fri)
  useEffect(() => {
    const today = new Date().getDay(); // Sunday=0
    const autoDay = today >= 1 && today <= 5 ? today : 1;
    setDayOrder(autoDay);
  }, []);

  // 🧠 Fetch schedule for student_id 6
  useEffect(() => {
    const fetchSchedule = async () => {
      try {
        const res = await fetch("/api/schedule", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ student_id: 6 }),
        });
        const data = await res.json();
        setSchedule(data.timetable || []);
      } catch (err) {
        console.error("Error fetching schedule:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchSchedule();
  }, []);

  const filtered = schedule.filter((cls) => cls.DayOrder === dayOrder);

  const nextDay = () => setDayOrder((prev) => (prev < 5 ? prev + 1 : 1));
  const prevDay = () => setDayOrder((prev) => (prev > 1 ? prev - 1 : 5));

  return (
    <div className="flex min-h-screen bg-[#121212] text-white">
      <Sidebar />
      {/* Main Content */}
      <main className="flex-1 p-10">
        <div className="flex justify-between items-center mb-8">
          <button
            onClick={prevDay}
            className="p-2 bg-purple-700 rounded-full shadow hover:bg-purple-600 transition"
          >
            <ChevronLeft />
          </button>

          <h1 className="text-3xl font-bold text-purple-400">
            Day Order {dayOrder}
          </h1>

          <button
            onClick={nextDay}
            className="p-2 bg-purple-700 rounded-full shadow hover:bg-purple-600 transition"
          >
            <ChevronRight />
          </button>
        </div>

        {loading ? (
          <p className="text-center text-gray-400">Loading schedule...</p>
        ) : filtered.length === 0 ? (
          <p className="text-center text-gray-400">
            No classes scheduled for this day.
          </p>
        ) : (
          <motion.div
            key={dayOrder}
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.3 }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {filtered.map((cls, index) => (
              <motion.div
                key={index}
                whileHover={{ scale: 1.03 }}
                className="bg-[#1E1E1E] p-6 rounded-2xl shadow-lg border border-gray-800"
              >
                <h2 className="text-xl font-semibold text-purple-300 mb-2">
                  {cls.CourseName}
                </h2>

                <div className="flex items-center gap-2 text-gray-400 text-sm mb-2">
                  <Clock className="w-4 h-4" />
                  <p>
                    {cls.StartTime.slice(0, 5)} – {cls.EndTime.slice(0, 5)}
                  </p>
                </div>

                <p className="text-sm text-gray-400">
                  Room: <span className="text-gray-300">{cls.RoomNumber}</span>
                  {cls.Building ? `, ${cls.Building}` : ""}
                </p>
              </motion.div>
            ))}
          </motion.div>
        )}
      </main>
    </div>
  );
};

export default SchedulePage;
