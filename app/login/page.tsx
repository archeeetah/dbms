"use client";
import React, { useState, useEffect } from "react";
import Link from "next/link";
import Lottie from "lottie-react";
import { useRouter } from "next/navigation";

const LoginPage: React.FC = () => {
  const router = useRouter();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [animationData, setAnimationData] = useState<any>(null);

  useEffect(() => {
    fetch("/images/register.json")
      .then((res) => res.json())
      .then((data) => setAnimationData(data))
      .catch((err) => console.error("Failed to load animation:", err));
  }, []);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!email.endsWith("@srmist.edu.in")) {
      alert("Please use your SRMIST email ID");
      return;
    }

    setLoading(true);
    try {
      const res = await fetch("/api/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });

      const data = await res.json();

      if (res.ok) {
        sessionStorage.setItem("user", JSON.stringify(data.user));
        alert("Login successful!");
        router.push("/home");
      } else {
        alert(data.message || "Invalid credentials");
      }
    } catch (error) {
      console.error(error);
      alert("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex h-screen">
      {/* Left Section - Form */}
      <div className="flex flex-col justify-center w-1/2 bg-[#1E1E1E] px-16 text-white">
        <h2 className="text-3xl font-bold mb-6">Login</h2>
        <p className="text-sm text-gray-400 mb-8">Enter your account details</p>

        <form className="space-y-6" onSubmit={handleLogin}>
          <div>
            <input
              type="email"
              placeholder="Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full p-3 bg-transparent border-b border-gray-600 focus:outline-none"
              required
            />
          </div>

          <div>
            <input
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full p-3 bg-transparent border-b border-gray-600 focus:outline-none"
              required
            />
          </div>

          <p className="text-right text-sm text-gray-400 cursor-pointer hover:underline">
            Forgot Password?
          </p>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-purple-600 hover:bg-purple-700 p-3 rounded-md font-semibold transition disabled:opacity-50"
          >
            {loading ? "Logging in..." : "Login"}
          </button>
        </form>

        <div className="mt-6 text-center text-gray-400 text-sm">
          Don’t have an account?{" "}
          <Link href="/signup" className="text-white font-medium hover:underline">
            Sign up
          </Link>
        </div>
      </div>

      {/* Right Section - Illustration */}
      <div className="w-1/2 bg-purple-600 flex items-center justify-center text-white relative">
        <div className="max-w-lg text-center">
          <h2 className="text-4xl font-bold mb-2">Welcome to</h2>
          <h3 className="text-3xl font-semibold mb-4">Student Portal</h3>
          <p className="text-sm opacity-80 mb-8">Login to access your account</p>

          {animationData && <Lottie animationData={animationData} loop={true} />}
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
