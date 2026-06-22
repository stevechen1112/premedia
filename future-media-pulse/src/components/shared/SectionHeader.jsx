import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";

export default function SectionHeader({ title, href, linkText = "查看全部" }) {
  return (
    <div className="flex justify-between items-end mb-8 border-l-4 border-[#E85D2C] pl-4">
      <h2 className="text-2xl md:text-3xl font-black text-[#1B2A5E]">{title}</h2>
      {href && (
        <Link
          to={href}
          className="flex items-center gap-1 text-sm font-bold text-[#E85D2C] hover:text-[#1B2A5E] transition-colors"
        >
          {linkText} <ArrowRight className="w-4 h-4" />
        </Link>
      )}
    </div>
  );
}