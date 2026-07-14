import ArticleCard from "@/components/cards/ArticleCard";
import Sidebar from "@/components/shared/Sidebar";
import SeoHead from "@/components/shared/SeoHead";
import { useArticles, useSiteContent } from "@/hooks/useContent";
import { useAiNewsRouteConfig } from "@/lib/routes";
import { DEFAULT_SITE_CONTENT } from "@/lib/siteContent";

export default function AiNews() {
  const { categorySlug, title, label } = useAiNewsRouteConfig();
  const { data: articles = [], isLoading, isError } = useArticles(categorySlug);
  const { data: sc = DEFAULT_SITE_CONTENT } = useSiteContent();
  const path = categorySlug ? `/ai-news/${categorySlug}` : "/ai-news";

  return (
    <div className="min-h-screen bg-white">
      <SeoHead
        title={`${title} | ${sc.brand.siteName}`}
        description={
          categorySlug
            ? `${title}相關 AI 產業動態與深度解析，由 PRE MEDIA 未來序持續更新。`
            : sc.aiNewsPage?.metaDescription || sc.brand.metaDescription
        }
        path={path}
      />
      <section className="bg-[#1B2A5E] py-12 md:py-16">
        <div className="max-w-[1280px] mx-auto px-4">
          <span className="text-[10px] font-bold text-[#E85D2C] tracking-[0.3em] uppercase block mb-3">
            {label}
          </span>
          <h1 className="text-3xl md:text-4xl font-black text-white">{title}</h1>
        </div>
      </section>

      <section className="max-w-[1280px] mx-auto px-4 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
          <div className="lg:col-span-8">
            {isLoading && (
              <p className="text-gray-400 text-center py-20">載入中...</p>
            )}
            {isError && (
              <p className="text-red-500 text-center py-20">無法載入文章，請確認後端已啟動</p>
            )}
            {!isLoading && !isError && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {articles.map((article) => (
                  <ArticleCard key={article.id} article={article} />
                ))}
              </div>
            )}
            {!isLoading && !isError && articles.length === 0 && (
              <p className="text-gray-400 text-center py-20">目前沒有相關文章</p>
            )}
          </div>
          <div className="lg:col-span-4">
            <div className="lg:sticky lg:top-24">
              <Sidebar />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
