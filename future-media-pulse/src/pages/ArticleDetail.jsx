import { useParams, Link } from "react-router-dom";
import { ArrowLeft, Calendar, User as UserIcon, Tag } from "lucide-react";
import ArticleCard from "@/components/cards/ArticleCard";
import { useArticle, useArticles, useSiteContent } from "@/hooks/useContent";
import RichContent from "@/components/shared/RichContent";
import Breadcrumbs from "@/components/shared/Breadcrumbs";
import SeoHead from "@/components/shared/SeoHead";
import { DEFAULT_SITE_CONTENT } from "@/lib/siteContent";
import { absoluteUrl } from "@/lib/absoluteUrl";

export default function ArticleDetail() {
  const { slug } = useParams();
  const { data: article, isLoading, isError } = useArticle(slug);
  const { data: allArticles = [] } = useArticles(article?.categorySlug);
  const { data: sc = DEFAULT_SITE_CONTENT } = useSiteContent();
  const { brand, article: articleText } = sc;

  if (isLoading) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center">
        <p className="text-gray-400">載入中...</p>
      </div>
    );
  }

  if (isError || !article) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center">
        <SeoHead
          title={`${articleText.notFoundTitle} | ${brand.siteName}`}
          description={articleText.notFoundTitle}
          path={`/articles/${slug}`}
          noindex
        />
        <div className="text-center">
          <h1 className="text-4xl font-black text-[#1B2A5E] mb-4">404</h1>
          <p className="text-gray-500 mb-6">{articleText.notFoundTitle}</p>
          <Link to="/" className="text-[#E85D2C] font-bold hover:underline">
            {articleText.notFoundLink}
          </Link>
        </div>
      </div>
    );
  }

  const related = allArticles
    .filter((a) => a.category === article.category && a.id !== article.id)
    .slice(0, 3);

  const seoTitle = `${article.seoTitle || article.title} | ${brand.articleTitleSuffix}`;
  const seoDescription = article.seoDescription || article.excerpt;
  const image = article.ogImage || article.coverImage;
  const badgeColor = article.categoryColor || "#E85D2C";
  const breadcrumbItems = [
    { label: "首頁", href: "/" },
    { label: article.category || "AI 新動態", href: "/ai-news" },
    { label: article.title },
  ];

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: article.seoTitle || article.title,
    description: seoDescription,
    image: absoluteUrl(image),
    datePublished: article.publishedAt,
    dateModified: article.updatedAt || article.publishedAt,
    author: { "@type": "Person", name: article.author },
    mainEntityOfPage: absoluteUrl(`/articles/${article.slug}`),
  };

  return (
    <div className="min-h-screen bg-white">
      <SeoHead
        title={seoTitle}
        description={seoDescription}
        path={`/articles/${article.slug}`}
        image={image}
        type="article"
        jsonLd={jsonLd}
      />

      <section className="relative bg-[#1B2A5E] h-[300px] md:h-[420px] overflow-hidden">
        <img
          src={article.coverImage}
          alt={article.title}
          className="absolute inset-0 w-full h-full object-cover opacity-50"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0A0F1E] via-[#0A0F1E]/40 to-transparent" />
        <div className="absolute bottom-0 left-0 right-0">
          <div className="max-w-[1280px] mx-auto px-4 pb-8 md:pb-12">
            <Breadcrumbs items={breadcrumbItems} className="mb-4" />
            <Link
              to="/ai-news"
              className="inline-flex items-center gap-1.5 text-sm text-white/60 hover:text-white mb-4 transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              {articleText.backToList}
            </Link>
            <div className="mb-3">
              <span
                className="text-white text-[10px] font-bold px-2.5 py-1 tracking-widest uppercase"
                style={{ backgroundColor: badgeColor }}
              >
                {article.category}
              </span>
            </div>
            <h1 className="text-2xl md:text-4xl font-black text-white leading-tight max-w-3xl">
              {article.title}
            </h1>
          </div>
        </div>
      </section>

      <section className="max-w-[1280px] mx-auto px-4 py-10 md:py-14">
        <div className="max-w-3xl mx-auto">
          <div className="flex flex-wrap items-center gap-4 text-sm text-gray-400 mb-10 pb-6 border-b border-gray-100">
            <span className="inline-flex items-center gap-1.5">
              <UserIcon className="w-4 h-4" />
              {article.author}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Calendar className="w-4 h-4" />
              {article.publishedAt}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Tag className="w-4 h-4" />
              {article.category}
            </span>
          </div>

          <RichContent html={article.content} />
        </div>
      </section>

      {related.length > 0 && (
        <section className="bg-[#F5F7FA] py-16 border-t border-gray-100">
          <div className="max-w-[1280px] mx-auto px-4">
            <h2 className="text-2xl font-black text-[#1B2A5E] mb-8 border-l-4 border-[#E85D2C] pl-4">
              {articleText.relatedTitle}
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {related.map((a) => (
                <ArticleCard key={a.id} article={a} />
              ))}
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
