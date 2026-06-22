import VideoCard from "@/components/cards/VideoCard";
import SectionHeader from "@/components/shared/SectionHeader";
import { useVideos, useSiteContent } from "@/hooks/useContent";
import { DEFAULT_SITE_CONTENT } from "@/lib/siteContent";

export default function VideoSection() {
  const { data: videos = [] } = useVideos();
  const { data: sc = DEFAULT_SITE_CONTENT } = useSiteContent();
  const home = sc.home;

  return (
    <div>
      <SectionHeader
        title={home.videoSectionTitle}
        href="/videos"
        linkText={home.videoSectionLink}
      />
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        {videos.slice(0, 4).map((video) => (
          <VideoCard key={video.id} video={video} />
        ))}
      </div>
    </div>
  );
}
