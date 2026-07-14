import { Outlet } from "react-router-dom";
import Navbar from "./Navbar";
import Footer from "./Footer";
import { useSiteContent } from "@/hooks/useContent";
import { DEFAULT_SITE_CONTENT } from "@/lib/siteContent";
import SeoHead from "@/components/shared/SeoHead";

export default function SiteLayout() {
  const { data: sc = DEFAULT_SITE_CONTENT } = useSiteContent();

  return (
    <div className="min-h-screen flex flex-col bg-white">
      <SeoHead
        title={sc.brand.metaTitle}
        description={sc.brand.metaDescription}
        path="/"
      />
      <Navbar />
      <main className="flex-1">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}
