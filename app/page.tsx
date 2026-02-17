"use client";
import Image from "next/image";
import LoginPage from "./login/page";
import SignupPage from "./signup/page";
import { useEffect } from "react";

export default function Home() {
  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await fetch('/api/student');
        const data = await response.json();
        console.log('API Response:', data);
      } catch (error) {
        console.error('Error fetching API:', error);
      }
    }
    fetchData();
  }, [])
  return (
    <main>
      <LoginPage/>
    </main>
  );
}
