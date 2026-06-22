import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import CourseCard from "@/components/cards/CourseCard";
import SectionHeader from "@/components/shared/SectionHeader";
import { useCourses, useSiteContent } from "@/hooks/useContent";
import { DEFAULT_SITE_CONTENT } from "@/lib/siteContent";

export default function CourseSection() {
  const { data: courses = [] } = useCourses();
  const { data: sc = DEFAULT_SITE_CONTENT } = useSiteContent();
  const home = sc.home;

  return (
    <section className="max-w-[1280px] mx-auto py-16 px-4">
      <SectionHeader
        title={home.courseSectionTitle}
        href="/courses"
        linkText={home.sectionLinkText}
      />
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        {courses.map((course) => (
          <CourseCard key={course.id} course={course} />
        ))}
      </div>
      <div className="text-center">
        <Link to="/courses">
          <Button className="bg-[#E85D2C] hover:bg-[#1B2A5E] text-white rounded-none px-8 py-5 font-bold text-sm">
            {home.courseSectionLink} <ArrowRight className="w-4 h-4 ml-2" />
          </Button>
        </Link>
      </div>
    </section>
  );
}
