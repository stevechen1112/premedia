import { Link } from "react-router-dom";
import { useSiteContent } from "@/hooks/useContent";
import { DEFAULT_SITE_CONTENT } from "@/lib/siteContent";
import premediaLogo from "@/assets/premedia-logo.png";
import premediaFooterLogo from "@/assets/premedia-footer-logo.png";

export default function Logo({ variant = "default" }) {
  const { data: sc = DEFAULT_SITE_CONTENT } = useSiteContent();
  const { siteName } = sc.brand;
  const isFooter = variant === "footer";

  return (
    <Link
      to="/"
      className={isFooter ? "inline-flex" : "inline-flex items-center"}
      aria-label={siteName}
    >
      <img
        src={isFooter ? premediaFooterLogo : premediaLogo}
        alt={`${siteName} logo`}
        className={isFooter ? "w-[260px] md:w-[320px] h-auto" : "w-[180px] sm:w-[220px] md:w-[260px] h-auto"}
      />
    </Link>
  );
}
