import { useParams } from 'react-router-dom';
import { useCategories, useSiteContent } from '@/hooks/useContent';
import { DEFAULT_SITE_CONTENT } from '@/lib/siteContent';

export function useAiNewsRouteConfig() {
  const { categorySlug } = useParams();
  const { data: categories = [] } = useCategories();
  const { data: sc = DEFAULT_SITE_CONTENT } = useSiteContent();
  const page = sc.aiNewsPage;

  if (!categorySlug) {
    return { categorySlug: null, title: page.allTitle, label: page.allLabel };
  }

  const category = categories.find((c) => c.slug === categorySlug);
  return {
    categorySlug,
    title: category?.name || categorySlug,
    label: category?.name?.toUpperCase() || categorySlug.toUpperCase(),
  };
}
