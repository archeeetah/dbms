"use client";
import React, { useEffect, useState } from "react";
import Sidebar from "../components/Sidebar";

interface UserData {
  student_id: number;
  first_name: string;
  last_name: string;
  email: string;
  register_no: string;
  batch_year: number;
  current_semester: number;
  department?: string;
  degree?: string;
  avatar_url?: string;
}

interface NoteCard {
  id: number;
  subject: string;
  description: string;
  image: string;
  link: string;
}

const DashboardPage: React.FC = () => {
  const [user, setUser] = useState<UserData | null>(null);
  const [loading, setLoading] = useState(true);

  const noteCards: NoteCard[] = [
    {
      id: 1,
      subject: "Operating System",
      description:
        "Learn the basics of processes, memory, and hardware abstractions.",
      image: "./images/image.png",
      link: "https://thehelpers.vercel.app/semesters/3/subjects/Operating%20Systems",
    },
    {
      id: 2,
      subject: "Artificial Intelligence",
      description:
        "Understand core AI concepts like search, learning, and perception.",
      image: "./images/image.png",
      link: "https://thehelpers.vercel.app/semesters/4/subjects/Artificial%20Intelligence",
    },
    {
      id: 3,
      subject: "Software Process",
      description:
        "Dive into software design, testing, and development methodologies.",
      image: "./images/image.png",
      link: "https://thehelpers.vercel.app/semesters/4/subjects/Software%20Process",
    },
    {
      id: 4,
      subject: "Formal Language and Automata",
      description:
        "All you need in one place",
      image: "./images/image.png",
      link: "https://thehelpers.vercel.app/semesters/5/subjects/Formal%20Language%20And%20Automata",
    },
    {
      id: 5,
      subject: "Database Management Systems",
      description:
        "Learn how to write and run sql queries like a pro",
      image: "./images/image.png",
      link: "https://thehelpers.vercel.app/semesters/4/subjects/Database%20Management%20Systems",
    },
  ];

  useEffect(() => {
    const fetchUser = async () => {
      try {
        const storedUser = sessionStorage.getItem("user");
        if (storedUser) {
          const userEmail = JSON.parse(storedUser).email;
          const res = await fetch("/api/user", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ email: userEmail }),
          });
          const data = await res.json();
          setUser(data.user);
        }
      } catch (error) {
        console.error("Error fetching user:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchUser();
  }, []);

  const handleAvatarChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file || !user) return;

    const formData = new FormData();
    formData.append("avatar", file);
    formData.append("student_id", user.student_id.toString());

    await fetch("/api/user/avatar", {
      method: "POST",
      body: formData,
    });

    window.location.reload();
  };

  if (loading)
    return (
      <div className="flex items-center justify-center h-screen bg-[#121212] text-gray-300">
        Loading Dashboard...
      </div>
    );

  if (!user)
    return (
      <div className="flex items-center justify-center h-screen bg-[#121212] text-gray-300">
        No user data found.
      </div>
    );

  return (
    <div className="flex min-h-screen bg-[#121212] text-white">
      <Sidebar />

      {/* Main Content */}
      <main className="flex-1 p-10">
        {/* Profile Header */}
        <div className="flex items-center gap-8 mb-10">
          <div className="relative w-32 h-32 rounded-full overflow-hidden border-4 border-purple-600">
            <img
              src={user.avatar_url || "/default-avatar.png"}
              alt="Avatar"
              className="object-cover w-full h-full"
            />
          </div>
          <div>
            <label className="cursor-pointer text-sm bg-purple-600 px-4 py-2 rounded-md hover:bg-purple-700">
              Choose Avatar
              <input
                type="file"
                accept="image/*"
                className="hidden"
                onChange={handleAvatarChange}
              />
            </label>
          </div>
        </div>

        {/* Welcome Section */}
        <h1 className="text-3xl font-bold mb-2 text-purple-500">
          Welcome, {user.first_name} {user.last_name} 👋
        </h1>
        <p className="text-gray-400 mb-6">
          {user.degree || "B.Tech"} — {user.department || "Computer Science"}
        </p>

        {/* User Info Grid */}
        <div className="grid grid-cols-2 gap-6 mt-6 mb-12">
          <div>
            <p className="text-sm text-gray-400">Email</p>
            <p className="text-lg font-semibold">{user.email}</p>
          </div>
          <div>
            <p className="text-sm text-gray-400">Register Number</p>
            <p className="text-lg font-semibold">{user.register_no}</p>
          </div>
          <div>
            <p className="text-sm text-gray-400">Batch Year</p>
            <p className="text-lg font-semibold">{user.batch_year}</p>
          </div>
          <div>
            <p className="text-sm text-gray-400">Current Semester</p>
            <p className="text-lg font-semibold">{user.current_semester}</p>
          </div>
        </div>

        {/* Explore Notes Section */}
        <h2 className="text-2xl font-bold mb-4 text-purple-400">
          📘 Explore Notes
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
          {noteCards.map((note) => (
            <div
              key={note.id}
              onClick={() => (window.location.href = note.link)}
              className="bg-[#1E1E1E] rounded-2xl overflow-hidden shadow-lg border border-gray-800 cursor-pointer hover:shadow-purple-500/20 transition-all duration-200"
            >
              <div className="flex items-center p-5 gap-4">
                <img
                  src={note.image}
                  alt={note.subject}
                  className="w-24 h-24 rounded-lg object-cover"
                />
                <div>
                  <h3 className="text-xl font-semibold text-purple-400 mb-1">
                    {note.subject}
                  </h3>
                  <p className="text-gray-400 text-sm mb-2">
                    {note.description}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
};

export default DashboardPage;
