"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/app/lib/supabase";
import { useRouter } from "next/navigation";

export default function CoursePage({ params }: { params: Promise<{ id: string }> }) {
  const router = useRouter();
  const [course, setCourse] = useState<any>(null);
  const [user, setUser] = useState<any>(null);
  const [enrolled, setEnrolled] = useState(false);
  const [loading, setLoading] = useState(true);
  const [enrolling, setEnrolling] = useState(false);

  useEffect(() => {
    const init = async () => {
      const { id } = await params;
      const { data: { user } } = await supabase.auth.getUser();
      setUser(user);

      const { data: course } = await supabase
        .from("courses")
        .select("*")
        .eq("id", id)
        .single();

      setCourse(course);

      if (user) {
        const { data: enrollment } = await supabase
          .from("enrollments")
          .select("*")
          .eq("user_id", user.id)
          .eq("course_id", id)
          .single();

        setEnrolled(!!enrollment);
      }

      setLoading(false);
    };
    init();
  }, []);

  const handleEnroll = async () => {
    if (!user) {
      router.push("/auth/login");
      return;
    }

    if (!course.is_free) {
      // paid course → go to payment page (we'll build this next)
      router.push(`/payment/${course.id}`);
      return;
    }

    setEnrolling(true);

    await supabase.from("enrollments").insert({
      user_id: user.id,
      course_id: course.id,
      progress: 0,
      completed: false,
    });

    setEnrolled(true);
    setEnrolling(false);
  };

  if (loading) {
    return (
      <main className="min-h-screen bg-slate-900 flex items-center justify-center">
        <p className="text-slate-400">Loading...</p>
      </main>
    );
  }

  if (!course) {
    return (
      <main className="min-h-screen bg-slate-900 flex items-center justify-center">
        <p className="text-slate-400">Course not found.</p>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-slate-900 px-8 py-10">
      <div className="max-w-4xl mx-auto">

        {/* Course Header */}
        <div className="mb-6">
          <span className="text-violet-400 text-sm font-semibold uppercase tracking-wide">
            {course.category}
          </span>
          <h1 className="text-4xl font-bold text-white mt-2 mb-3">{course.title}</h1>
          <p className="text-slate-400 text-lg">{course.description}</p>
        </div>

        {/* Video — only show if enrolled */}
        {enrolled && course.video_url && (
          <div className="mb-8 rounded-xl overflow-hidden aspect-video">
            <iframe
              src={course.video_url}
              className="w-full h-full"
              allowFullScreen
            />
          </div>
        )}

        {/* Locked message if not enrolled */}
        {!enrolled && (
          <div className="mb-8 bg-slate-800 border border-slate-700 rounded-xl h-64 flex flex-col items-center justify-center">
            <p className="text-4xl mb-3">🔒</p>
            <p className="text-slate-400 text-lg">Enroll to access video lessons</p>
          </div>
        )}

        {/* Course Info + Enroll */}
        <div className="bg-slate-800 border border-slate-700 rounded-xl p-6 flex items-center justify-between">
          <div className="flex gap-6">
            <div>
              <p className="text-slate-400 text-sm">Duration</p>
              <p className="text-white font-semibold">{course.duration}</p>
            </div>
            <div>
              <p className="text-slate-400 text-sm">Price</p>
              <p className="text-green-400 font-bold text-xl">
                {course.is_free ? "Free" : `₹${course.price}`}
              </p>
            </div>
          </div>

          {enrolled ? (
            <button className="bg-green-600 text-white px-8 py-3 rounded-lg font-semibold">
              ✓ Enrolled
            </button>
          ) : (
            <button
              onClick={handleEnroll}
              disabled={enrolling}
              className="bg-violet-600 hover:bg-violet-700 text-white px-8 py-3 rounded-lg font-semibold transition disabled:opacity-50"
            >
              {enrolling ? "Enrolling..." : course.is_free ? "Enroll Free" : "Buy Now"}
            </button>
          )}
        </div>

      </div>
    </main>
  );
}