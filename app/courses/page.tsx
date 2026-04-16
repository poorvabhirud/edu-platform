"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/app/lib/supabase";
import { useRouter } from "next/navigation";

export default function Courses() {
  const router = useRouter();
  const [courses, setCourses] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const getCourses = async () => {
      const { data } = await supabase
        .from("courses")
        .select("*")
        .eq("is_published", true);

      setCourses(data || []);
      setLoading(false);
    };

    getCourses();
  }, []);

  if (loading) {
    return (
      <main className="min-h-screen bg-slate-900 flex items-center justify-center">
        <p className="text-slate-400">Loading courses...</p>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-slate-900 px-8 py-10">

      <div className="max-w-6xl mx-auto">
        <h1 className="text-3xl font-bold text-white mb-2">All Courses</h1>
        <p className="text-slate-400 mb-8">Browse and enroll in courses</p>

        {courses.length === 0 ? (
          <div className="bg-slate-800 border border-slate-700 rounded-xl p-12 text-center">
            <p className="text-slate-400 text-lg">No courses available yet.</p>
            <p className="text-slate-500 text-sm mt-2">Check back soon!</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {courses.map((course) => (
              <div
                key={course.id}
                onClick={() => router.push(`/courses/${course.id}`)}
                className="bg-slate-800 border border-slate-700 rounded-xl overflow-hidden hover:border-violet-500 transition cursor-pointer"
              >
                {/* Thumbnail */}
                <div className="bg-slate-700 h-48 flex items-center justify-center">
                  {course.thumbnail_url ? (
                    <img src={course.thumbnail_url} alt={course.title} className="w-full h-full object-cover" />
                  ) : (
                    <p className="text-slate-500">No thumbnail</p>
                  )}
                </div>

                {/* Info */}
                <div className="p-5">
                  <span className="text-violet-400 text-xs font-semibold uppercase tracking-wide">
                    {course.category}
                  </span>
                  <h3 className="text-white font-semibold text-lg mt-1 mb-2">{course.title}</h3>
                  <p className="text-slate-400 text-sm line-clamp-2">{course.description}</p>
                  <div className="flex items-center justify-between mt-4">
                    <span className="text-slate-500 text-sm">{course.duration}</span>
                    <button className="bg-violet-600 hover:bg-violet-700 text-white px-4 py-1.5 rounded-lg text-sm transition">
                      Enroll
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

    </main>
  );
}