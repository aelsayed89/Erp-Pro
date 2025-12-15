"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import MainPage from "../components/MainPage";

export default function Main() {
  const router = useRouter();

  useEffect(() => {
    // Check if user is logged in
    const userData = localStorage.getItem('user');
    if (!userData) {
      router.replace('/');
    }
  }, [router]);

  return <MainPage />;
}
