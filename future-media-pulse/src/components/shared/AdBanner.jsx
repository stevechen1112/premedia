import { useAdBanner } from "@/hooks/useContent";
import { API_BASE } from "@/api/client";

function resolveImageUrl(url) {
  if (!url) return '';
  if (url.startsWith('http://') || url.startsWith('https://')) return url;
  if (url.startsWith('/')) return `${API_BASE}${url}`;
  return url;
}

export default function AdBanner() {
  const { data: banner } = useAdBanner();

  if (!banner) return null;

  return (
    <section className="w-full bg-[#F5F7FA] py-8 border-y border-gray-100">
      <div className="max-w-[1280px] mx-auto px-4">
        {banner.mode === 'image' && banner.imageUrl ? (
          banner.linkUrl ? (
            <a href={banner.linkUrl} target="_blank" rel="noreferrer" className="block">
              <img
                src={resolveImageUrl(banner.imageUrl)}
                alt="Advertisement"
                className="w-full h-[100px] md:h-[120px] object-cover"
              />
            </a>
          ) : (
            <img
              src={resolveImageUrl(banner.imageUrl)}
              alt="Advertisement"
              className="w-full h-[100px] md:h-[120px] object-cover"
            />
          )
        ) : (
          <div className="flex items-center justify-center h-[100px] md:h-[120px] bg-gradient-to-r from-gray-200 to-gray-100 text-gray-400 font-bold tracking-[0.3em] text-xs uppercase">
            {banner.title || 'ADVERTISING SPACE'}
          </div>
        )}
      </div>
    </section>
  );
}
