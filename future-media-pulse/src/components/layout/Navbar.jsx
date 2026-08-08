import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Menu, X, ChevronDown } from "lucide-react";
import Logo from "./Logo";
import ConsultationButton from "@/components/shared/ConsultationButton";
import { useAuth } from "@/lib/AuthContext";
import { useNavLinks } from "@/hooks/useNavLinks";
import { useSiteContent } from "@/hooks/useContent";
import { DEFAULT_SITE_CONTENT } from "@/lib/siteContent";

function DesktopDropdown({ item }) {
  const [open, setOpen] = useState(false);
  const location = useLocation();
  const isActive = location.pathname.startsWith(item.href);

  return (
    <div
      className="relative"
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
    >
      <Link
        to={item.href}
        className={`flex items-center gap-1 text-sm font-bold transition-colors hover:text-[#E85D2C] ${
          isActive ? "text-[#E85D2C]" : "text-[#1B2A5E]"
        }`}
      >
        {item.label}
        {item.children && <ChevronDown className="w-3.5 h-3.5" />}
      </Link>
      {item.children && open && (
        <div className="absolute top-full left-0 pt-2 z-50">
          <div className="bg-white border border-gray-100 shadow-xl min-w-[180px] py-2">
            {item.children.map((child) => (
              <Link
                key={child.href}
                to={child.href}
                className="block px-5 py-2.5 text-sm text-[#1B2A5E] hover:bg-[#F5F7FA] hover:text-[#E85D2C] font-medium transition-colors"
              >
                {child.label}
              </Link>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

export default function Navbar() {
  const navLinks = useNavLinks();
  const { data: sc = DEFAULT_SITE_CONTENT } = useSiteContent();
  const nav = sc.navigation;
  const [mobileOpen, setMobileOpen] = useState(false);
  const [expandedMobile, setExpandedMobile] = useState(null);
  const { user, logout, isLoadingAuth } = useAuth();
  const navigate = useNavigate();

  const handleLogout = async () => {
    await logout();
    navigate("/");
  };

  return (
    <header className="sticky top-0 z-50 w-full bg-white/90 backdrop-blur-md border-b border-gray-100">
      <div className="max-w-[1280px] mx-auto h-20 flex items-center justify-between px-4">
        <Logo />

        <nav className="hidden lg:flex items-center gap-8">
          {navLinks.map((item) => (
            <DesktopDropdown key={item.href} item={item} />
          ))}
          {!isLoadingAuth && (
            user ? (
              <Button
                variant="outline"
                className="rounded-none px-4 font-bold text-sm text-[#1B2A5E]"
                onClick={handleLogout}
              >
                {nav.logout}
              </Button>
            ) : (
              <Link to="/login">
                <Button variant="outline" className="rounded-none px-4 font-bold text-sm text-[#1B2A5E]">
                  {nav.login}
                </Button>
              </Link>
            )
          )}
          <ConsultationButton source="header-consult" className="bg-[#E85D2C] hover:bg-[#1B2A5E] text-white rounded-none px-6 font-bold text-sm" />
        </nav>

        <button
          className="lg:hidden p-2 text-[#1B2A5E]"
          onClick={() => setMobileOpen(!mobileOpen)}
        >
          {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {mobileOpen && (
        <div className="lg:hidden bg-white border-t border-gray-100 shadow-lg">
          <nav className="max-w-[1280px] mx-auto px-4 py-4 space-y-1">
            {navLinks.map((item) => (
              <div key={item.href}>
                <div className="flex items-center justify-between">
                  <Link
                    to={item.href}
                    className="block py-3 text-[#1B2A5E] font-bold text-base"
                    onClick={() => !item.children && setMobileOpen(false)}
                  >
                    {item.label}
                  </Link>
                  {item.children && (
                    <button
                      onClick={() =>
                        setExpandedMobile(expandedMobile === item.href ? null : item.href)
                      }
                      className="p-2"
                    >
                      <ChevronDown
                        className={`w-4 h-4 text-[#1B2A5E] transition-transform ${
                          expandedMobile === item.href ? "rotate-180" : ""
                        }`}
                      />
                    </button>
                  )}
                </div>
                {item.children && expandedMobile === item.href && (
                  <div className="pl-4 pb-2 space-y-1">
                    {item.children.map((child) => (
                      <Link
                        key={child.href}
                        to={child.href}
                        className="block py-2 text-sm text-gray-600 hover:text-[#E85D2C]"
                        onClick={() => setMobileOpen(false)}
                      >
                        {child.label}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ))}
            <div className="pt-4 space-y-2">
              {!user && (
                <Link to="/login" onClick={() => setMobileOpen(false)}>
                  <Button variant="outline" className="w-full rounded-none font-bold">
                    {nav.login}
                  </Button>
                </Link>
              )}
              <ConsultationButton source="header-consult" className="w-full bg-[#E85D2C] hover:bg-[#1B2A5E] text-white rounded-none font-bold" />
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
