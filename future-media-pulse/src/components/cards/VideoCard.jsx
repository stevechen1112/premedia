import { Link } from "react-router-dom";
import { Play, Eye } from "lucide-react";

export default function VideoCard({ video }) {
  return (
    <Link
      to={`/videos/${video.slug}`}
      className="group block bg-white border border-gray-100 overflow-hidden hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1"
    >
      <div className="relative aspect-[16/9] overflow-hidden bg-[#0A0F1E]">
        <img
          src={video.thumbnail}
          alt={video.title}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105 opacity-90"
          loading="lazy"
        />
        {/* Play Overlay */}
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="w-14 h-14 rounded-full bg-[#E85D2C]/90 flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
            <Play className="w-6 h-6 text-white ml-0.5" fill="white" />
          </div>
        </div>
        {/* Duration */}
        <div className="absolute bottom-2 right-2 bg-black/70 text-white text-xs px-2 py-0.5 font-mono">
          {video.duration}
        </div>
      </div>
      <div className="p-4">
        <h3 className="text-sm font-bold text-[#1B2A5E] leading-snug group-hover:text-[#E85D2C] transition-colors line-clamp-2 mb-2">
          {video.title}
        </h3>
        <div className="flex items-center gap-3 text-xs text-gray-400">
          <span className="flex items-center gap-1">
            <Eye className="w-3.5 h-3.5" />
            {video.views.toLocaleString()}
          </span>
          <span>{video.displayPublishedAt || video.publishedAt}</span>
        </div>
      </div>
    </Link>
  );
}
