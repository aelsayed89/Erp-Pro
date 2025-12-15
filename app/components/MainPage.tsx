"use client";

import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { useUser } from "../context/UserContext";
import Navbar from "./Navbar";
import DynamicReport from "./DynamicReport";

export default function MainPage() {
  const router = useRouter();
  const { user, menu } = useUser();
  const [navbarWidth, setNavbarWidth] = useState(256); // 256px = w-64

  useEffect(() => {
    if (!user) {
      router.push("/");
    }
  }, [user, router]);

  useEffect(() => {
    // Listen for navbar resize
    const handleResize = () => {
      const navbar = document.querySelector('.fixed.left-0');
      if (navbar) {
        setNavbarWidth(navbar.clientWidth);
      }
    };

    handleResize();
    window.addEventListener('resize', handleResize);
    
    // Use MutationObserver to detect class changes
    const navbar = document.querySelector('.fixed.left-0');
    if (navbar) {
      const observer = new MutationObserver(handleResize);
      observer.observe(navbar, { attributes: true, attributeFilter: ['class'] });
      
      return () => {
        observer.disconnect();
        window.removeEventListener('resize', handleResize);
      };
    }

    return () => window.removeEventListener('resize', handleResize);
  }, []);

  if (!user) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <div className="text-xl">Loading...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 dark:from-gray-900 dark:to-gray-800">
      <Navbar />
      
      <div className="ml-64 p-8">
        <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-2xl p-8">
          <div className="mb-8">
            
           <DynamicReport/>
           
          </div>
  
        </div>
      </div>
    </div>
  );
}

