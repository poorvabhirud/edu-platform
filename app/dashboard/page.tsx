"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/app/lib/supabase";
import { useRouter } from "next/navigation";

export default function Dashboard() {
  const router = useRouter();
  const [user, setUser] = useState<any>(null);
  const [profile, setProfile] = useState<any>(null);
  const [enrollments, setEnrollments] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const getUser = async () => {
      const { data: { user } } = await supabase.auth.getUser();

      if (!user) {
        router.push("/auth/login");
        return;
      }

      setUser(user);

      const { data: profile } = await supabase
        .from("profiles")
        .select("*")
        .eq("user_id", user.id)
        .single();

      setProfile(profile);

      const { data: enrollments } = await supabase
        .from("enrollments")
        .select("*, courses(*)")
        .eq("user_id", user.id);

      setEnrollments(enrollments || []);
      setLoading(false);
    };

    getUser();
  }, []);

  if (loading) {
    return (
      <main className="min-h-screen bg-slate-900 flex items-center justify-center">
        <p className="text-slate-400">Loading...</p>
      </main>
    );
  }

  const completedCount = enrollments.filter((e) => e.completed).length;

  return (
    <main className="min-h-screen bg-slate-900 px-8 py-10">

      {/* Welcome */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-white">
          Welcome back, {profile?.full_name} 👋
        </h1>
        <p className="text-slate-400 mt-1">Ready to learn something new today?</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
        <div className="bg-slate-800 border border-slate-700 rounded-xl p-6">
          <p className="text-slate-400 text-sm mb-1">Courses Enrolled</p>
          <p className="text-3xl font-bold text-white">{enrollments.length}</p>
        </div>
        <div className="bg-slate-800 border border-slate-700 rounded-xl p-6">
          <p className="text-slate-400 text-sm mb-1">XP Points</p>
          <p className="text-3xl font-bold text-violet-400">{profile?.xp_points}</p>
        </div>
        <div className="bg-slate-800 border border-slate-700 rounded-xl p-6">
          <p className="text-slate-400 text-sm mb-1">Completed</p>
          <p className="text-3xl font-bold text-white">{completedCount}</p>
        </div>
      </div>

      {/* My Courses */}
      <div>
        <h2 className="text-xl font-bold text-white mb-4">My Courses</h2>
        {enrollments.length === 0 ? (
          <div className="bg-slate-800 border border-slate-700 rounded-xl p-8 text-center">
            <p className="text-slate-400">You haven't enrolled in any courses yet.</p>
            <button
              onClick={() => router.push("/courses")}
              className="mt-4 bg-violet-600 hover:bg-violet-700 text-white px-6 py-2 rounded-lg transition"
            >
              Browse Courses
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {enrollments.map((enrollment) => (
              <div
                key={enrollment.id}
                onClick={() => router.push(`/courses/${enrollment.course_id}`)}
                className="bg-slate-800 border border-slate-700 rounded-xl p-5 hover:border-violet-500 transition cursor-pointer"
              >
                <span className="text-violet-400 text-xs font-semibold uppercase tracking-wide">
                  {enrollment.courses?.category}
                </span>
                <h3 className="text-white font-semibold text-lg mt-1 mb-3">
                  {enrollment.courses?.title}
                </h3>
                <div className="w-full bg-slate-700 rounded-full h-2 mb-2">
                  <div
                    className="bg-violet-500 h-2 rounded-full"
                    style={{ width: `${enrollment.progress}%` }}
                  />
                </div>
                <p className="text-slate-400 text-sm">{enrollment.progress}% complete</p>
              </div>
            ))}
          </div>
        )}
      </div>

    </main>
  );
}