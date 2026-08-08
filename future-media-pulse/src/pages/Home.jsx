import HeroSection from "@/components/home/HeroSection";
import AdBanner from "@/components/shared/AdBanner";
import VideoSection from "@/components/home/VideoSection";
import ChatSection from "@/components/home/ChatSection";
import CourseSection from "@/components/home/CourseSection";
import SolutionSection from "@/components/home/SolutionSection";
import Sidebar from "@/components/shared/Sidebar";

export default function Home() {
  return (
    <div className="min-h-screen bg-white">
      {/* Hero */}
      <HeroSection />

      {/* Ad Banner */}
      <AdBanner />

      {/* Video + AI Chat + Sidebar */}
      <section className="max-w-[1280px] mx-auto py-16 px-4">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
          {/* Main Content */}
          <div className="lg:col-span-8 space-y-16">
            <VideoSection />
            <ChatSection />
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-4">
            <div className="lg:sticky lg:top-24">
              <Sidebar showPromo={false} />
            </div>
          </div>
        </div>
      </section>

      {/* Courses */}
      <CourseSection />

      {/* Solutions */}
      <SolutionSection />
    </div>
  );
}