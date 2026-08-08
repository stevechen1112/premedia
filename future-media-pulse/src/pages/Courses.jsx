import { Target, Wrench, TrendingUp, Building, User, Monitor, Settings, Headphones } from "lucide-react";
import { useCourses, useServiceTimeline, useCourseHeroImage, useSiteContent } from "@/hooks/useContent";
import { DEFAULT_SITE_CONTENT } from "@/lib/siteContent";
import ConsultationButton from "@/components/shared/ConsultationButton";
import SeoHead from "@/components/shared/SeoHead";

const iconMap = { Strategy: Target, Tools: Wrench, ROI: TrendingUp };
const timelineIconMap = { Building, User, Monitor, Settings, Headphones };

function ModuleCard({ course, index, modulePrefix }) {
  const Icon = iconMap[course.icon] || Target;
  return (
    <div className="group bg-white border border-gray-100 overflow-hidden hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1">
      <div className="relative aspect-[4/3] overflow-hidden bg-[#1B2A5E]">
        <img
          src={course.image}
          alt={course.title}
          className="w-full h-full object-cover opacity-70 transition-transform duration-500 group-hover:scale-105"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#1B2A5E] to-transparent" />
        <div className="absolute top-4 left-4">
          <span className="text-[10px] font-bold text-white/70 tracking-widest uppercase">
            {modulePrefix} {String(index + 1).padStart(2, "0")}
          </span>
        </div>
        <div className="absolute bottom-4 left-4 right-4 flex items-center gap-3">
          <div className="w-12 h-12 bg-[#E85D2C] flex items-center justify-center flex-shrink-0">
            <Icon className="w-6 h-6 text-white" />
          </div>
          <h3 className="text-xl font-black text-white">{course.title}</h3>
        </div>
      </div>
      <div className="p-6">
        <p className="text-sm text-gray-600 leading-relaxed mb-5">{course.description}</p>
        <div className="space-y-2">
          {course.modules.map((mod) => (
            <div key={mod} className="flex items-center gap-2 text-sm text-[#1B2A5E]">
              <div className="w-1.5 h-1.5 bg-[#E85D2C] rounded-full flex-shrink-0" />
              <span className="font-medium">{mod}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function TimelineItem({ service, isLast }) {
  const Icon = timelineIconMap[service.icon] || Building;
  return (
    <div className="flex gap-6 group">
      <div className="flex flex-col items-center">
        <div className="w-12 h-12 bg-white border-2 border-[#1B2A5E] group-hover:border-[#E85D2C] group-hover:shadow-[0_0_20px_rgba(232,93,44,0.3)] flex items-center justify-center transition-all duration-300 flex-shrink-0">
          <Icon className="w-5 h-5 text-[#1B2A5E] group-hover:text-[#E85D2C] transition-colors" />
        </div>
        {!isLast && <div className="w-0.5 flex-1 bg-[#1B2A5E]/20 min-h-[40px]" />}
      </div>
      <div className="pb-10">
        <h4 className="text-lg font-bold text-[#1B2A5E] mb-2 group-hover:text-[#E85D2C] transition-colors">
          {service.title}
        </h4>
        <p className="text-sm text-gray-500 leading-relaxed max-w-md">{service.description}</p>
      </div>
    </div>
  );
}

export default function Courses() {
  const { data: courses = [], isLoading: coursesLoading } = useCourses();
  const { data: serviceTimeline = [] } = useServiceTimeline();
  const { data: heroImage } = useCourseHeroImage();
  const { data: sc = DEFAULT_SITE_CONTENT } = useSiteContent();
  const page = sc.coursesPage;

  return (
    <div className="min-h-screen bg-white">
      <SeoHead
        title={`${page.heroTitle} | ${sc.brand.siteName}`}
        description={page.heroDescription || sc.brand.metaDescription}
        path="/courses"
      />
      <section className="relative bg-[#1B2A5E] overflow-hidden">
        {heroImage && (
          <img
            src={heroImage}
            alt={page.heroImageAlt}
            className="absolute inset-0 w-full h-full object-cover opacity-30"
          />
        )}
        <div className="absolute inset-0 bg-gradient-to-r from-[#1B2A5E] to-[#1B2A5E]/60" />
        <div className="relative max-w-[1280px] mx-auto px-4 py-20 md:py-28">
          <span className="text-[10px] font-bold text-[#E85D2C] tracking-[0.3em] uppercase block mb-4">
            {page.heroLabel}
          </span>
          <h1 className="text-3xl md:text-5xl font-black text-white mb-4 leading-tight">
            {page.heroTitle}
          </h1>
          <p className="text-white/60 text-base md:text-lg max-w-xl leading-relaxed">
            {page.heroDescription}
          </p>
        </div>
      </section>

      <section className="max-w-[1280px] mx-auto px-4 py-16 md:py-20">
        <div className="text-center mb-12">
          <span className="text-[10px] font-bold text-[#E85D2C] tracking-[0.3em] uppercase block mb-3">
            {page.curriculumLabel}
          </span>
          <h2 className="text-2xl md:text-3xl font-black text-[#1B2A5E]">{page.curriculumTitle}</h2>
        </div>
        {coursesLoading ? (
          <p className="text-center text-gray-400">載入中...</p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {courses.map((course, i) => (
              <ModuleCard key={course.id} course={course} index={i} modulePrefix={page.modulePrefix} />
            ))}
          </div>
        )}
      </section>

      <section className="bg-[#F5F7FA] py-16 md:py-20 border-y border-gray-100">
        <div className="max-w-[1280px] mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20">
            <div>
              <span className="text-[10px] font-bold text-[#E85D2C] tracking-[0.3em] uppercase block mb-3">
                {page.servicesLabel}
              </span>
              <h2 className="text-2xl md:text-3xl font-black text-[#1B2A5E] mb-6">{page.servicesTitle}</h2>
              <p className="text-gray-500 leading-relaxed mb-8 max-w-md">
                {page.servicesDescription}
              </p>
              <ConsultationButton
                source="courses-service"
                className="bg-[#E85D2C] hover:bg-[#1B2A5E] text-white rounded-none px-8 py-5 font-bold text-sm"
              />
            </div>
            <div>
              {serviceTimeline.map((service, i) => (
                <TimelineItem
                  key={service.id}
                  service={service}
                  isLast={i === serviceTimeline.length - 1}
                />
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
