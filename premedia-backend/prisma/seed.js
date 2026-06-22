import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcryptjs';
import 'dotenv/config';
import { DEFAULT_SITE_CONTENT } from '../src/lib/siteContent.js';
import { DEFAULT_ABOUT_CONTENT } from '../src/lib/about.js';
import { DEFAULT_AD_BANNER } from '../src/lib/adBanner.js';

const prisma = new PrismaClient();

const IMG_HERO_1 = 'https://media.base44.com/images/public/6a2f7323f73aa7ad19299232/31875f1c6_generated_c222eaab.png';
const IMG_HERO_2 = 'https://media.base44.com/images/public/6a2f7323f73aa7ad19299232/56de2fff1_generated_9564bf04.png';
const IMG_ARTICLE_1 = 'https://media.base44.com/images/public/6a2f7323f73aa7ad19299232/3db876f49_generated_90d00daa.png';
const IMG_CHAT = 'https://media.base44.com/images/public/6a2f7323f73aa7ad19299232/5d4f1753d_generated_649d4600.png';
const IMG_IMAGE = 'https://media.base44.com/images/public/6a2f7323f73aa7ad19299232/364fd58e2_generated_84e1d332.png';
const IMG_INDUSTRY = 'https://media.base44.com/images/public/6a2f7323f73aa7ad19299232/0a583cb36_generated_d6f85d04.png';
const IMG_VIDEO = 'https://media.base44.com/images/public/6a2f7323f73aa7ad19299232/0e9d66f19_generated_a10031bc.png';
const IMG_COURSE_HERO = 'https://media.base44.com/images/public/6a2f7323f73aa7ad19299232/6ca273c88_generated_06f501b9.png';
const IMG_COURSE_1 = 'https://media.base44.com/images/public/6a2f7323f73aa7ad19299232/c494f73bf_generated_ae96a7a1.png';
const IMG_COURSE_2 = 'https://media.base44.com/images/public/6a2f7323f73aa7ad19299232/4dd42f77e_generated_0e2a736a.png';
const IMG_COURSE_3 = 'https://media.base44.com/images/public/6a2f7323f73aa7ad19299232/6989d7568_generated_a7183135.png';
const IMG_WEB123 = 'https://media.base44.com/images/public/6a2f7323f73aa7ad19299232/936e2f876_generated_8d5d979e.png';
const IMG_KACHU = 'https://media.base44.com/images/public/6a2f7323f73aa7ad19299232/b1749f563_generated_2b5a4ff7.png';

const categories = [
  { slug: 'ai-news', name: 'AI 新動態', sortOrder: 1, accentColor: '#E85D2C' },
  { slug: 'chat', name: 'AI 聊天', sortOrder: 2, accentColor: '#1B2A5E' },
  { slug: 'image', name: 'AI 繪圖', sortOrder: 3, accentColor: '#059669' },
  { slug: 'industry', name: '產業洞察', sortOrder: 4, accentColor: '#7C3AED' },
];

