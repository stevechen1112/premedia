import { Link, useParams } from 'react-router-dom';
import { Eye, ArrowLeft } from 'lucide-react';
import { useVideo, useSiteContent } from '@/hooks/useContent';
import { DEFAULT_SITE_CONTENT } from '@/lib/siteContent';
import { getVideoEmbedUrl } from '@/lib/video';
import SeoHead from '@/components/shared/SeoHead';
import Breadcrumbs from '@/components/shared/Breadcrumbs';
import { absoluteUrl } from '@/lib/absoluteUrl';

export default function VideoDetail() {
  const { slug } = useParams();
  const { data: video, isLoading, isError } = useVideo(slug);
  const { data: sc = DEFAULT_SITE_CONTENT } = useSiteContent();
  const page = sc.videosPage;
  const brand = sc.brand;
  const embedUrl = getVideoEmbedUrl(video?.videoUrl);

  if (isLoading) {
    return <div className="min-h-screen bg-white flex items-center justify-center text-gray-400">載入中...</div>;
  }

  if (isError || !video) {
    return (
      <div className="min-h-screen bg-white flex flex-col items-center justify-center gap-4 text-gray-500">
        <SeoHead
          title={`${page.notFoundTitle} | ${brand.siteName}`}
          description={page.notFoundTitle}
          path={`/videos/${slug}`}
          noindex
        />
        <p>{page.notFoundTitle}</p>
        <Link to="/videos" className="text-[#E85D2C] font-bold">{page.backToList}</Link>
      </div>
    );
  }

  const title = `${video.seoTitle || video.title} | ${brand.siteName}`;
  const description = video.seoDescription || video.title;
  const image = video.ogImage || video.thumbnail;

  return (
    <div className="min-h-screen bg-white">
      <SeoHead
        title={title}
        description={description}
        path={`/videos/${video.slug}`}
        image={image}
        type="video.other"
        jsonLd={{
          '@context': 'https://schema.org',
          '@type': 'VideoObject',
          name: video.seoTitle || video.title,
          description,
          thumbnailUrl: absoluteUrl(image),
          uploadDate: video.publishedAt,
          contentUrl: video.videoUrl,
        }}
      />
      <section className="bg-[#1B2A5E] py-8">
        <div className="max-w-[1280px] mx-auto px-4">
          <Breadcrumbs
            className="mb-4"
            items={[
              { label: '首頁', href: '/' },
              { label: page.heroTitle || '影音專欄', href: '/videos' },
              { label: video.title },
            ]}
          />
          <Link to="/videos" className="inline-flex items-center gap-2 text-white/70 hover:text-white text-sm mb-4">
            <ArrowLeft className="w-4 h-4" /> {page.backToList}
          </Link>
          <h1 className="text-2xl md:text-3xl font-black text-white">{video.title}</h1>
          <div className="flex items-center gap-4 mt-3 text-sm text-white/60">
            <span className="flex items-center gap-1"><Eye className="w-4 h-4" />{video.views.toLocaleString()}</span>
            <span>{video.duration}</span>
            <span>{video.displayPublishedAt || video.publishedAt}</span>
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
