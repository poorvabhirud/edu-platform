import Link from "next/link";

export default function HeroSection() {
  return (
    <section className="flex flex-col items-center justify-center text-center px-4 py-32">
      
      <h1 className="text-5xl font-bold text-white leading-tight mb-6">
        Learn Smarter with <span className="text-violet-400">AI</span>
      </h1>
      
      <p className="text-slate-400 text-xl max-w-2xl mb-10">
        Personalized learning paths, AI tutor, auto quizzes — everything you need to master any subject.
      </p>

      <div className="flex gap-4">
        <Link href="/signup" className="bg-violet-600 hover:bg-violet-700 text-white px-8 py-3 rounded-lg text-lg transition">
          Get Started Free
        </Link>
        <Link href="/courses" className="border border-slate-600 hover:border-slate-400 text-slate-300 px-8 py-3 rounded-lg text-lg transition">
          Browse Courses
        </Link>
      </div>

    </section>
  );
}