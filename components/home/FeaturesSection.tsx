const features = [
  {
    icon: "🤖",
    title: "AI Tutor",
    description: "Get instant answers to any question, 24/7. Your personal AI teacher never sleeps.",
  },
  {
    icon: "📝",
    title: "Auto Quiz Generator",
    description: "AI generates quizzes from course content to test your knowledge automatically.",
  },
  {
    icon: "🗺️",
    title: "Personalized Path",
    description: "AI detects your weak areas and builds a custom learning path just for you.",
  },
  {
    icon: "🏆",
    title: "Earn Certificates",
    description: "Complete courses and earn certificates you can share on LinkedIn.",
  },
  {
    icon: "📊",
    title: "Track Progress",
    description: "Visual dashboards show exactly how much you have learned and what is next.",
  },
  {
    icon: "🎥",
    title: "Video Lessons",
    description: "High quality video lessons you can watch at your own pace, anytime.",
  },
];

export default function FeaturesSection() {
  return (
    <section className="px-8 py-20 max-w-6xl mx-auto">

      <h2 className="text-3xl font-bold text-white text-center mb-4">
        Everything you need to succeed
      </h2>
      <p className="text-slate-400 text-center mb-12">
        Powerful features powered by AI
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {features.map((feature) => (
          <div
            key={feature.title}
            className="bg-slate-800 border border-slate-700 rounded-xl p-6 hover:border-violet-500 transition"
          >
            <div className="text-4xl mb-4">{feature.icon}</div>
            <h3 className="text-white font-semibold text-lg mb-2">{feature.title}</h3>
            <p className="text-slate-400 text-sm">{feature.description}</p>
          </div>
        ))}
      </div>

    </section>
  );
}