import { useState, useEffect, useCallback, useMemo } from "react";
import { Link } from "react-router-dom";
import { ChevronLeft, ChevronRight } from "lucide-react";
import useEmblaCarousel from "embla-carousel-react";
import { useArticles, useVideos, useSiteContent } from "@/hooks/useContent";
import { DEFAULT_SITE_CONTENT } from "@/lib/siteContent";

function buildLatestItems(articles, videos, videoLabel, limit = 8) {
  const articleItems = articles.map((a) => ({
    id: `article-${a.id}`,
    href: `/articles/${a.slug}`,
    image: a.coverImage,
    category: a.category,
    title: a.title,
    publishedAt: a.publishedAt,
  }));
  const videoItems = videos.map((v) => ({
    id: `video-${v.id}`,
    href: `/videos/${v.slug}`,
    image: v.thumbnail,
    category: videoLabel,
    title: v.title,
    publishedAt: v.publishedAt,
  }));

  return [...articleItems, ...videoItems]
    .sort((a, b) => new Date(b.publishedAt || 0) - new Date(a.publishedAt || 0))
    .slice(0, limit);
}

function LoadingBox({ className = "h-[320px] md:h-[480px] lg:h-[500px]" }) {
  return (
    <div className={`bg-[#F5F7FA] flex items-center justify-center text-gray-400 ${className}`}>
      載入中...
    </div>
  );
}

export default function HeroSection() {
  const { data: articles = [], isLoading: articlesLoading } = useArticles();
  const { data: videos = [], isLoading: videosLoading } = useVideos();
  const { data: sc = DEFAULT_SITE_CONTENT } = useSiteContent();
  const home = sc.home;
  const videoLabel = sc.navigation?.videos || DEFAULT_SITE_CONTENT.navigation.videos;
  const featured = articles.slice(0, 3);
  const latest = useMemo(
    () => buildLatestItems(articles, videos, videoLabel),
    [articles, videos, videoLabel],
  );

  const [currentSlide, setCurrentSlide] = useState(0);
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true, align: "start" });

  const scrollPrev = useCallback(() => emblaApi?.scrollPrev(), [emblaApi]);
  const scrollNext = useCallback(() => emblaApi?.scrollNext(), [emblaApi]);

  useEffect(() => {
    if (!emblaApi) return;
    const onSelect = () => setCurrentSlide(emblaApi.selectedScrollSnap());
    emblaApi.on("select", onSelect);
    return () => emblaApi.off("select", onSelect);
  }, [emblaApi]);

  useEffect(() => {
    if (!emblaApi || featured.length === 0) return;
    const interval = setInterval(() => emblaApi.scrollNext(), 6000);
    return () => clearInterval(interval);
  }, [emblaApi, featured.length]);

  const initialLoading = (articlesLoading || videosLoading) && featured.length === 0 && latest.length === 0;
  if (initialLoading) {
    return (
      <section className="max-w-[1280px] mx-auto py-6 md:py-8 px-4">
        <LoadingBox />
      </section>
    );
  }

  if (featured.length === 0 && latest.length === 0) return null;

  const showCarousel = featured.length > 0;
  const showCarouselLoading = articlesLoading && featured.length === 0;
  const latestLoading = articlesLoading || videosLoading;

  return (
    <section className="max-w-[1280px] mx-auto py-6 md:py-8 px-4">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8">
        {(showCarousel || showCarouselLoading) && (
          <div className="lg:col-span-8">
            {showCarouselLoading ? (
              <LoadingBox />
            ) : (
              <div className="relative overflow-hidden" ref={emblaRef}>
                <div className="flex">
                  {featured.map((item) => (
                    <div key={item.id} className="flex-[0_0_100%] min-w-0">
                      <Link
                        to={`/articles/${item.slug}`}
                        className="group relative block bg-[#1B2A5E] h-[320px] md:h-[480px] lg:h-[500px] overflow-hidden"
                      >
                        <img
                          src={item.coverImage}
                          alt={item.title}
                          className="absolute inset-0 w-full h-full object-cover opacity-70 group-hover:scale-105 transition-transform duration-1000"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-[#0A0F1E] via-[#0A0F1E]/30 to-transparent" />
                        <div className="absolute bottom-0 left-0 p-6 md:p-8 w-full">
                          <span className="bg-[#E85D2C] text-white px-3 py-1 text-[10px] font-bold tracking-widest uppercase inline-block mb-3">
                            {home.featuredBadge}
                          </span>
                          <h1 className="text-2xl md:text-3xl lg:text-4xl font-black text-white mb-3 leading-tight max-w-2xl">
                            {item.title}
                          </h1>
                          <p className="text-gray-300 text-sm md:text-base line-clamp-2 max-w-xl">
                            {item.excerpt}
                          </p>
                        </div>
                      </Link>
                    </div>
                  ))}
                </div>
                <button
                  type="button"
                  onClick={scrollPrev}
                  className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 bg-white/10 backdrop-blur-sm hover:bg-white/30 flex items-center justify-center transition-colors"
                >
                  <ChevronLeft className="w-5 h-5 text-white" />
                </button>
                <button
                  type="button"
                  onClick={scrollNext}
                  className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 bg-white/10 backdrop-blur-sm hover:bg-white/30 flex items-center justify-center transition-colors"
                >
                  <ChevronRight className="w-5 h-5 text-white" />
                </button>
                <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex gap-2">
                  {featured.map((_, i) => (
                    <button
                      key={i}
                      type="button"
                      onClick={() => emblaApi?.scrollTo(i)}
                      className={`h-1 transition-all duration-300 ${
                        i === currentSlide ? "w-8 bg-[#E85D2C]" : "w-4 bg-white/40"
                      }`}
                    />
                  ))}
                </div>
              </div>
            )}
          </div>
        )}

        <div className={`flex flex-col h-auto ${showCarousel || showCarouselLoading ? "lg:col-span-4 lg:h-[500px]" : "lg:col-span-12"}`}>
          <h2 className="text-sm font-black uppercase tracking-widest text-[#1B2A5E] mb-4 flex items-center">
            <span className="w-2 h-2 bg-[#E85D2C] mr-2 animate-pulse rounded-full" />
            {home.latestTitle}
          </h2>
          <div className="flex-1 overflow-y-auto pr-2 space-y-0 custom-scrollbar">
            {latestLoading && latest.length === 0 ? (
              <p className="muted text-sm text-gray-400">載入中...</p>
            ) : (
              latest.map((item) => (
                <Link
                  key={item.id}
                  to={item.href}
                  className="group flex gap-3 py-3 border-b border-gray-100 last:border-0"
                >
                  <div className="w-16 h-12 flex-shrink-0 overflow-hidden bg-[#F5F7FA]">
                    <img
                      src={item.image}
                      alt={item.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      loading="lazy"
                    />
                  </div>
                  <div className="flex-1 min-w-0">
                    <span className="text-[10px] font-bold text-[#E85D2C] uppercase tracking-wider">
                      {item.category}
                    </span>
                    <h3 className="text-sm font-bold text-[#1B2A5E] line-clamp-2 leading-snug group-hover:text-[#E85D2C] transition-colors">
                      {item.title}
                    </h3>
                  </div>
                </Link>
              ))
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
