import { Link } from "react-router-dom";

export default function ArticleCard({ article }) {
  const badgeColor = article.categoryColor || "#E85D2C";

  return (
    <Link
      to={`/articles/${article.slug}`}
      className="group block bg-white border border-gray-100 overflow-hidden hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1"
    >
      <div className="relative aspect-[16/9] overflow-hidden bg-[#F5F7FA]">
        <img
          src={article.coverImage}
          alt={article.title}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
          loading="lazy"
        />
        <div className="absolute top-3 left-3">
          <span
            className="text-white text-[10px] font-bold px-2.5 py-1 tracking-widest uppercase"
            style={{ backgroundColor: badgeColor }}
          >
            {article.category}
          </span>
        </div>
      </div>
      <div className="p-5">
        <h3 className="text-lg font-bold text-[#1B2A5E] mb-2 leading-snug group-hover:text-[#E85D2C] transition-colors line-clamp-2">
          {article.title}
        </h3>
        <p className="text-gray-500 text-sm line-clamp-2 mb-3 leading-relaxed">
          {article.excerpt}
        </p>
        <div className="flex items-center text-xs text-gray-400 font-medium">
          <span>{article.author}</span>
          <span className="mx-2">•</span>
          <span>{article.publishedAt}</span>
        </div>
      </div>
    </Link>
  );
}