const articles = [
  { slug: 'ai-transforms-enterprise-2025', category: 'AI 新動態', title: 'AI 如何在 2025 年重塑企業決策流程', excerpt: '從數據分析到策略規劃，人工智慧正以前所未有的速度改變企業的營運模式與競爭格局。深入了解最新的 AI 商業應用趨勢。', content: '## AI 企業轉型浪潮\n\n2025 年，人工智慧已經從實驗室走入企業核心決策。從供應鏈優化到客戶體驗個性化，AI 正在重新定義商業的每一個環節。\n\n### 關鍵趨勢\n\n1. **自動化決策系統** — 企業導入 AI 驅動的決策引擎，將人為誤差降至最低\n2. **預測性分析** — 利用機器學習模型預測市場變化\n3. **個性化體驗** — AI 驅動的推薦系統提升客戶滿意度\n\n### 產業影響\n\n金融、醫療、製造業率先導入 AI 技術，平均營運效率提升 35%。', coverImage: IMG_HERO_1, publishedAt: '2025-01-15', author: 'PRE MEDIA 編輯部' },
  { slug: 'chatgpt-enterprise-guide', category: 'AI 聊天', title: 'ChatGPT 企業版完整指南：從導入到最佳化', excerpt: '企業如何善用 ChatGPT 提升工作效率？本文從架構設計到實際應用，提供完整的導入策略與最佳實踐。', content: '## ChatGPT 企業導入全攻略\n\n隨著生成式 AI 的快速發展，ChatGPT 已成為企業提升效率的關鍵工具。\n\n### 導入步驟\n\n1. 需求評估與目標設定\n2. 安全與合規性審查\n3. 試點計畫執行\n4. 全面部署與培訓\n\n### 最佳實踐\n\n- 建立清晰的使用政策\n- 持續監控與優化\n- 員工培訓與文化轉型', coverImage: IMG_CHAT, publishedAt: '2025-01-12', author: '張明哲' },
  { slug: 'midjourney-v7-creative-revolution', category: 'AI 繪圖', title: 'Midjourney V7：AI 視覺創作的下一個里程碑', excerpt: '最新版本帶來革命性的圖像生成能力，從品牌設計到產品原型，重新定義視覺創意的邊界。', content: '## Midjourney V7 深度評測\n\nMidjourney V7 在圖像品質、風格控制和速度方面都有顯著提升。\n\n### 核心升級\n\n- 超高解析度輸出（最高 16K）\n- 精確的風格遷移控制\n- 即時互動式編輯功能\n\n### 商業應用場景\n\n品牌設計、廣告創意、產品概念圖、建築視覺化。', coverImage: IMG_IMAGE, publishedAt: '2025-01-10', author: '李佳蓉' },
  { slug: 'ai-semiconductor-industry-outlook', category: '產業洞察', title: '半導體產業 AI 化：台灣的機遇與挑戰', excerpt: 'AI 晶片需求爆發，台灣半導體產業如何在全球 AI 競賽中保持領先？深度分析產業鏈的轉型策略。', content: '## 台灣半導體 × AI 的黃金交叉\n\n全球 AI 晶片市場預估在 2025 年達到 800 億美元規模。\n\n### 台灣優勢\n\n1. 先進製程技術領先\n2. 完整的半導體供應鏈\n3. 豐富的人才儲備\n\n### 挑戰與對策\n\n- 地緣政治風險管理\n- 人才培育與留任\n- 研發投資持續加碼', coverImage: IMG_INDUSTRY, publishedAt: '2025-01-08', author: '王建興' },
  { slug: 'llm-fine-tuning-business', category: 'AI 聊天', title: '大型語言模型微調：企業專屬 AI 的打造之道', excerpt: '如何將通用 LLM 轉化為企業專屬的智慧助手？深入解析微調技術與實際案例。', content: '## 企業 LLM 微調實戰\n\n通用大型語言模型雖然強大，但企業需要更精準的專業知識回應。\n\n### 微調方法論\n\n- LoRA 輕量化微調\n- RLHF 人類反饋學習\n- 領域知識注入\n\n### 成功案例\n\n某金融機構透過微調，將客服回應準確率提升至 95%。', coverImage: IMG_HERO_2, publishedAt: '2025-01-05', author: '陳思妤' },
  { slug: 'stable-diffusion-commercial-use', category: 'AI 繪圖', title: 'Stable Diffusion 商業授權與應用完全指南', excerpt: '開源 AI 繪圖工具的商業使用權限、法律考量與實際應用場景深度解析。', content: '## Stable Diffusion 商業應用\n\n開源模型在商業使用上有其獨特的優勢與限制。\n\n### 授權模式\n\n了解 CreativeML Open RAIL-M 授權的商業使用條款。\n\n### 應用案例\n\n電商產品圖、社群媒體內容、品牌視覺系統。', coverImage: IMG_IMAGE, publishedAt: '2025-01-03', author: 'PRE MEDIA 編輯部' },
  { slug: 'ai-healthcare-diagnosis', category: '產業洞察', title: 'AI 醫療診斷：精準醫療的未來已來', excerpt: '人工智慧在醫療影像判讀、基因分析和藥物開發上的突破性進展，正在改寫醫療產業的遊戲規則。', content: '## AI 驅動的醫療革命\n\n醫療 AI 市場規模預估 2025 年達到 450 億美元。\n\n### 核心應用\n\n1. 醫療影像 AI 判讀\n2. 基因體分析與精準用藥\n3. AI 輔助藥物發現\n\n### 台灣發展現況\n\n多家醫院已導入 AI 輔助診斷系統，顯著提升診斷效率。', coverImage: IMG_INDUSTRY, publishedAt: '2024-12-28', author: '林雅文' },
  { slug: 'prompt-engineering-masterclass', category: 'AI 聊天', title: 'Prompt Engineering 大師班：讓 AI 為你工作', excerpt: '掌握提示工程的核心技巧，從基礎框架到進階策略，全面提升 AI 對話品質與產出效率。', content: '## 提示工程的藝術與科學\n\n好的提示是 AI 產出優質內容的關鍵。\n\n### 核心框架\n\n- CRISPE 框架\n- Chain-of-Thought 思維鏈\n- Few-shot Learning 範例學習\n\n### 進階技巧\n\n角色設定、情境限定、輸出格式控制。', coverImage: IMG_CHAT, publishedAt: '2024-12-25', author: '張明哲' },
  { slug: 'ai-fintech-revolution', category: 'AI 新動態', title: '金融科技 × AI：智慧投資與風控新紀元', excerpt: 'AI 正在徹底改變金融服務業，從智能投顧到詐欺偵測，探索金融科技的 AI 驅動轉型。', content: '## AI 金融科技浪潮\n\n金融業是 AI 應用最成熟的產業之一。\n\n### 關鍵應用\n\n1. 智能投資組合管理\n2. 即時風險評估\n3. 反洗錢與詐欺偵測\n\n### 市場展望\n\nAI 金融科技市場預估 2026 年達到 610 億美元。', coverImage: IMG_ARTICLE_1, publishedAt: '2024-12-22', author: '王建興' },
  { slug: 'generative-ai-content-strategy', category: 'AI 新動態', title: '生成式 AI 內容策略：品牌傳播的新典範', excerpt: '如何在保持品牌一致性的同時，運用生成式 AI 大幅提升內容產出效率與創意品質。', content: '## 生成式 AI 內容革命\n\n品牌內容的生產方式正在經歷根本性的變革。\n\n### 策略框架\n\n1. AI 內容矩陣規劃\n2. 品牌語調控制\n3. 多平台內容自動化\n\n### 成效指標\n\n內容產出效率提升 5 倍，同時維持品牌一致性。', coverImage: IMG_HERO_2, publishedAt: '2024-12-20', author: '李佳蓉' },
  { slug: 'ai-edge-computing-iot', category: '產業洞察', title: '邊緣 AI 與物聯網：智慧製造的核心引擎', excerpt: '當 AI 從雲端走向邊緣，物聯網設備獲得即時智慧決策能力，開啟智慧製造的新篇章。', content: '## 邊緣 AI 的崛起\n\n邊緣計算讓 AI 推論在設備端即時完成。\n\n### 技術優勢\n\n- 超低延遲響應\n- 數據隱私保護\n- 離線運算能力\n\n### 製造業應用\n\n品質檢測、預測性維護、自動化流程優化。', coverImage: IMG_INDUSTRY, publishedAt: '2024-12-18', author: '陳思妤' },
  { slug: 'dall-e-vs-midjourney-comparison', category: 'AI 繪圖', title: 'DALL·E 3 vs Midjourney V7：AI 繪圖工具終極對決', excerpt: '兩大 AI 繪圖平台的深度比較，從圖像品質、風格多樣性到商業應用場景的全面評測。', content: '## AI 繪圖工具大比拼\n\n選擇適合你需求的 AI 繪圖工具。\n\n### 評測維度\n\n1. 圖像品質與真實感\n2. 風格控制精確度\n3. 速度與成本效益\n4. API 整合便利性', coverImage: IMG_IMAGE, publishedAt: '2024-12-15', author: 'PRE MEDIA 編輯部' },
];

