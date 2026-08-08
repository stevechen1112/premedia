import { Link } from "react-router-dom";
import { ArrowRight, BriefcaseBusiness, Sparkles, Workflow } from "lucide-react";
import { Button } from "@/components/ui/button";
import CourseCard from "@/components/cards/CourseCard";
import SectionHeader from "@/components/shared/SectionHeader";
import ConsultationButton from "@/components/shared/ConsultationButton";
import { useCourses, useSiteContent } from "@/hooks/useContent";
import { DEFAULT_SITE_CONTENT } from "@/lib/siteContent";

const fallbackItems = [
  {
    icon: BriefcaseBusiness,
    title: "企業導入策略",
    description: "聚焦 AI 導入目標、流程盤點與部門協作，讓課程內容更貼近實際營運情境。",
  },
  {
    icon: Workflow,
    title: "工作流實戰",
    description: "從日常任務自動化到內容產出流程，整理最常見的 AI 工作流應用方式。",
  },
  {
    icon: Sparkles,
    title: "開課通知優先",
    description: "先開放對課程方向有興趣的企業與團隊留下需求，優先安排試聽與顧問諮詢。",
  },
];

export default function CourseSection() {
  const { data: courses = [], isLoading } = useCourses();
  const { data: sc = DEFAULT_SITE_CONTENT } = useSiteContent();
  const home = sc.home;
  const hasCourses = courses.length > 0;

  return (
    <section className="max-w-[1280px] mx-auto py-16 px-4">
      <SectionHeader
        title={home.courseSectionTitle}
        href={hasCourses ? "/courses" : undefined}
        linkText={home.sectionLinkText}
      />
      {hasCourses ? (
        <>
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
        </>
      ) : (
        <div className="border border-gray-100 bg-[linear-gradient(135deg,#f8fafc_0%,#eef3ff_100%)] p-8 md:p-10">
          <div className="grid gap-10 lg:grid-cols-[1.2fr_1fr] lg:items-start">
            <div>
              <span className="inline-flex items-center gap-2 bg-white px-3 py-1 text-[11px] font-bold uppercase tracking-[0.28em] text-[#E85D2C]">
                Coming Soon
              </span>
              <h3 className="mt-5 text-3xl font-bold leading-tight text-[#1B2A5E] md:text-4xl">
                課程內容籌備中，
                <br />
                先把最需要的主題整理給你。
              </h3>
              <p className="mt-4 max-w-xl text-base leading-8 text-gray-600">
                我們正在規劃更貼近企業導入現場的 AI 課程，會先從策略、工具與工作流實戰切入。
                如果你已經有明確需求，現在就可以先留下方向，後續會優先安排諮詢與開課通知。
              </p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <ConsultationButton
                  source="course-interest"
                  className="bg-[#E85D2C] hover:bg-[#1B2A5E] text-white rounded-none px-8 py-6 font-bold text-sm"
                >
                  先聊課程需求 <ArrowRight className="w-4 h-4" />
                </ConsultationButton>
                <Link to="/solutions">
                  <Button
                    variant="outline"
                    className="rounded-none border-[#1B2A5E] px-8 py-6 font-bold text-[#1B2A5E] hover:bg-[#1B2A5E] hover:text-white"
                  >
                    先看解決方案
                  </Button>
                </Link>
              </div>
              {!isLoading && (
                <p className="mt-4 text-sm text-gray-500">
                  目前尚未上架正式課程，這裡先展示預計開課方向。
                </p>
              )}
            </div>

            <div className="grid gap-4">
              {fallbackItems.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.title}
                    className="border border-white/70 bg-white/80 p-5 shadow-[0_18px_50px_rgba(27,42,94,0.06)] backdrop-blur"
                  >
                    <div className="flex items-start gap-4">
                      <div className="flex h-11 w-11 shrink-0 items-center justify-center bg-[#1B2A5E] text-white">
                        <Icon className="h-5 w-5" />
                      </div>
                      <div>
                        <h4 className="text-lg font-bold text-[#1B2A5E]">{item.title}</h4>
                        <p className="mt-2 text-sm leading-7 text-gray-600">{item.description}</p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
