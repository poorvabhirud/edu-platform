import Link from "next/link";

const stats = [
  { number: "10,000+", label: "Students Enrolled" },
  { number: "500+", label: "Video Lessons" },
  { number: "50+", label: "Courses Available" },
  { number: "95%", label: "Completion Rate" },
];

export default function StatsSection() {
  return (
    <>
      {/* Stats */}
      <section className="border-t border-b border-slate-700 py-16 px-8">
        <div className="max-w-6xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          {stats.map((stat) => (
            <div key={stat.label}>
              <p className="text-4xl font-bold text-violet-400 mb-2">{stat.number}</p>
              <p className="text-slate-400 text-sm">{stat.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Call to Action */}
      <section className="text-center px-8 py-24">
        <h2 className="text-4xl font-bold text-white mb-4">
          Ready to start learning?
        </h2>
        <p className="text-slate-400 text-lg mb-8">
          Join thousands of students already learning with AI
        </p>
        <Link
          href="/signup"
          className="bg-violet-600 hover:bg-violet-700 text-white px-10 py-4 rounded-lg text-lg transition"
        >
          Start For Free Today
        </Link>
      </section>
    </>
  );
}