export const DEFAULT_ABOUT_CONTENT = {
  heroLabel: 'ABOUT US',
  heroTitle: '以 AI 為核心，\n重新定義數位媒體',
  heroDescription:
    'PRE MEDIA 未來序是 AI 驅動的數位媒體與商業應用平台。我們致力於連結最前沿的 AI 技術與商業實踐，為企業和個人提供可行的 AI 轉型路徑。',
  missionLabel: 'OUR MISSION',
  missionTitle: '讓每個企業都能駕馭 AI 的力量',
  missionParagraphs: [
    '我們相信，AI 不應只是科技巨頭的專利。透過深度的產業報導、實戰課程和落地方案，PRE MEDIA 致力於降低 AI 的應用門檻，讓每一個企業都能在 AI 時代找到自己的競爭優勢。',
    '從內容媒體到教育培訓，從技術顧問到解決方案，我們建構了完整的 AI 商業賦能生態系。',
  ],
  stats: [
    { value: '50+', label: '企業客戶' },
    { value: '200+', label: '深度報導' },
    { value: '1,000+', label: '學員受訓' },
    { value: '95%', label: '客戶滿意度' },
  ],
  valuesLabel: 'OUR VALUES',
  valuesTitle: '核心價值',
  values: [
    { icon: 'Zap', title: '前瞻洞察', description: '即時追蹤全球 AI 發展動態，提供深度產業分析與趨勢報告。' },
    { icon: 'Globe', title: '全球視野', description: '連結國際 AI 生態系，為台灣企業帶來全球化的商業視角。' },
    { icon: 'Users', title: '實戰導向', description: '每一堂課程、每一個方案都以實際商業成果為導向設計。' },
    { icon: 'Lightbulb', title: '創新驅動', description: '持續探索 AI 技術邊界，將最新技術轉化為可落地的商業應用。' },
  ],
  ctaTitle: '準備好開啟 AI 轉型之旅？',
  ctaDescription: '與 PRE MEDIA 團隊聊聊，了解如何為您的企業制定最佳 AI 策略。',
  ctaButtonText: '立即諮詢',
};

export async function getAboutContent(prisma) {
  const setting = await prisma.siteSetting.findUnique({ where: { key: 'aboutPage' } });
  if (!setting) return DEFAULT_ABOUT_CONTENT;
  try {
    return { ...DEFAULT_ABOUT_CONTENT, ...JSON.parse(setting.value) };
  } catch {
    return DEFAULT_ABOUT_CONTENT;
  }
}
