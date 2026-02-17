"use client";
import React, { useState, useEffect } from "react";
import Link from "next/link";
import Lottie from "lottie-react";
import { useRouter } from "next/navigation";

const SignupPage: React.FC = () => {
  const router = useRouter();

  const [degrees, setDegrees] = useState<any[]>([]);
  const [departments, setDepartments] = useState<any[]>([]);
  const [animationData, setAnimationData] = useState<any>(null);

  const [form, setForm] = useState({
    first_name: "",
    last_name: "",
    register_no: "",
    dob: "",
    gender: "",
    email: "",
    mobile_number: "",
    batch_year: "",
    current_semester: "",
    DegreeID: "",
    DepartmentID: "",
    password: "",
    confirm_password: "",
  });

  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetch("/images/register.json")
      .then((res) => res.json())
      .then((data) => setAnimationData(data))
      .catch((err) => console.error("Failed to load animation:", err));
  }, []);

  // Fetch degree and department options
  useEffect(() => {
    const fetchData = async () => {
      const degRes = await fetch("/api/degrees");
      const depRes = await fetch("/api/departments");
      setDegrees(await degRes.json());
      setDepartments(await depRes.json());
    };
    fetchData();
  }, []);

  // Auto-map department when a degree is chosen
  useEffect(() => {
    const selectedDegree = degrees.find((d) => d.DegreeID === Number(form.DegreeID));
    if (selectedDegree) {
      setForm((prev) => ({ ...prev, DepartmentID: selectedDegree.DepartmentID }));
    }
  }, [form.DegreeID, degrees]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSignup = async (e: React.FormEvent) => {
    e.preventDefault();

    // --- Validation ---
    if (!form.email.endsWith("@srmist.edu.in")) {
      alert("Please use your SRMIST email ID");
      return;
    }
    if (!/^RA\d{13}$/.test(form.register_no)) {
      alert("Invalid Registration Number (e.g., RA2311047010184)");
      return;
    }
    if (!/^\d{10}$/.test(form.mobile_number)) {
      alert("Mobile number must be 10 digits");
      return;
    }
    if (form.password.length < 6) {
      alert("Password must be at least 6 characters long");
      return;
    }
    if (form.password !== form.confirm_password) {
      alert("Passwords do not match");
      return;
    }

    setLoading(true);
    try {
      const res = await fetch("/api/signup", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      const data = await res.json();
      if (res.ok) {
        alert("Signup successful! Please login.");
        router.push("/login");
      } else {
        alert(data.message || "Signup failed.");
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
      {/* Left Section */}
      <div className="w-1/2 bg-purple-600 flex items-center justify-center text-white relative">
        <div className="max-w-lg text-center">
          <h2 className="text-4xl font-bold mb-2">Join the</h2>
          <h3 className="text-3xl font-semibold mb-4">Student Portal</h3>
          <p className="text-sm opacity-80 mb-8">
            Create an account to get started
          </p>
          
          {animationData && <Lottie animationData={animationData} loop={true} />}
        </div>
      </div>

      {/* Right Section */}
      <div className="flex flex-col justify-center w-1/2 bg-[#1E1E1E] px-16 text-white overflow-y-auto">
        <h2 className="text-3xl font-bold mb-6">Signup</h2>
        <p className="text-sm text-gray-400 mb-8">Create your student account</p>

        <form className="space-y-4" onSubmit={handleSignup}>
          <div className="grid grid-cols-2 gap-4">
            <input name="first_name" placeholder="First Name" onChange={handleChange} required className="p-3 bg-transparent border-b border-gray-600 focus:outline-none" />
            <input name="last_name" placeholder="Last Name" onChange={handleChange} required className="p-3 bg-transparent border-b border-gray-600 focus:outline-none" />
          </div>

          <input name="register_no" placeholder="Registration Number" onChange={handleChange} required className="w-full p-3 bg-transparent border-b border-gray-600 focus:outline-none" />
          <input type="date" name="dob" onChange={handleChange} required className="w-full p-3 bg-transparent border-b border-gray-600 focus:outline-none text-gray-400" />
          <input name="gender" placeholder="Gender" onChange={handleChange} required className="w-full p-3 bg-transparent border-b border-gray-600 focus:outline-none" />
          <input type="email" name="email" placeholder="Email" onChange={handleChange} required className="w-full p-3 bg-transparent border-b border-gray-600 focus:outline-none" />
          <input name="mobile_number" placeholder="Mobile Number" onChange={handleChange} required className="w-full p-3 bg-transparent border-b border-gray-600 focus:outline-none" />
          <input name="batch_year" placeholder="Batch Year" onChange={handleChange} required className="w-full p-3 bg-transparent border-b border-gray-600 focus:outline-none" />
          <input name="current_semester" placeholder="Current Semester" onChange={handleChange} required className="w-full p-3 bg-transparent border-b border-gray-600 focus:outline-none" />

          {/* Dropdowns */}
          <select name="DegreeID" value={form.DegreeID} onChange={handleChange} required className="w-full p-3 bg-transparent border-b border-gray-600 focus:outline-none">
            <option value="">Select Degree</option>
            {degrees.map((deg) => (
              <option key={deg.DegreeID} value={deg.DegreeID}>
                {deg.DegreeName}
              </option>
            ))}
          </select>

          <select name="DepartmentID" value={form.DepartmentID} onChange={handleChange} required className="w-full p-3 bg-transparent border-b border-gray-600 focus:outline-none">
            <option value="">Select Department</option>
            {departments.map((dept) => (
              <option key={dept.DepartmentID} value={dept.DepartmentID}>
                {dept.DepartmentName}
              </option>
            ))}
          </select>

          <input type="password" name="password" placeholder="Password" onChange={handleChange} required className="w-full p-3 bg-transparent border-b border-gray-600 focus:outline-none" />
          <input type="password" name="confirm_password" placeholder="Confirm Password" onChange={handleChange} required className="w-full p-3 bg-transparent border-b border-gray-600 focus:outline-none" />

          <button type="submit" disabled={loading} className="w-full bg-purple-600 hover:bg-purple-700 p-3 rounded-md font-semibold transition disabled:opacity-50">
            {loading ? "Signing up..." : "Signup"}
          </button>
        </form>

        <div className="mt-6 text-center text-gray-400 text-sm">
          Already have an account?{" "}
          <Link href="/login" className="text-white font-medium hover:underline">
            Login
          </Link>
        </div>
      </div>
    </div>
  );
};

export default SignupPage;
