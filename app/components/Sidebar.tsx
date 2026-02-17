"use client";
import React from "react";
import { usePathname, useRouter } from "next/navigation";
import { FiLogOut } from "react-icons/fi"; // 🔹 Logout icon

const Sidebar: React.FC = () => {
  const pathname = usePathname();
  const router = useRouter();

  const handleLogout = () => {
    if (window.confirm("Are you sure you want to log out?")) {
      localStorage.clear();
      router.push("/login");
    }
  };

  return (
    <aside className="w-64 bg-[#1E1E1E] p-6 border-r border-gray-700 flex flex-col relative">
      <div>
        <h2 className="text-xl font-bold mb-8 text-purple-500">Menu</h2>
        <ul className="space-y-4">
          <li>
            <a
              href="/home"
              className={`block ${
                pathname === "/home" ? "text-purple-400" : "hover:text-purple-400"
              }`}
            >
              Dashboard
            </a>
          </li>
          <li>
            <a
              href="/attendance"
              className={`block ${
                pathname === "/attendance"
                  ? "text-purple-400"
                  : "hover:text-purple-400"
              }`}
            >
              Attendance
            </a>
          </li>
          <li>
            <a
              href="/timetable"
              className={`block ${
                pathname === "/timetable"
                  ? "text-purple-400"
                  : "hover:text-purple-400"
              }`}
            >
              Time Table
            </a>
          </li>
          <li>
            <a
              href="/schedule"
              className={`block ${
                pathname === "/schedule"
                  ? "text-purple-400"
                  : "hover:text-purple-400"
              }`}
            >
              Schedule
            </a>
          </li>
        </ul>
      </div>

      {/* 🔹 Sign Out Button - Fixed near bottom */}
      <div className="absolute bottom-6 w-[calc(100%-3rem)]">
        <button
          onClick={handleLogout}
          className="flex items-center justify-center gap-2 w-full bg-white text-purple-600 font-semibold py-2 rounded-md shadow-md hover:bg-purple-100 transition"
        >
          <FiLogOut size={18} />
          Sign Out
        </button>
      </div>
    </aside>
  );
};

export default Sidebar;
