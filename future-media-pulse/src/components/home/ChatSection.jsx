import ArticleCard from "@/components/cards/ArticleCard";
import SectionHeader from "@/components/shared/SectionHeader";
import { useArticles, useSiteContent } from "@/hooks/useContent";
import { DEFAULT_SITE_CONTENT } from "@/lib/siteContent";

export default function ChatSection() {
  const { data: sc = DEFAULT_SITE_CONTENT } = useSiteContent();
  const home = sc.home;
  const { data: articles = [] } = useArticles(home.chatCategorySlug);
  const chatArticles = articles.slice(0, 3);

  if (chatArticles.length === 0) return null;

  return (
    <div>
      <SectionHeader
        title={home.chatSectionTitle}
        href={`/ai-news/${home.chatCategorySlug}`}
        linkText={home.sectionLinkText}
      />
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {chatArticles.map((article) => (
          <ArticleCard key={article.id} article={article} />
        ))}
      </div>
    </div>
  );
}
