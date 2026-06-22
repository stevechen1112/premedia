import { Link } from "react-router-dom";
import { ArrowRight, Check } from "lucide-react";
import { useSiteContent } from "@/hooks/useContent";
import { DEFAULT_SITE_CONTENT } from "@/lib/siteContent";

export default function SolutionCard({ solution }) {
  const { data: sc = DEFAULT_SITE_CONTENT } = useSiteContent();
  const linkText = sc.cards.solutionLinkText;

  return (
    <Link
      to={`/solutions/${solution.slug}`}
      className="group block bg-white border border-gray-100 overflow-hidden hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1"
    >
      <div className="relative aspect-[16/9] overflow-hidden bg-[#1B2A5E]">
        <img
          src={solution.image}
          alt={solution.title}
          className="w-full h-full object-cover opacity-80 transition-transform duration-500 group-hover:scale-105"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#1B2A5E]/80 to-transparent" />
        <div className="absolute bottom-6 left-6">
          <h3 className="text-3xl font-black text-white mb-1">{solution.title}</h3>
          <p className="text-white/70 text-sm">{solution.subtitle}</p>
        </div>
      </div>
      <div className="p-6">
        <p className="text-sm text-gray-600 leading-relaxed mb-4 line-clamp-2">
          {solution.description}
        </p>
        <div className="flex flex-wrap gap-3 mb-4">
          {solution.features.slice(0, 3).map((f) => (
            <span key={f} className="inline-flex items-center gap-1 text-xs text-[#1B2A5E] font-medium">
              <Check className="w-3.5 h-3.5 text-[#E85D2C]" />
              {f}
            </span>
          ))}
        </div>
        <span className="inline-flex items-center gap-1.5 text-sm font-bold text-[#E85D2C] group-hover:text-[#1B2A5E] transition-colors">
          {linkText} <ArrowRight className="w-4 h-4" />
        </span>
      </div>
    </Link>
  );
}
