import { Link } from "react-router-dom";
import { useSiteContent } from "@/hooks/useContent";
import { DEFAULT_SITE_CONTENT } from "@/lib/siteContent";

export default function Logo({ variant = "default" }) {
  const { data: sc = DEFAULT_SITE_CONTENT } = useSiteContent();
  const { logoPrimary, logoSecondary } = sc.brand;
  const prefix = logoPrimary.slice(0, 3);
  const suffix = logoPrimary.slice(3);

  const isFooter = variant === "footer";

  return (
    <Link to="/" className="flex items-center gap-2">
      <span
        className={`text-2xl font-black tracking-tighter ${
          isFooter ? "text-white" : "text-[#1B2A5E]"
        }`}
      >
        {prefix}
        <span className="text-[#E85D2C]">{suffix}</span>
      </span>
      <span
        className={`border-l pl-2 text-sm font-bold hidden sm:block ${
          isFooter ? "border-white/30 text-white/80" : "border-gray-300 text-[#1B2A5E]"
        }`}
      >
        {logoSecondary}
      </span>
    </Link>
  );
}
