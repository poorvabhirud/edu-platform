import HeroSection from "@/components/home/HeroSection";
import FeaturesSection from "@/components/home/FeaturesSection";
import StatsSection from "@/components/home/StatsSection";

export default function Home() {
  return (
    <main className="min-h-screen bg-slate-900">
      <HeroSection />
      <FeaturesSection />
      <StatsSection />
    </main>
  );
}
