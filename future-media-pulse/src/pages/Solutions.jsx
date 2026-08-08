import { useLocation } from "react-router-dom";
import SolutionCard from "@/components/cards/SolutionCard";
import { Check } from "lucide-react";
import { useSolutions, useSiteContent } from "@/hooks/useContent";
import { DEFAULT_SITE_CONTENT } from "@/lib/siteContent";
import ConsultationButton from "@/components/shared/ConsultationButton";
import SeoHead from "@/components/shared/SeoHead";

function SolutionDetail({ solution, page, brand }) {
  const title = `${solution.seoTitle || solution.title} | ${brand.siteName}`;
  const description = solution.seoDescription || solution.description || brand.metaDescription;

  return (
    <div className="min-h-screen bg-white">
      <SeoHead
        title={title}
        description={description}
        path={`/solutions/${solution.slug}`}
        image={solution.ogImage || solution.image}
      />
      <section className="relative bg-[#1B2A5E] overflow-hidden">
        <img
          src={solution.image}
          alt={solution.title}
          className="absolute inset-0 w-full h-full object-cover opacity-20"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#1B2A5E] to-[#1B2A5E]/60" />
        <div className="relative max-w-[1280px] mx-auto px-4 py-20 md:py-28">
          <span className="text-[10px] font-bold text-[#E85D2C] tracking-[0.3em] uppercase block mb-4">
            {page.detailHeroLabel}
          </span>
          <h1 className="text-4xl md:text-5xl font-black text-white mb-3">{solution.title}</h1>
          <p className="text-xl text-white/70">{solution.subtitle}</p>
        </div>
      </section>

      <section className="max-w-[1280px] mx-auto px-4 py-16">
        <div className="max-w-3xl">
          <p className="text-lg text-gray-600 leading-relaxed mb-10">{solution.description}</p>
          <h3 className="text-xl font-bold text-[#1B2A5E] mb-6">{page.featuresTitle}</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-10">
            {solution.features.map((f) => (
              <div key={f} className="flex items-center gap-3 p-4 bg-[#F5F7FA] border border-gray-100">
                <Check className="w-5 h-5 text-[#E85D2C] flex-shrink-0" />
                <span className="text-sm font-medium text-[#1B2A5E]">{f}</span>
              </div>
            ))}
          </div>
          <ConsultationButton
            source="solution-consult"
            className="bg-[#E85D2C] hover:bg-[#1B2A5E] text-white rounded-none px-8 py-5 font-bold"
          />
        </div>
      </section>
    </div>
  );
}

export default function Solutions() {
  const location = useLocation();
  const { data: solutions = [], isLoading } = useSolutions();
  const { data: sc = DEFAULT_SITE_CONTENT } = useSiteContent();
  const page = sc.solutionsPage;
  const slug = location.pathname.split("/solutions/")[1];

  if (slug) {
    const solution = solutions.find((s) => s.slug === slug);
    if (isLoading) {
      return (
        <div className="min-h-screen bg-white flex items-center justify-center text-gray-400">
          載入中...
        </div>
      );
    }
    if (solution) return <SolutionDetail solution={solution} page={page} brand={sc.brand} />;
  }

  return (
    <div className="min-h-screen bg-white">
      <SeoHead
        title={`${page.listHeroTitle} | ${sc.brand.siteName}`}
        description={page.metaDescription || sc.brand.metaDescription}
        path="/solutions"
      />
      <section className="bg-[#1B2A5E] py-12 md:py-16">
        <div className="max-w-[1280px] mx-auto px-4">
          <span className="text-[10px] font-bold text-[#E85D2C] tracking-[0.3em] uppercase block mb-3">
            {page.listHeroLabel}
          </span>
          <h1 className="text-3xl md:text-4xl font-black text-white">{page.listHeroTitle}</h1>
        </div>
      </section>

      <section className="max-w-[1280px] mx-auto px-4 py-12">
        {isLoading ? (
          <p className="text-gray-400 text-center py-20">載入中...</p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {solutions.map((solution) => (
              <SolutionCard key={solution.id} solution={solution} />
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
