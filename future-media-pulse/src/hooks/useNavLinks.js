import { useMemo } from "react";
import { useCategories, useSolutions, useSiteContent } from "@/hooks/useContent";
import { DEFAULT_SITE_CONTENT } from "@/lib/siteContent";

export function useNavLinks() {
  const { data: categories = [] } = useCategories();
  const { data: solutions = [] } = useSolutions();
  const { data: sc = DEFAULT_SITE_CONTENT } = useSiteContent();
  const nav = sc.navigation;

  return useMemo(() => {
    const categoryChildren = categories
      .filter((c) => c.slug !== "ai-news")
      .sort((a, b) => a.sortOrder - b.sortOrder)
      .map((c) => ({ label: c.name, href: `/ai-news/${c.slug}` }));

    const solutionChildren = solutions.map((s) => ({
      label: s.title,
      href: `/solutions/${s.slug}`,
    }));

    return [
      {
        label: nav.aiNews,
        href: "/ai-news",
        children: categoryChildren.length > 0 ? categoryChildren : undefined,
      },
      { label: nav.videos, href: "/videos" },
      {
        label: nav.solutions,
        href: "/solutions",
        children: solutionChildren.length > 0 ? solutionChildren : undefined,
      },
      { label: nav.courses, href: "/courses" },
      { label: nav.about, href: "/about" },
    ];
  }, [categories, solutions, nav]);
}

export function useFooterLinks() {
  const { data: categories = [] } = useCategories();
  const { data: sc = DEFAULT_SITE_CONTENT } = useSiteContent();
  const footer = sc.footer;

  return useMemo(() => {
    const aiNewsLinks = categories
      .filter((c) => c.slug !== "ai-news")
      .sort((a, b) => a.sortOrder - b.sortOrder)
      .map((c) => ({ label: c.name, href: `/ai-news/${c.slug}` }));

    return [
      {
        title: footer.groupAiNews,
        links:
          aiNewsLinks.length > 0
            ? aiNewsLinks
            : [{ label: footer.fallbackAllArticles, href: "/ai-news" }],
      },
      {
        title: footer.groupServices,
        links: [
          { label: footer.linkVideos, href: "/videos" },
          { label: footer.linkCourses, href: "/courses" },
          { label: footer.linkSolutions, href: "/solutions" },
        ],
      },
      {
        title: footer.groupAbout,
        links: [
          { label: footer.linkAbout, href: "/about" },
          { label: footer.linkContact, href: "/about" },
          { label: footer.linkPrivacy, href: "/about" },
        ],
      },
    ];
  }, [categories, footer]);
}
