import { Link } from "react-router-dom";
import Logo from "./Logo";
import { useFooterLinks } from "@/hooks/useNavLinks";
import { useSiteContent } from "@/hooks/useContent";
import { DEFAULT_SITE_CONTENT } from "@/lib/siteContent";

export default function Footer() {
  const footerLinks = useFooterLinks();
  const { data: sc = DEFAULT_SITE_CONTENT } = useSiteContent();
  const { brand } = sc;

  return (
    <footer className="bg-[#1B2A5E] text-white">
      <div className="max-w-[1280px] mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          <div>
            <div className="mb-6">
              <Logo variant="footer" />
            </div>
            <p className="text-white/60 text-sm leading-relaxed whitespace-pre-line">
              {brand.footerDescription}
            </p>
          </div>

          {footerLinks.map((group) => (
            <div key={group.title}>
              <h4 className="font-bold text-sm tracking-wider uppercase mb-4 text-white/90">
                {group.title}
              </h4>
              <ul className="space-y-3">
                {group.links.map((link) => (
                  <li key={`${group.title}-${link.href}-${link.label}`}>
                    <Link
                      to={link.href}
                      className="text-sm text-white/50 hover:text-[#E85D2C] transition-colors"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="border-t border-white/10 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-xs text-white/40">
            © {new Date().getFullYear()} {brand.siteName}. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            <span className="text-xs text-white/40">{brand.footerTagline}</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
