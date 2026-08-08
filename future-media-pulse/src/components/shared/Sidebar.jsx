import { useState } from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import { useArticles, useSiteContent } from "@/hooks/useContent";
import { DEFAULT_SITE_CONTENT } from "@/lib/siteContent";
import { api } from "@/api/client";
import { toast } from "@/components/ui/use-toast";

export default function Sidebar({ showPromo = true }) {
  const { data: articles = [] } = useArticles();
  const { data: sc = DEFAULT_SITE_CONTENT } = useSiteContent();
  const sidebar = sc.sidebar;
  const otherContent = articles.slice(0, 5);
  const [email, setEmail] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const handleSubscribe = async () => {
    if (!email.trim()) return;
    setSubmitting(true);
    try {
      await api.subscribeNewsletter(email.trim());
      toast({
        title: sidebar.newsletterSuccessTitle,
        description: sidebar.newsletterSuccessMessage,
      });
      setEmail("");
    } catch (err) {
      toast({ title: "訂閱失敗", description: err.message, variant: "destructive" });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <aside className="space-y-8">
      <div className="bg-[#1B2A5E] p-6 lg:p-8">
        <h3 className="text-lg font-bold text-white mb-3">{sidebar.newsletterTitle}</h3>
        <p className="text-sm text-white/60 mb-5 leading-relaxed">
          {sidebar.newsletterDescription}
        </p>
        <input
          type="email"
          placeholder={sidebar.newsletterPlaceholder}
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="w-full bg-white/10 border border-white/20 px-4 py-3 text-sm text-white placeholder:text-white/40 mb-3 focus:outline-none focus:border-[#E85D2C]"
        />
        <Button
          className="w-full bg-[#E85D2C] hover:bg-white hover:text-[#1B2A5E] font-bold rounded-none"
          onClick={handleSubscribe}
          disabled={submitting}
        >
          {submitting ? "處理中..." : sidebar.newsletterButton}
        </Button>
      </div>

      <div>
        <h3 className="text-sm font-black uppercase tracking-widest text-[#1B2A5E] mb-4 flex items-center border-l-4 border-[#E85D2C] pl-3">
          {sidebar.otherContentTitle}
        </h3>
        <div className="space-y-4">
          {otherContent.map((item) => (
            <Link
              key={item.id}
              to={`/articles/${item.slug}`}
              className="group flex gap-3 pb-4 border-b border-gray-100 last:border-0"
            >
              <div className="w-24 aspect-[16/9] flex-shrink-0 overflow-hidden bg-[#F5F7FA]">
                <img
                  src={item.coverImage}
                  alt={item.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  loading="lazy"
                />
              </div>
              <div className="flex-1 min-w-0">
                <span
                  className="text-[10px] font-bold uppercase tracking-wider"
                  style={{ color: item.categoryColor || "#E85D2C" }}
                >
                  {item.category}
                </span>
                <h4 className="text-sm font-bold text-[#1B2A5E] line-clamp-2 leading-snug group-hover:text-[#E85D2C] transition-colors mt-0.5">
                  {item.title}
                </h4>
              </div>
            </Link>
          ))}
        </div>
      </div>

      {showPromo && (
        <div className="bg-[#F5F7FA] p-6 border border-gray-100">
          <span className="text-[10px] font-bold text-[#E85D2C] tracking-widest uppercase">
            {sidebar.promoLabel}
          </span>
          <h3 className="text-lg font-bold text-[#1B2A5E] mt-2 mb-3">{sidebar.promoTitle}</h3>
          <p className="text-sm text-gray-500 mb-4 leading-relaxed">
            {sidebar.promoDescription}
          </p>
          <Link
            to={sidebar.promoHref}
            className="inline-flex items-center gap-1.5 text-sm font-bold text-[#E85D2C] hover:text-[#1B2A5E] transition-colors"
          >
            {sidebar.promoLinkText} <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      )}
    </aside>
  );
}
