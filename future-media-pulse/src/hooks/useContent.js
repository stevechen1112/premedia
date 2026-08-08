import { useQuery } from '@tanstack/react-query';
import { api } from '@/api/client';
import { DEFAULT_SITE_CONTENT } from '@/lib/siteContent';

function getVideoFrontendSortDate(video) {
  return video.displayPublishedAt || video.publishedAt || '';
}

function sortVideosForFrontend(videos) {
  return [...videos].sort((a, b) => {
    const dateCompare = getVideoFrontendSortDate(b).localeCompare(getVideoFrontendSortDate(a));
    if (dateCompare !== 0) return dateCompare;
    return new Date(b.publishedAt || 0) - new Date(a.publishedAt || 0);
  });
}

export function useCategories() {
  return useQuery({
    queryKey: ['categories'],
    queryFn: async () => {
      const res = await api.getCategories();
      return res.data;
    },
  });
}

export function useArticles(categorySlug) {
  return useQuery({
    queryKey: ['articles', categorySlug],
    queryFn: async () => {
      const params = categorySlug ? { category: categorySlug } : {};
      const res = await api.getArticles(params);
      return res.data;
    },
  });
}

export function useArticle(slug) {
  return useQuery({
    queryKey: ['article', slug],
    queryFn: async () => {
      const res = await api.getArticle(slug);
      return res.data;
    },
    enabled: !!slug,
  });
}

export function useVideos() {
  return useQuery({
    queryKey: ['videos'],
    queryFn: async () => {
      const res = await api.getVideos();
      return sortVideosForFrontend(res.data);
    },
  });
}

export function useVideo(slug) {
  return useQuery({
    queryKey: ['video', slug],
    queryFn: async () => {
      const res = await api.getVideo(slug);
      return res.data;
    },
    enabled: !!slug,
  });
}

export function useCourses() {
  return useQuery({
    queryKey: ['courses'],
    queryFn: async () => {
      const res = await api.getCourses();
      return res.data;
    },
  });
}

export function useSolutions() {
  return useQuery({
    queryKey: ['solutions'],
    queryFn: async () => {
      const res = await api.getSolutions();
      return res.data;
    },
  });
}

export function useServiceTimeline() {
  return useQuery({
    queryKey: ['serviceTimeline'],
    queryFn: async () => {
      const res = await api.getServiceTimeline();
      return res.data;
    },
  });
}

export function useCourseHeroImage() {
  return useQuery({
    queryKey: ['setting', 'courseHeroImage'],
    queryFn: async () => {
      const res = await api.getSetting('courseHeroImage');
      return res.data.value;
    },
  });
}

export function useAboutContent() {
  return useQuery({
    queryKey: ['about'],
    queryFn: async () => {
      const res = await api.getAbout();
      return res.data;
    },
  });
}

export function useAdBanner() {
  return useQuery({
    queryKey: ['adBanner'],
    queryFn: async () => {
      const res = await api.getAdBanner();
      return res.data;
    },
  });
}

export function useSiteContent() {
  return useQuery({
    queryKey: ['siteContent'],
    queryFn: async () => {
      const res = await api.getSiteContent();
      return res.data;
    },
    placeholderData: DEFAULT_SITE_CONTENT,
  });
}
