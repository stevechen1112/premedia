import { Zap, Globe, Users, Lightbulb } from "lucide-react";
import ConsultationButton from "@/components/shared/ConsultationButton";
import SeoHead from "@/components/shared/SeoHead";
import { useAboutContent, useSiteContent } from "@/hooks/useContent";
import { DEFAULT_SITE_CONTENT } from "@/lib/siteContent";

const iconMap = { Zap, Globe, Users, Lightbulb };

const fallback = {
  heroLabel: "ABOUT US",
  heroTitle: "以 AI 為核心，\n重新定義數位媒體",
  heroDescription:
    "PRE MEDIA 未來序是 AI 驅動的數位媒體與商業應用平台。我們致力於連結最前沿的 AI 技術與商業實踐，為企業和個人提供可行的 AI 轉型路徑。",
  missionLabel: "OUR MISSION",
  missionTitle: "讓每個企業都能駕馭 AI 的力量",
  missionParagraphs: [
    "我們相信，AI 不應只是科技巨頭的專利。透過深度的產業報導、實戰課程和落地方案，PRE MEDIA 致力於降低 AI 的應用門檻，讓每一個企業都能在 AI 時代找到自己的競爭優勢。",
    "從內容媒體到教育培訓，從技術顧問到解決方案，我們建構了完整的 AI 商業賦能生態系。",
  ],
  stats: [
    { value: "50+", label: "企業客戶" },
    { value: "200+", label: "深度報導" },
    { value: "1,000+", label: "學員受訓" },
    { value: "95%", label: "客戶滿意度" },
  ],
  valuesLabel: "OUR VALUES",
  valuesTitle: "核心價值",
  values: [
    { icon: "Zap", title: "前瞻洞察", description: "即時追蹤全球 AI 發展動態，提供深度產業分析與趨勢報告。" },
    { icon: "Globe", title: "全球視野", description: "連結國際 AI 生態系，為台灣企業帶來全球化的商業視角。" },
    { icon: "Users", title: "實戰導向", description: "每一堂課程、每一個方案都以實際商業成果為導向設計。" },
    { icon: "Lightbulb", title: "創新驅動", description: "持續探索 AI 技術邊界，將最新技術轉化為可落地的商業應用。" },
  ],
  ctaTitle: "準備好開啟 AI 轉型之旅？",
  ctaDescription: "與 PRE MEDIA 團隊聊聊，了解如何為您的企業制定最佳 AI 策略。",
  ctaButtonText: "立即諮詢",
};

export default function About() {
  const { data: content = fallback, isLoading } = useAboutContent();
  const { data: sc = DEFAULT_SITE_CONTENT } = useSiteContent();
  const c = content || fallback;

  if (isLoading) {
    return <div className="min-h-screen bg-white flex items-center justify-center text-gray-400">載入中...</div>;
  }

  return (
    <div className="min-h-screen bg-white">
      <SeoHead
        title={`關於我們 | ${sc.brand.siteName}`}
        description={c.heroDescription || sc.brand.metaDescription}
        path="/about"
      />
      <section className="bg-[#1B2A5E] py-20 md:py-28">
        <div className="max-w-[1280px] mx-auto px-4">
          <span className="text-[10px] font-bold text-[#E85D2C] tracking-[0.3em] uppercase block mb-4">
            {c.heroLabel}
          </span>
          <h1 className="text-3xl md:text-5xl font-black text-white mb-6 leading-tight max-w-2xl whitespace-pre-line">
            {c.heroTitle}
          </h1>
          <p className="text-white/60 text-base md:text-lg max-w-xl leading-relaxed">
            {c.heroDescription}
          </p>
        </div>
      </section>

      <section className="max-w-[1280px] mx-auto px-4 py-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div>
            <span className="text-[10px] font-bold text-[#E85D2C] tracking-[0.3em] uppercase block mb-3">
              {c.missionLabel}
            </span>
            <h2 className="text-2xl md:text-3xl font-black text-[#1B2A5E] mb-6">
              {c.missionTitle}
            </h2>
            {c.missionParagraphs.map((paragraph) => (
              <p key={paragraph.slice(0, 20)} className="text-gray-500 leading-relaxed mb-4">
                {paragraph}
              </p>
            ))}
          </div>
          <div className="bg-[#F5F7FA] p-10 border border-gray-100">
            <div className="grid grid-cols-2 gap-8">
              {c.stats.map((stat) => (
                <div key={stat.label}>
                  <div className="text-4xl font-black text-[#E85D2C] mb-1">{stat.value}</div>
                  <div className="text-sm text-gray-500">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[#F5F7FA] py-20 border-y border-gray-100">
        <div className="max-w-[1280px] mx-auto px-4">
          <div className="text-center mb-12">
            <span className="text-[10px] font-bold text-[#E85D2C] tracking-[0.3em] uppercase block mb-3">
              {c.valuesLabel}
            </span>
            <h2 className="text-2xl md:text-3xl font-black text-[#1B2A5E]">{c.valuesTitle}</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {c.values.map((v) => {
              const Icon = iconMap[v.icon] || Zap;
              return (
                <div key={v.title} className="bg-white p-6 border border-gray-100 hover:shadow-lg transition-shadow duration-300">
                  <div className="w-12 h-12 bg-[#1B2A5E] flex items-center justify-center mb-4">
                    <Icon className="w-5 h-5 text-[#E85D2C]" />
                  </div>
                  <h3 className="text-lg font-bold text-[#1B2A5E] mb-2">{v.title}</h3>
                  <p className="text-sm text-gray-500 leading-relaxed">{v.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="max-w-[1280px] mx-auto px-4 py-20 text-center">
        <h2 className="text-2xl md:text-3xl font-black text-[#1B2A5E] mb-4">
          {c.ctaTitle}
        </h2>
        <p className="text-gray-500 mb-8 max-w-lg mx-auto">
          {c.ctaDescription}
        </p>
        <ConsultationButton source="about-consult" className="bg-[#E85D2C] hover:bg-[#1B2A5E] text-white rounded-none px-8 py-5 font-bold text-sm">
          {c.ctaButtonText}
        </ConsultationButton>
      </section>
    </div>
  );
}
