import VideoCard from "@/components/cards/VideoCard";
import Sidebar from "@/components/shared/Sidebar";
import SeoHead from "@/components/shared/SeoHead";
import { useVideos, useSiteContent } from "@/hooks/useContent";
import { DEFAULT_SITE_CONTENT } from "@/lib/siteContent";

export default function Videos() {
  const { data: videos = [], isLoading, isError } = useVideos();
  const { data: sc = DEFAULT_SITE_CONTENT } = useSiteContent();
  const page = sc.videosPage;
  const brand = sc.brand;

  return (
    <div className="min-h-screen bg-white">
      <SeoHead
        title={`${page.heroTitle} | ${brand.siteName}`}
        description={page.metaDescription || brand.metaDescription}
        path="/videos"
      />
      <section className="bg-[#1B2A5E] py-12 md:py-16">
        <div className="max-w-[1280px] mx-auto px-4">
          <span className="text-[10px] font-bold text-[#E85D2C] tracking-[0.3em] uppercase block mb-3">
            {page.heroLabel}
          </span>
          <h1 className="text-3xl md:text-4xl font-black text-white">{page.heroTitle}</h1>
        </div>
      </section>

      <section className="max-w-[1280px] mx-auto px-4 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
          <div className="lg:col-span-8">
            {isLoading && <p className="text-gray-400 text-center py-20">載入中...</p>}
            {isError && <p className="text-red-500 text-center py-20">無法載入影音內容</p>}
            {!isLoading && !isError && (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {videos.map((video) => (
                  <VideoCard key={video.id} video={video} />
                ))}
              </div>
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
