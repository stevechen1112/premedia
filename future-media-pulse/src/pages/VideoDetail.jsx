import { Link, useParams } from 'react-router-dom';
import { Eye, ArrowLeft } from 'lucide-react';
import { useVideo, useSiteContent } from '@/hooks/useContent';
import { DEFAULT_SITE_CONTENT } from '@/lib/siteContent';
import { getVideoEmbedUrl } from '@/lib/video';

export default function VideoDetail() {
  const { slug } = useParams();
  const { data: video, isLoading, isError } = useVideo(slug);
  const { data: sc = DEFAULT_SITE_CONTENT } = useSiteContent();
  const page = sc.videosPage;
  const embedUrl = getVideoEmbedUrl(video?.videoUrl);

  if (isLoading) {
    return <div className="min-h-screen bg-white flex items-center justify-center text-gray-400">載入中...</div>;
  }

  if (isError || !video) {
    return (
      <div className="min-h-screen bg-white flex flex-col items-center justify-center gap-4 text-gray-500">
        <p>{page.notFoundTitle}</p>
        <Link to="/videos" className="text-[#E85D2C] font-bold">{page.backToList}</Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white">
      <section className="bg-[#1B2A5E] py-8">
        <div className="max-w-[1280px] mx-auto px-4">
          <Link to="/videos" className="inline-flex items-center gap-2 text-white/70 hover:text-white text-sm mb-4">
            <ArrowLeft className="w-4 h-4" /> {page.backToList}
          </Link>
          <h1 className="text-2xl md:text-3xl font-black text-white">{video.title}</h1>
          <div className="flex items-center gap-4 mt-3 text-sm text-white/60">
            <span className="flex items-center gap-1"><Eye className="w-4 h-4" />{video.views.toLocaleString()}</span>
            <span>{video.duration}</span>
            <span>{video.publishedAt}</span>
          </div>
        </div>
      </section>

      <section className="max-w-[1280px] mx-auto px-4 py-10">
        {embedUrl ? (
          <div className="aspect-video bg-black">
            <iframe
              src={embedUrl}
              title={video.title}
              className="w-full h-full"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />
          </div>
        ) : (
          <div className="aspect-video bg-[#0A0F1E] flex items-center justify-center text-white/60">
            {page.noVideoUrl}
          </div>
        )}
      </section>
    </div>
  );
}
