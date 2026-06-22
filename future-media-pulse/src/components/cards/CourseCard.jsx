import { Link } from "react-router-dom";
import { Target, Wrench, TrendingUp, ArrowRight } from "lucide-react";
import { useSiteContent } from "@/hooks/useContent";
import { DEFAULT_SITE_CONTENT } from "@/lib/siteContent";

const iconMap = {
  Strategy: Target,
  Tools: Wrench,
  ROI: TrendingUp,
};

export default function CourseCard({ course }) {
  const { data: sc = DEFAULT_SITE_CONTENT } = useSiteContent();
  const linkText = sc.cards.courseLinkText;
  const Icon = iconMap[course.icon] || Target;

  return (
    <div className="group bg-white border border-gray-100 overflow-hidden hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1">
      <div className="relative aspect-[4/3] overflow-hidden bg-[#1B2A5E]">
        <img
          src={course.image}
          alt={course.title}
          className="w-full h-full object-cover opacity-80 transition-transform duration-500 group-hover:scale-105"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#1B2A5E] to-transparent" />
        <div className="absolute bottom-4 left-4 flex items-center gap-3">
          <div className="w-10 h-10 bg-[#E85D2C] flex items-center justify-center">
            <Icon className="w-5 h-5 text-white" />
          </div>
          <h3 className="text-xl font-bold text-white">{course.title}</h3>
        </div>
      </div>
      <div className="p-5">
        <p className="text-sm text-gray-600 leading-relaxed mb-4 line-clamp-3">
          {course.description}
        </p>
        <div className="flex flex-wrap gap-2 mb-4">
          {course.modules.map((mod) => (
            <span
              key={mod}
              className="text-xs bg-[#F5F7FA] text-[#1B2A5E] px-2.5 py-1 font-medium"
            >
              {mod}
            </span>
          ))}
        </div>
        <Link
          to="/courses"
          className="inline-flex items-center gap-1.5 text-sm font-bold text-[#E85D2C] hover:text-[#1B2A5E] transition-colors"
        >
          {linkText} <ArrowRight className="w-4 h-4" />
        </Link>
      </div>
    </div>
  );
}
