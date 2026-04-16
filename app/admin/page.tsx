"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/app/lib/supabase";
import { useRouter } from "next/navigation";

export default function Admin() {
  const router = useRouter();
  const [profile, setProfile] = useState<any>(null);
  const [courses, setCourses] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [category, setCategory] = useState("");
  const [duration, setDuration] = useState("");
  const [videoUrl, setVideoUrl] = useState("");
  const [thumbnailUrl, setThumbnailUrl] = useState("");
  const [price, setPrice] = useState("0");
  const [isFree, setIsFree] = useState(false);
  const [adding, setAdding] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  useEffect(() => {
    const init = async () => {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) { router.push("/auth/login"); return; }

      const { data: profile } = await supabase
        .from("profiles")
        .select("*")
        .eq("user_id", user.id)
        .single();

      if (profile?.role !== "admin") {
        router.push("/dashboard");
        return;
      }

      setProfile(profile);
      fetchCourses();
      setLoading(false);
    };
    init();
  }, []);

  const fetchCourses = async () => {
    const { data } = await supabase.from("courses").select("*").order("created_at", { ascending: false });
    setCourses(data || []);
  };

  const handleAddCourse = async () => {
    setAdding(true);
    setError("");
    setSuccess("");

    const { error } = await supabase.from("courses").insert({
      title,
      description,
      category,
      duration,
      video_url: videoUrl,
      thumbnail_url: thumbnailUrl,
      price: parseInt(price),
      is_free: isFree,
      is_published: true,
    });

    if (error) {
      setError(error.message);
    } else {
      setSuccess("Course added successfully!");
      setTitle("");
      setDescription("");
      setCategory("");
      setDuration("");
      setVideoUrl("");
      setThumbnailUrl("");
      setPrice("0");
      setIsFree(false);
      fetchCourses();
    }

    setAdding(false);
  };

  if (loading) {
    return (
      <main className="min-h-screen bg-slate-900 flex items-center justify-center">
        <p className="text-slate-400">Loading...</p>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-slate-900 px-8 py-10">
      <div className="max-w-6xl mx-auto">

        <h1 className="text-3xl font-bold text-white mb-2">Admin Panel</h1>
        <p className="text-slate-400 mb-8">Manage courses and users</p>

        {/* Add Course Form */}
        <div className="bg-slate-800 border border-slate-700 rounded-xl p-6 mb-10">
          <h2 className="text-xl font-bold text-white mb-6">Add New Course</h2>

          {error && <div className="bg-red-500/10 border border-red-500 text-red-400 px-4 py-3 rounded-lg mb-4 text-sm">{error}</div>}
          {success && <div className="bg-green-500/10 border border-green-500 text-green-400 px-4 py-3 rounded-lg mb-4 text-sm">{success}</div>}

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="text-slate-300 text-sm mb-1 block">Course Title</label>
              <input
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="e.g. Python for Beginners"
                className="w-full bg-slate-900 border border-slate-600 text-white rounded-lg px-4 py-3 focus:outline-none focus:border-violet-500"
              />
            </div>
            <div>
              <label className="text-slate-300 text-sm mb-1 block">Category</label>
              <input
                type="text"
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                placeholder="e.g. Programming"
                className="w-full bg-slate-900 border border-slate-600 text-white rounded-lg px-4 py-3 focus:outline-none focus:border-violet-500"
              />
            </div>
            <div className="md:col-span-2">
              <label className="text-slate-300 text-sm mb-1 block">Description</label>
              <textarea
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="What will students learn?"
                rows={3}
                className="w-full bg-slate-900 border border-slate-600 text-white rounded-lg px-4 py-3 focus:outline-none focus:border-violet-500"
              />
            </div>
            <div>
              <label className="text-slate-300 text-sm mb-1 block">Video URL</label>
              <input
                type="text"
                value={videoUrl}
                onChange={(e) => setVideoUrl(e.target.value)}
                placeholder="YouTube embed URL"
                className="w-full bg-slate-900 border border-slate-600 text-white rounded-lg px-4 py-3 focus:outline-none focus:border-violet-500"
              />
            </div>
            <div>
              <label className="text-slate-300 text-sm mb-1 block">Thumbnail URL</label>
              <input
                type="text"
                value={thumbnailUrl}
                onChange={(e) => setThumbnailUrl(e.target.value)}
                placeholder="Image URL"
                className="w-full bg-slate-900 border border-slate-600 text-white rounded-lg px-4 py-3 focus:outline-none focus:border-violet-500"
              />
            </div>
            <div>
              <label className="text-slate-300 text-sm mb-1 block">Duration</label>
              <input
                type="text"
                value={duration}
                onChange={(e) => setDuration(e.target.value)}
                placeholder="e.g. 4 hours"
                className="w-full bg-slate-900 border border-slate-600 text-white rounded-lg px-4 py-3 focus:outline-none focus:border-violet-500"
              />
            </div>
            <div>
              <label className="text-slate-300 text-sm mb-1 block">Price (₹)</label>
              <input
                type="number"
                value={price}
                onChange={(e) => setPrice(e.target.value)}
                placeholder="0"
                disabled={isFree}
                className="w-full bg-slate-900 border border-slate-600 text-white rounded-lg px-4 py-3 focus:outline-none focus:border-violet-500 disabled:opacity-50"
              />
            </div>
            <div className="flex items-center gap-3 mt-4">
              <input
                type="checkbox"
                id="isFree"
                checked={isFree}
                onChange={(e) => setIsFree(e.target.checked)}
                className="w-4 h-4 accent-violet-500"
              />
              <label htmlFor="isFree" className="text-slate-300 text-sm">This course is free</label>
            </div>
          </div>

          <button
            onClick={handleAddCourse}
            disabled={adding}
            className="mt-6 bg-violet-600 hover:bg-violet-700 text-white px-8 py-3 rounded-lg font-semibold transition disabled:opacity-50"
          >
            {adding ? "Adding..." : "Add Course"}
          </button>
        </div>

        {/* Courses List */}
        <div>
          <h2 className="text-xl font-bold text-white mb-4">All Courses ({courses.length})</h2>
          <div className="flex flex-col gap-4">
            {courses.map((course) => (
              <div key={course.id} className="bg-slate-800 border border-slate-700 rounded-xl p-5 flex items-center justify-between">
                <div>
                  <h3 className="text-white font-semibold">{course.title}</h3>
                  <p className="text-slate-400 text-sm">{course.category} • {course.duration}</p>
                </div>
                <div className="flex items-center gap-4">
                  <span className="text-green-400 font-semibold">
                    {course.is_free ? "Free" : `₹${course.price}`}
                  </span>
                  <span className="text-xs bg-green-500/10 text-green-400 border border-green-500/20 px-3 py-1 rounded-full">
                    Published
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </main>
  );
}