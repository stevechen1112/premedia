export const DEFAULT_SITE_CONTENT = {
  brand: {
    logoPrimary: 'PREMEDIA',
    logoSecondary: '未來序',
    siteName: 'PRE MEDIA 未來序',
    footerDescription: 'AI 驅動的數位媒體與商業應用平台。\n提供最前沿的 AI 產業洞察、實戰課程與解決方案。',
    footerTagline: 'AI-Powered Digital Media Platform',
    metaTitle: 'PRE MEDIA 未來序 — AI 驅動的數位媒體平台',
    metaDescription: 'PRE MEDIA 未來序提供 AI 產業洞察、影音專欄、商業課程與解決方案，協助企業掌握 AI 轉型。',
    articleTitleSuffix: 'PRE MEDIA 未來序',
  },
  navigation: {
    aiNews: 'AI 新動態',
    videos: '影音專欄',
    solutions: '解決方案',
    courses: 'AI 課程',
    about: '關於我們',
    login: '登入',
    logout: '登出',
    consult: '立即諮詢',
  },
  footer: {
    groupAiNews: 'AI 新動態',
    groupServices: '服務',
    groupAbout: '關於',
    linkVideos: '影音專欄',
    linkCourses: 'AI 課程',
    linkSolutions: '解決方案',
    linkAbout: '關於我們',
    linkContact: '聯絡我們',
    linkPrivacy: '隱私權政策',
    fallbackAllArticles: '全部文章',
  },
  home: {
    featuredBadge: 'FEATURED',
    latestTitle: '最新內容',
    videoSectionTitle: '影音專欄',
    videoSectionLink: '查看全部',
    chatSectionTitle: 'AI 聊天',
    chatCategorySlug: 'chat',
    courseSectionTitle: 'AI 商業運用課程',
    courseSectionLink: '探索所有課程',
    solutionSectionTitle: '解決方案',
    sectionLinkText: '查看全部',
  },
  coursesPage: {
    heroLabel: 'PRE MEDIA ACADEMY',
    heroTitle: 'AI 商業運用課程教導',
    heroDescription: '從策略規劃到實戰應用，全方位掌握 AI 商業運用的核心技能，為企業創造可量化的價值。',
    heroImageAlt: 'AI 商業運用課程',
    curriculumLabel: 'CURRICULUM',
    curriculumTitle: '三大核心模組',
    modulePrefix: '模組',
    servicesLabel: 'SERVICES',
    servicesTitle: '我們的服務',
    servicesDescription: 'PRE MEDIA 提供多元化的 AI 教育與顧問服務，協助企業在 AI 時代建立核心競爭力。',
  },
  videosPage: {
    heroLabel: 'VIDEO COLUMN',
    heroTitle: '影音專欄',
    metaDescription:
      'PRE MEDIA 影音專欄以短影音與專題影音，快速掌握 AI 產業動態、工具更新與企業導入重點。',
    backToList: '返回影音專欄',
    notFoundTitle: '找不到此影音',
    noVideoUrl: '尚未設定影片連結',
  },
  solutionsPage: {
    listHeroLabel: 'SOLUTIONS',
    listHeroTitle: '解決方案',
    metaDescription:
      '探索 PRE MEDIA 的 AI 商業解決方案，協助企業導入 AI Agent、自動化流程與可落地的數位轉型路徑。',
    detailHeroLabel: 'SOLUTION',
    featuresTitle: '核心功能',
  },
  aiNewsPage: {
    allTitle: 'AI 新動態',
    allLabel: 'ALL CATEGORIES',
    metaDescription:
      '追蹤最新 AI 產業動態、模型更新與企業應用洞察，掌握 AI Agent、LLM 與商業落地趨勢。',
  },
  sidebar: {
    newsletterTitle: '訂閱 AI 趨勢',
    newsletterDescription: '獲取最新的 AI 商業洞察與技術應用。',
    newsletterPlaceholder: '您的電子郵件',
    newsletterButton: '立即訂閱',
    newsletterSuccessTitle: '訂閱成功',
    newsletterSuccessMessage: '感謝您訂閱 PRE MEDIA AI 趨勢。',
    otherContentTitle: '其他內容',
    promoLabel: '推薦課程',
    promoTitle: 'AI 商業運用課程',
    promoDescription: '從策略到實戰，掌握 AI 商業應用的關鍵技能。',
    promoLinkText: '查看課程',
    promoHref: '/courses',
  },
  cards: {
    courseLinkText: '了解更多',
    solutionLinkText: '深入了解',
  },
  article: {
    backToList: '返回列表',
    relatedTitle: '相關推薦',
    notFoundTitle: '找不到此文章',
    notFoundLink: '返回首頁',
  },
};

export async function getSiteContent(prisma) {
  const setting = await prisma.siteSetting.findUnique({ where: { key: 'siteContent' } });
  if (!setting) return deepMerge(DEFAULT_SITE_CONTENT, {});
  try {
    return deepMerge(DEFAULT_SITE_CONTENT, JSON.parse(setting.value));
  } catch {
    return DEFAULT_SITE_CONTENT;
  }
}

function deepMerge(base, patch) {
  if (!patch || typeof patch !== 'object') return base;
  const out = { ...base };
  for (const key of Object.keys(patch)) {
    if (patch[key] && typeof patch[key] === 'object' && !Array.isArray(patch[key]) && base[key]) {
      out[key] = deepMerge(base[key], patch[key]);
    } else if (patch[key] !== undefined) {
      out[key] = patch[key];
    }
  }
  return out;
}

export { deepMerge };