async function main() {
  console.log('Seeding database...');

  await prisma.consultation.deleteMany();
  await prisma.newsletterSubscriber.deleteMany();
  await prisma.serviceTimelineItem.deleteMany();
  await prisma.article.deleteMany();
  await prisma.video.deleteMany();
  await prisma.course.deleteMany();
  await prisma.solution.deleteMany();
  await prisma.category.deleteMany();
  await prisma.siteSetting.deleteMany();
  await prisma.user.deleteMany();

  const adminEmail = process.env.ADMIN_EMAIL || 'admin@premedia.local';
  const adminPassword = process.env.ADMIN_PASSWORD || 'admin123456';
  const passwordHash = await bcrypt.hash(adminPassword, 10);

  const admin = await prisma.user.create({
    data: {
      email: adminEmail,
      passwordHash,
      name: 'Admin',
      role: 'admin',
    },
  });

  const categoryMap = {};
  for (const cat of categories) {
    categoryMap[cat.name] = await prisma.category.create({ data: cat });
  }

  for (const article of articles) {
    const category = categoryMap[article.category];
    const publishedAt = new Date(article.publishedAt);
    await prisma.article.create({
      data: {
        slug: article.slug,
        categoryId: category.id,
        title: article.title,
        excerpt: article.excerpt,
        content: article.content,
        coverImage: article.coverImage,
        author: article.author,
        status: 'published',
        publishedAt,
        seoTitle: article.title,
        seoDescription: article.excerpt,
        ogImage: article.coverImage,
        createdById: admin.id,
      },
    });
  }

  const videos = [
    { slug: 'ai-business-strategy-2025', title: 'AI 商業策略｜2025 企業轉型必看趨勢', thumbnail: IMG_VIDEO, videoUrl: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ', duration: '18:24', views: 12500, publishedAt: '2025-01-14' },
    { slug: 'chatgpt-advanced-tutorial', title: 'ChatGPT 進階教學｜打造你的專屬 AI 助理', thumbnail: IMG_CHAT, videoUrl: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ', duration: '24:10', views: 8900, publishedAt: '2025-01-10' },
    { slug: 'midjourney-business-design', title: 'Midjourney 商業設計實戰｜從零到作品集', thumbnail: IMG_IMAGE, videoUrl: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ', duration: '32:45', views: 15200, publishedAt: '2025-01-07' },
    { slug: 'ai-automation-zapier-gpt', title: 'AI 自動化工作流程｜Zapier × GPT 整合指南', thumbnail: IMG_ARTICLE_1, videoUrl: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ', duration: '21:08', views: 6800, publishedAt: '2025-01-03' },
    { slug: 'taiwan-ai-startup-ecosystem', title: '台灣 AI 新創生態系｜產業深度對談', thumbnail: IMG_INDUSTRY, videoUrl: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ', duration: '45:30', views: 4300, publishedAt: '2024-12-28' },
  ];

  for (const video of videos) {
    await prisma.video.create({
      data: {
        ...video,
        status: 'published',
        publishedAt: new Date(video.publishedAt),
        seoTitle: video.title,
      },
    });
  }

  const courses = [
    { slug: 'ai-strategy', title: 'AI 策略與導入', description: '從企業數位轉型策略到 AI 技術導入路線圖，建立完整的 AI 商業思維框架。掌握評估、規劃、執行的全流程方法論。', image: IMG_COURSE_1, modules: ['AI 商業價值評估', '技術成熟度分析', '導入路線圖規劃', '組織變革管理'], icon: 'Strategy', sortOrder: 1 },
    { slug: 'ai-tools', title: '實戰工具應用', description: '深入學習 ChatGPT、Midjourney、Stable Diffusion 等主流 AI 工具的商業應用，從基礎操作到進階技巧。', image: IMG_COURSE_2, modules: ['ChatGPT 企業應用', 'AI 繪圖工具實戰', '自動化工作流', 'API 整合開發'], icon: 'Tools', sortOrder: 2 },
    { slug: 'ai-roi', title: '商業案例與 ROI', description: '透過真實企業案例深度剖析 AI 投資回報，學會量化 AI 價值、建立 KPI 體系並向高層彙報。', image: IMG_COURSE_3, modules: ['ROI 計算模型', '產業案例分析', 'KPI 建立與追蹤', '決策層溝通策略'], icon: 'ROI', sortOrder: 3 },
  ];

  for (const course of courses) {
    await prisma.course.create({
      data: {
        ...course,
        status: 'published',
        publishedAt: new Date('2025-01-01'),
        seoTitle: course.title,
        seoDescription: course.description,
      },
    });
  }

  const solutions = [
    { slug: 'web123', title: 'Web 123', subtitle: '一站式網站建置方案', description: '從品牌官網到電商平台，PRE MEDIA 提供完整的網站設計、開發與維運服務。結合 AI 技術，打造高轉換率的數位門面。', features: ['響應式設計', 'SEO 優化', 'AI 智慧客服整合', '數據分析儀表板', '內容管理系統'], image: IMG_WEB123, sortOrder: 1 },
    { slug: 'kachu', title: 'Kachu', subtitle: 'AI 驅動的智慧行銷平台', description: '利用 AI 分析消費者行為，自動化行銷流程，精準觸及目標客群。從廣告投放到內容推薦，全方位提升行銷效率。', features: ['消費者行為分析', '自動化行銷流程', '個性化推薦引擎', '跨平台整合', '即時成效追蹤'], image: IMG_KACHU, sortOrder: 2 },
  ];

  for (const solution of solutions) {
    await prisma.solution.create({
      data: {
        ...solution,
        status: 'published',
        publishedAt: new Date('2025-01-01'),
        seoTitle: solution.title,
        seoDescription: solution.description,
      },
    });
  }

  const timeline = [
    { title: '企業內訓', description: '量身打造的 AI 培訓課程，從管理層到執行層，全面提升組織的 AI 素養與應用能力。', sortOrder: 1, icon: 'Building' },
    { title: '一對一顧問', description: '資深 AI 顧問提供專屬諮詢服務，針對企業特定需求制定 AI 導入策略與執行方案。', sortOrder: 2, icon: 'User' },
    { title: '線上課程', description: '隨時隨地學習的線上 AI 課程，涵蓋從基礎到進階的完整學習路徑，附帶實作練習。', sortOrder: 3, icon: 'Monitor' },
    { title: '客製工作坊', description: '以企業實際案例為核心的互動式工作坊，結合理論與實作，快速產出可落地的 AI 方案。', sortOrder: 4, icon: 'Settings' },
    { title: '技術支援', description: '持續的技術諮詢與支援服務，確保 AI 解決方案的穩定運行與持續優化。', sortOrder: 5, icon: 'Headphones' },
  ];

  for (const item of timeline) {
    await prisma.serviceTimelineItem.create({ data: item });
  }

  await prisma.siteSetting.create({
    data: { key: 'courseHeroImage', value: IMG_COURSE_HERO },
  });

  await prisma.siteSetting.create({
    data: { key: 'aboutPage', value: JSON.stringify(DEFAULT_ABOUT_CONTENT) },
  });

  await prisma.siteSetting.create({
    data: {
      key: 'adBanner',
      value: JSON.stringify(DEFAULT_AD_BANNER),
    },
  });

  await prisma.siteSetting.create({
    data: { key: 'siteContent', value: JSON.stringify(DEFAULT_SITE_CONTENT) },
  });

  console.log('Seed complete.');
  console.log(`Admin: ${adminEmail} / ${adminPassword}`);
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
