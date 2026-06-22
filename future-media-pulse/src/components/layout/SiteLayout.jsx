import { Outlet } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import Navbar from "./Navbar";
import Footer from "./Footer";
import { useSiteContent } from "@/hooks/useContent";
import { DEFAULT_SITE_CONTENT } from "@/lib/siteContent";

export default function SiteLayout() {
  const { data: sc = DEFAULT_SITE_CONTENT } = useSiteContent();

  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Helmet>
        <title>{sc.brand.metaTitle}</title>
        <meta name="description" content={sc.brand.metaDescription} />
        <meta property="og:title" content={sc.brand.metaTitle} />
        <meta property="og:description" content={sc.brand.metaDescription} />
      </Helmet>
      <Navbar />
      <main className="flex-1">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}
