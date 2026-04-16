"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { supabase } from "@/app/lib/supabase";
import { useRouter } from "next/navigation";

export default function Navbar() {
  const router = useRouter();
  const [user, setUser] = useState<any>(null);

  useEffect(() => {
    const getUser = async () => {
      const { data: { user } } = await supabase.auth.getUser();
      setUser(user);
    };
    getUser();
  }, []);

  const handleLogout = async () => {
    await supabase.auth.signOut();
    setUser(null);
    router.push("/");
  };

  return (
    <nav className="w-full px-8 py-4 flex items-center justify-between bg-slate-900 border-b border-slate-700">

      {/* Logo */}
      <Link href="/" className="text-2xl font-bold text-violet-400">
        EduAI
      </Link>

      {/* Links */}
      <div className="flex items-center gap-6">
        <Link href="/courses" className="text-slate-300 hover:text-white transition">
          Courses
        </Link>

        {user ? (
          <>
            <Link href="/dashboard" className="text-slate-300 hover:text-white transition">
              Dashboard
            </Link>
            <button
              onClick={handleLogout}
              className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-lg transition"
            >
              Logout
            </button>
          </>
        ) : (
          <>
            <Link href="/auth/login" className="text-slate-300 hover:text-white transition">
              Login
            </Link>
            <Link href="/auth/signup" className="bg-violet-600 hover:bg-violet-700 text-white px-4 py-2 rounded-lg transition">
              Sign Up
            </Link>
          </>
        )}
      </div>

    </nav>
  );
}