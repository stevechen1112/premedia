# PRE MEDIA 未來序 — SEO 完整計劃與執行藍圖

| 項目 | 內容 |
|------|------|
| 目標網站 | https://premierbiz.com.tw/ |
| 文件版本 | **v2.1.2（2026-07-14）** — Phase 2a slug 小寫＋vedio→video＋301 已上線 |
| 前版問題 | v1 偏技術；v2.0 補齊計劃；v2.1 鎖定關鍵字策略與執行順序 |
| 目前階段 | **Phase 2a slug 遷移已上線；關鍵字落地／其他前台項 → 下一階段** |
| GA4 | `G-6ZN1HY4NXZ`（已上線） |
| GSC | **最後一步**（網站與內容優化完成後再提交 sitemap） |

---

## 0. 三面向總覽（先看這裡）

| 面向 | 狀態 | 完成度（估計） | 說明 |
|------|------|----------------|------|
| **技術面 Technical** | 大致 ✅ Done | ~90% | 收錄基礎、OG、schema、gzip、soft 404、專屬 meta 已上線；剩餘 favicon／品牌字串／舊圖 |
| **關鍵字面 Keyword** | ✅ **已定稿** | ~70% | §4.7 Tier 1–4 已確認；待落實到標題／內文／內鏈／新建缺口文 |
| **內容面 Content** | ❌ Partial | ~35% | 依定稿關鍵字改寫標題、slug 301、舊圖、pillar／內鏈、缺口文 |
| **量測 GSC／GA** | ⏳ Last | — | 內容主線完成後再提交 sitemap、對照 KPI |

> **執行原則：** 關鍵字已定稿（§4）→ **本期先只做 slug 301（§5.3）** → 其餘內容／品牌／標題後評 → GSC 仍最後。

---

## 1. 一句話結論（更新）

技術與關鍵字策略已就緒。**會影響前台的項目，本期只做 slug 全小寫＋`vedio`→`video`（含舊鏈 301）**；標題改寫、品牌字串、舊圖、缺口文等先擱置，之後再評估。

---

## 2. 分項評分（更新：技術已改善，關鍵字已定稿）

| 面向 | 初評（稽核當日） | 現況估計 | 摘要 |
|------|------------------|----------|------|
| 技術 SEO | 38 | **78** | robots／sitemap／RSS／www 301／gzip／canonical／JSON-LD／列表 OG／專屬 meta／soft 404 已上線 |
| 頁面 SEO | 62 | **80** | 詳情＋列表皆有專屬 meta；影音 Helmet 已補 |
| 內容與主題 | 68 | **55**＊ | ＊欄位齊全；叢集已定，但標題／slug／缺口文／內鏈尚未落地 |
| 關鍵字策略 | （未評） | **75** | Tier 1–4 已定稿；執行面尚未落地 |
| 效能與體驗 | 30 | **65** | gzip＋分包已上；舊封面 2–3MB 仍影響 LCP |
| 追蹤與量測 | 70 | **70** | GA4 有；GSC 尚未作為優化閉環 |

---

## 3. 技術面 — 已完成 vs 剩餘

### 3.1 已完成（生產已驗證）

| 項目 | 狀態 |
|------|------|
| `robots.txt`／動態 `sitemap.xml`（約 47 URLs）／`rss.xml` | ✅ |
| www → 裸域 301 | ✅ |
| gzip＋`/assets/` 長期快取 | ✅ |
| soft 404（未知路徑回 404） | ✅ |
| canonical、Article／VideoObject／Breadcrumb／Organization JSON-LD | ✅ |
| 爬蟲可見 H1＋摘要（seo-fallback） | ✅ |
| 列表頁 OG（ai-news／videos／courses／solutions／about） | ✅ |
| 各列表頁**專屬** meta description（互不共用） | ✅ |
| 前端 Helmet、code splitting | ✅ |
| 新上傳 WebP＋OG 1200×630 | ✅（僅新圖） |
| 後台 slug 格式驗證＋SEO 字數提示 | ✅（舊 slug 可維持不動） |
| HSTS／Referrer-Policy | ✅ |

### 3.2 技術面剩餘（P2／維運）

| ID | 項目 | 優先 | 驗收標準 |
|----|------|------|----------|
| T-R1 | 正式 favicon.ico／apple-touch-icon／真實 `manifest.json` | 中 | 瀏覽器標籤與書籤顯示品牌圖示；`/manifest.json` 回 JSON 非 HTML |
| T-R2 | 品牌字串統一（PRE MEDIA／PREMEDIA／PreMedia） | 中 | 前台可見文案＋schema.name＋後綴一致為「PRE MEDIA 未來序」 |
| T-R3 | 舊封面批次轉 WebP（或後台一鍵重處理） | 高＊ | 抽樣文章封面 `<1MB`，多數 `<300KB`（＊屬效能，常與內容一起做） |
| T-R4 | （可選）SSR／完整正文預渲染 | 低 | 非本期必須；現有 seo-fallback 已可支撐收錄 |

---

## 4. 關鍵字面 — 完整計劃（**已定稿｜待落地執行**）

### 4.1 目標與原則（已確認）

1. **一頁一主關鍵字（primary）**，最多 2–3 個次要詞；禁止多頁搶同一 Tier 1 主詞。
2. **商業意圖優先：** 企業導入／AI Agent／課程／方案 ＞ 工具產品詞 ＞ 純新聞事件。
3. **週報／影音時事 = Tier 4：** 不列為核心 SEO KPI；標題可含事件名，但不投入常青 SEO 主力。
4. **品牌詞保護：** 「PRE MEDIA」「未來序」只打首頁／關於。
5. **資源集中：** 先打 Tier 1 的 12 詞與對應頁；Tier 2／3 次之；Tier 4 維持更新即可。

### 4.2 網站主題叢集（對齊定稿關鍵字）

| 叢集 | 入口／內容 | 主攻關鍵字（定稿） | Pillar／主力頁 |
|------|------------|--------------------|----------------|
| A. AI Agent 核心 | 新手必修＋產業洞察 | AI Agent 是什麼、企業導入 AI Agent、AI Agent 應用／工具／工作流程／案例、vs ChatGPT | `what-is-AI-Agent`、`enterprise-ai-agent-guide`、`ai-agent-enterprise-workflow`；缺口見 §4.3 |
| B. 企業導入與商業 | 產業洞察＋方案／課程 | 企業導入 AI、AI 商業應用、AI 解決方案、企業 AI 培訓、AI 商業運用課程、企業 AI 導入 ROI | `/solutions`、`/courses`、`ai-roi-challenge`；「企業導入 AI」需強化 pillar |
| C. 基礎概念 | 新手必修 | LLM 是什麼、Human in the loop、Tool Use、AI 上下文、AI Agent 風險／治理 | 既有 4 篇＋建議新建治理文 |
| D. 產品長尾 | 工具文／影音延伸 | Claude Cowork、Copilot Cowork、Codex、Apple Intelligence 等 | 各產品文；**不搶** Tier 1 Agent 主詞 |
| E. 產業動態 | `/ai-news`、週報、影音 | AI 新聞、AI 產業動態 | `/ai-news`；週報不搶教學詞 |
| F. 品牌 | `/`、`/about` | PRE MEDIA 未來序 | 首頁／關於 |

### 4.3 頁面 × 關鍵字對應表（**定稿**）

#### 靜態／列表頁

| URL | Primary（定稿） | Secondary | 執行動作 |
|-----|-----------------|-----------|----------|
| `/` | AI 商業應用 | 企業導入 AI、AI Agent、產業洞察 | 對齊首屏文案／meta |
| `/ai-news` | AI 產業動態 | AI 新聞 | 維持列表定位；週報互鏈 |
| `/videos` | AI 影音專欄 | （非 SEO 主力） | meta 可保留；不投入 Tier 1 資源 |
| `/courses` | AI 商業運用課程 | 企業 AI 培訓 | 標題／描述雙主詞覆蓋 |
| `/solutions` | AI 解決方案 | 企業導入 AI Agent、AI Agent 應用 | 對齊採購意圖 |
| `/about` | PRE MEDIA 未來序 | AI 媒體平台 | 品牌統一（T-R2） |

#### 分類頁

| 分類 | Primary（定稿） | Secondary |
|------|-----------------|-----------|
| AI 新動態 | AI 新聞 | AI 產業動態 |
| 產業洞察 | 企業導入 AI | AI 商業應用 |
| AI 新手必修課 | AI Agent 是什麼（叢集入口） | LLM 是什麼、入門概念 |

#### 既有文章 — Tier 1／2 主力對應（定稿）

| 關鍵字 | 主力頁 slug | 動作 |
|--------|-------------|------|
| AI Agent 是什麼 | `what-is-AI-Agent` | 優化 title／H1／首段／內鏈 |
| 企業導入 AI Agent | `enterprise-ai-agent-guide` | 同上；兼顧「AI Agent vs 一般工具」 |
| AI Agent 工作流程 | `ai-agent-enterprise-workflow` | 同上 |
| Human in the loop／人機協作 AI | `human-in-the-loop-ai-agent` | 同上；次要覆蓋「AI Agent 風險」 |
| LLM 是什麼／大型語言模型是什麼 | `what-is-LLM` | 同上 |
| Tool Use 是什麼 | `what-is-ai-tool-use` | 同上 |
| AI 上下文是什麼 | `what-is-context` | 同上 |
| 企業 AI 導入 ROI | `ai-roi-challenge` | 同上 |
| Claude Cowork | `what-is-Claude-Cowork` | Tier 3；優化但不搶 Agent 主詞 |
| Copilot Cowork | `Microsoft-Copilot-Cowork` | Tier 3 |
| OpenAI Codex | `OpenAI-Codex-update` | Tier 3 |
| Apple Intelligence／Siri AI | `Apple-Intelligence-siri-AI` | Tier 3 |
| Claude Design | `Claude-Design-update-0617` | Tier 3 |
| AI-Native Startup | `AI-Native-Startup` | Tier 3 |

#### 內容缺口（定稿後必須排程新建或擴寫）

| 關鍵字（Tier 1／2） | 現況 | 計劃動作 |
|--------------------|------|----------|
| 企業導入 AI | 無單一強 pillar | 擴寫產業洞察 pillar 或新建專文，鏈向方案／課程 |
| AI Agent 應用 | 分散於多文 | 新建 pillar 或把 `enterprise-ai-agent-guide` 擴成應用場景專章 |
| AI Agent 工具 | 無 | **新建**比較／選型文 |
| AI Agent 應用案例 | 無 | **新建**案例 pillar |
| AI Agent vs ChatGPT | 弱 | **新建**或在 `what-is-AI-Agent` 加完整比較章節並獨立 SEO 段落 |
| AI Agent vs RPA | 無 | **新建**（Tier 2） |
| AI Agent vs chatbot | 無 | **新建**（Tier 2） |
| AI Agent 導入流程 | 部分在導入指南 | 強化 `enterprise-ai-agent-guide` 流程章節 |
| 企業 AI 治理 | 無 | **新建**（Tier 2） |
| MCP 是什麼／RAG 是什麼 | 無 | Tier 3 機會文，Phase 2 後期可排 |

#### 週報／影音（Tier 4 規則）

- 不指定 Tier 1 primary；seoTitle 可短寫「事件主角＋一句重點」。
- 內鏈必須連回：`what-is-AI-Agent`、`enterprise-ai-agent-guide`、`/ai-news`、相關產品文。
- 影音同主題優先鏈深度文章，而非互搶搜尋詞。

### 4.4 週報搶詞治理（定稿）

| 規則 | 做法 |
|------|------|
| 系列名固定 | 「本週 AI 大小事」僅作系列標 |
| 不打教學主詞 | 週報 title／H1 不搶「AI Agent 是什麼」等 Tier 1 |
| seoTitle ≤55 字 | 突出該期 1 個主角事件 |
| 內鏈 | 上一期／下一期＋至少 1 條連到 Agent／導入 pillar |

### 4.5 關鍵字面交付物（落地階段）

1. 依 §4.3 改寫既有頁 `seoTitle`／`seoDescription`／H1／首段  
2. 依 §4.3 缺口表排程新建 4–6 篇（工具、案例、vs ChatGPT、企業導入 AI…）  
3. 內鏈圖：每篇 Tier 1／2 文 ≥2 條指向同叢集 pillar  
4. 驗收：Tier 1 的 12 詞皆有明確主力頁；抽樣 title＋H1＋首段＋description 含 primary ≥80%

### 4.6 關鍵字面不做什麼（範圍邊界）

- 不做付費廣告關鍵字採購、不買外鏈  
- 不把 Tier 4 新聞詞當核心 KPI  
- GSC 查詢數據於 Phase 5 用來微調，不推翻本次定稿主軸  

### 4.7 關鍵字優先清單（**已定稿 v3**）

> 依「預估搜尋需求 × 商業價值 × 網站匹配度」；非正式月搜尋量。你已確認買單。

#### Tier 1：核心必攻

| # | 關鍵字 | 搜尋意圖 | 商業價值 | 主力頁／動作 |
|---|--------|----------|----------|--------------|
| 1 | AI Agent 是什麼 | 定義／入門 | 中高 | `what-is-AI-Agent` |
| 2 | 企業導入 AI | 評估／導入 | **高** | 強化／新建 pillar |
| 3 | 企業導入 AI Agent | 導入指南 | **高** | `enterprise-ai-agent-guide` |
| 4 | AI Agent 應用 | 場景 | **高** | 擴寫或新建 pillar |
| 5 | AI Agent 工具 | 選型 | 高 | **新建** |
| 6 | AI Agent 工作流程 | 流程 | 高 | `ai-agent-enterprise-workflow` |
| 7 | AI 解決方案 | 採購 | **高** | `/solutions` |
| 8 | AI 商業應用 | 探索 | 高 | `/`＋產業洞察 |
| 9 | 企業 AI 培訓 | 課程 | **高** | `/courses` |
| 10 | AI 商業運用課程 | 課程 | 高 | `/courses` |
| 11 | AI Agent vs ChatGPT | 比較 | 中高 | 新建或強化定義文 |
| 12 | AI Agent 應用案例 | 案例 | **高** | **新建** |

#### Tier 2：常青流量

LLM 是什麼、大型語言模型是什麼、Human in the loop、人機協作 AI、Tool Use 是什麼、AI 上下文是什麼、AI Agent vs RPA、AI Agent vs chatbot、AI Agent 導入流程、AI Agent 風險、企業 AI 治理、企業 AI 導入 ROI、AI 自動化工作流程、AI 新聞、AI 產業動態。

#### Tier 3：產品／趨勢機會詞

Claude Cowork、Copilot Cowork、OpenAI Codex、Apple Intelligence、Siri AI、Gemini Computer Use、Claude Design、AI-Native Startup、MCP 是什麼、RAG 是什麼。

#### Tier 4：新聞／事件（非核心 KPI）

本週 AI 新聞期數、Claude Fable 5 動態、收購／眼鏡／單次發表會等——只服務時效內容與內鏈，不佔 SEO 主力資源。

#### 去重／勿互相搶詞（強制）

| 主詞 | 唯一主力頁 |
|------|------------|
| AI Agent 是什麼 | `what-is-AI-Agent` |
| 企業導入 AI Agent | `enterprise-ai-agent-guide` |
| AI Agent 工作流程 | `ai-agent-enterprise-workflow` |
| Human in the loop | `human-in-the-loop-ai-agent` |
| LLM 是什麼 | `what-is-LLM` |
| Claude Cowork | `what-is-Claude-Cowork` |
| 企業 AI 導入 ROI | `ai-roi-challenge` |
| AI 新聞／AI 產業動態 | `/ai-news` |
| AI 解決方案 | `/solutions` |
| AI 商業運用課程／企業 AI 培訓 | `/courses` |

### 4.8 落地執行順序（關鍵字 → 內容）

```
1. 優化既有 Tier 1 對應文（定義／導入／工作流程／ROI／列表頁）
2. 新建缺口：AI Agent 工具、應用案例、vs ChatGPT、企業導入 AI（pillar）
3. 優化 Tier 2 常青文＋補 vs RPA／chatbot／治理（可排第二波）
4. Tier 3 產品文輕量優化；MCP／RAG 有產能再寫
5. Tier 4 週報／影音：只縮標題＋補內鏈，不重寫 SEO 策略
```

---

## 5. 內容面 — 完整計劃（依定稿關鍵字執行）

### 5.1 內容庫現況（2026-07-14 抽樣）

| 類型 | 數量 | SEO 欄位 | 主要問題 |
|------|------|----------|----------|
| 文章 | 23 | seoTitle／Desc 覆蓋 100% | slug 已全小寫；7 篇標題 ≥56 字 |
| 影音 | 14 | 覆蓋 100% | slug 已全小寫；`vedio` 已改為 `video` |
| 分類 | 3 | — | 可作叢集入口 |

### 5.2 過長標題清單（待改寫）

| 字數 | Slug | 現況標題（節錄） | 改寫方向 |
|------|------|------------------|----------|
| 65 | `AI-news-0629` | VOL.004｜本週 AI 大小事：Claude Fable 5… | Tier 4：縮短；**不**塞入「AI Agent 是什麼」等主詞 |
| 64 | `AI-news-0615` | 02期｜本週 AI 大小事：Claude 模型… | 同上 |
| 62 | `AI-news-0706` | VOL.005｜本週 AI 大小事：OpenAI… | 同上 |
| 60 | `AI-news-0622` | VOL.003｜本週 AI 大小事：… | 同上 |
| 58 | `AI-news-0608` | 01期｜本週 AI 大小事：… | 同上 |
| 58 | `what-is-Claude-Cowork` | Claude Cowork 讓企業 AI… | Tier 3：保留「Claude Cowork」，刪冗長 |
| 56 | `AI-Native-Startup` | AI 創業正夯… | Tier 3：縮到核心主張 |

**驗收：** 全部 `seoTitle` 字元數 ≤55（不含品牌後綴）；加上後綴後 SERP 仍可讀。

### 5.3 舊 slug 治理清單

#### 文章（含大寫，需 301）

建議目標：全小寫 kebab-case。

| 舊 slug → 新 slug | 狀態 |
|-------------------|------|
| `AI-news-*` → `ai-news-*`（5 篇） | ✅ |
| `what-is-LLM` → `what-is-llm` | ✅ |
| `Claude-Design-update-0617` → `claude-design-update-0617` | ✅ |
| `Microsoft-Copilot-Cowork` → `microsoft-copilot-cowork` | ✅ |
| `Apple-Intelligence-siri-AI` → `apple-intelligence-siri-ai` | ✅ |
| `what-is-Claude-Cowork` → `what-is-claude-cowork` | ✅ |
| `Microsoft-AI-system` → `microsoft-ai-system` | ✅ |
| `OpenAI-Codex-update` → `openai-codex-update` | ✅ |
| `AI-Native-Startup` → `ai-native-startup` | ✅ |
| `what-is-AI-Agent` → `what-is-ai-agent` | ✅ |

#### 影音（拼字／大小寫）

| 舊 slug → 新 slug | 狀態 |
|-------------------|------|
| `*-vedio` → `*-video`（4 筆） | ✅ |
| 其餘含大寫 → 全小寫（另 9 筆） | ✅ |

**實作（已上線）：**

1. DB：`scripts/migrate-slugs-lowercase.js`  
2. 301：`src/lib/slugRedirects.js`（OG 頁＋公開 API）  
3. sitemap／RSS 自動跟新 slug  
4. 列表卡片連結跟 API，無需改前台程式  

**驗收：** 舊 URL 301；新 URL 200；sitemap 無舊 article／video slug — ✅  

> **範圍：** 關鍵字相關前台（標題／meta／缺口文等）→ 下一階段。

### 5.4 舊圖片壓縮

| 項目 | 做法 |
|------|------|
| 範圍 | 已發布文章 cover／og、影音 thumbnail 中 >500KB 者 |
| 做法 A | 後台逐篇重新上傳（走現有 sharp 管線） |
| 做法 B（較佳） | 寫批次腳本掃描 `/uploads`，產 WebP＋更新 DB 路徑 |
| 驗收 | 首頁 LCP 相關圖多數 <300KB；抽樣 5 篇封面無 >1.5MB |

### 5.5 Pillar 與內鏈（對齊 Tier 1）

| 動作 | 說明 |
|------|------|
| 核心 pillar（定稿） | `what-is-AI-Agent`、`enterprise-ai-agent-guide`、`ai-agent-enterprise-workflow`；列表入口 `/ai-news`、`/solutions`、`/courses` |
| 缺口 pillar（待建） | AI Agent 工具、應用案例、企業導入 AI、vs ChatGPT（見 §4.3） |
| 每篇至少 2 內鏈 | 同叢集相關文＋對應 pillar |
| 文章結尾模組 | 「延伸閱讀」固定 2–3 則（可先手動，後可做成後台欄位） |
| 影音↔文章 | Tier 4 影音鏈回深度教學／導入文，不互搶主詞 |
| 週報 | 鏈上一期／下一期＋至少 1 條 Agent／導入 pillar |

### 5.6 內容面交付物

1. 標題／meta 改寫表（依 §4.3 primary）  
2. slug 對照表＋301 規則清單  
3. 圖片處理完成報告（前後大小）  
4. 缺口文上線清單（至少 4 篇排程）  
5. pillar／內鏈檢查表  

---

## 6. 量測面（GSC／GA）— 排在最後

### 6.1 為何最後做

- 先改網站與內容，再提交 sitemap，避免 Google 先收錄「舊 URL／弱標題」版本後又大洗牌。  
- KPI 對照需要「優化完成」的時間點當基準。

### 6.2 GSC 任務清單（內容與關鍵字主線完成後）

1. 確認 Domain 或 URL 前置詞資源（建議 Domain：`premierbiz.com.tw`）  
2. 提交 `https://premierbiz.com.tw/sitemap.xml`  
3. 檢查「網頁索引」：軟 404、重新導向、已編入索引數  
4. （可選）連結 GA4 `G-6ZN1HY4NXZ`  
5. 28 天後匯出查詢／頁面報表，微調次要詞（不推翻 Tier 1 主軸）  

### 6.3 KPI（改版後 28／56 天對照）

| 指標 | 來源 | 目標（建議） |
|------|------|--------------|
| 已編入索引網頁數 | GSC | 覆蓋已發布文章＋影音＋列表頁 |
| 總曝光／總點擊 | GSC | 相對基準期成長（先建基準） |
| 平均排名 | GSC | 核心詞進步或進入前 20 |
| 自然搜尋工作階段 | GA4 | 相對基準期成長 |
| 404／軟 404 數量 | GSC | 趨近 0 |

---

## 7. 總執行順序（本期：僅 slug）

```
Phase 0  計劃文件補強                         ✅
    ↓
Phase 1  關鍵字定稿（§4）                     ✅
    ↓
Phase 2a slug 全小寫＋vedio→video＋301（§5.3） ✅ 2026-07-14 上線
    ↓
Phase 2b+ 標題／meta／缺口文／舊圖／內鏈      ← 下一階段（待評估）
Phase 3  技術尾巴（favicon、品牌字串等）       ⏸ 後評
    ↓
Phase 4  GSC 提交 sitemap                     ⏳ 可排（新 URL 已就緒）
    ↓
Phase 5  KPI 複盤
```

**已完成（2a）：** 文章 14＋影音 13 筆 slug 規範化；舊鏈 301；sitemap 已出新 URL。  
**下一階段：** 關鍵字落地（title／H1／meta／缺口文等）及其他前台項。  
**附註：** 分類 slug（如 `AI-for-industry`）尚未改，不在本期範圍。

---

## 8. 各 Phase 驗收標準（Definition of Done）

### Phase 1 關鍵字 — ✅ 已完成

- [x] Tier 1–4 優先清單定稿（§4.7）  
- [x] 靜態頁／分類／主力文章對應表定稿（§4.3）  
- [x] 週報搶詞規則書面化（§4.4）  
- [x] 去重表＋落地順序（§4.7–4.8）  

### Phase 2a slug — ✅ 已完成（2026-07-14）

- [x] 生產文章 14＋影音 13：小寫化；影音 `vedio`→`video`  
- [x] 舊 URL → 新 URL **301**（後端 `slugRedirects.js`／OG＋API）  
- [x] sitemap 已無舊 article／video slug  
- [x] 新 URL 200；DB 無大寫／`vedio` 殘留  

### Phase 2b+ 內容（後評｜暫不執行）

- [ ] Tier 1 title／H1／首段／description 對齊  
- [ ] 列表頁 meta 對齊  
- [ ] 缺口新建文  
- [ ] 過長標題 ≤55 字  
- [ ] 舊圖壓縮  
- [ ] pillar 內鏈  

### Phase 3 技術尾巴（後評）

- [ ] favicon／manifest  
- [ ] 品牌字串「PRE MEDIA 未來序」  

### Phase 4 GSC（建議 2a 後）

- [ ] sitemap 提交成功  
- [ ] 抽查 5 個新 slug 已被發現  

---

## 9. 風險與注意

| 風險 | 對策 |
|------|------|
| slug 301 漏設導致 404 | 先上 301 規則再改 DB；改完用清單逐條 curl |
| 大量改標題短期波動 | 分批：先週報 5 篇 → 教學文 → 其餘 |
| 舊圖重傳改路徑 | 同步更新 coverImage／ogImage／thumbnail 欄位 |
| 次要詞微調 | Tier 1 主軸不改；GSC 28 天後只調 secondary／長尾 |

---

## 10. 歷史稽核摘要（v1 保留精簡）

初評整體約 48 分；主要問題為 SPA 無 robots／sitemap、空 body、www 重複、無 schema、大圖、無專屬列表 meta。  
**這些技術項多數已於 2026-07-14 部署修復。** 詳見下方附錄實作狀態。

v1 不足之處（本版已補）：

1. 未要求「每頁專屬 meta」（已修）  
2. 未寫關鍵字對應表與搶詞規則（本版 §4）  
3. 未寫 slug／標題／圖片完整清單與 301 流程（本版 §5）  
4. 未強制「GSC 最後做」的順序（本版 §6–§7）  
5. 未寫各 Phase DoD（本版 §8）  

---

## 附錄 A｜品牌 Meta（生產 CMS 現況）

| 欄位 | 值 |
|------|-----|
| metaTitle | PRE MEDIA 未來序 — AI 商業應用與企業新秩序媒體平台 |
| metaDescription | PreMedia未來序聚焦 AI 商業應用、AI Agent、產業洞察… |
| siteName／後綴 | 仍見 PREMEDIA／PRE MEDIA 混用 → 列入 T-R2 |

## 附錄 B｜技術實作狀態（生產）

| 項目 | 狀態 |
|------|------|
| robots／sitemap／rss | ✅ |
| www 301／gzip／cache／soft 404 | ✅ |
| canonical／JSON-LD／seo-fallback | ✅ |
| 列表專屬 meta | ✅ |
| Helmet／code splitting／新圖 WebP | ✅ |
| 關鍵字策略定稿（§4） | ✅ v2.1 |
| slug 小寫＋vedio→video＋301 | ✅ Phase 2a（2026-07-14） |
| 標題／品牌／舊圖／缺口文／內鏈 | ⏸ 下一階段 |
| GSC 提交 | ⏳ 可排 |

## 附錄 C｜決策紀錄

| # | 議題 | 決議 |
|---|------|------|
| 1 | 關鍵字 Tier 1–4 | ✅ 定稿（§4.7） |
| 2 | **本期前台影響範圍** | ✅ 只做 slug；**已上線** |
| 3 | 品牌字串「PRE MEDIA 未來序」 | ⏸ 下一階段評估 |
| 4 | 週報短標＋內文列點 | ⏸ 下一階段評估 |
| 5 | 標題／meta／缺口文／舊圖／內鏈（關鍵字落地） | ⏸ **下一階段** |

---

*文件產生：2026-07-14*  
*v2.0：補強關鍵字面／內容面／執行順序／DoD*  
*v2.1：關鍵字定稿*  
*v2.1.1：本期前台範圍限縮為僅 slug 301*  
*v2.1.2：Phase 2a 生產完成（redirect map＋DB migrate）*  
*互動 Canvas（初評）：`premierbiz-seo-audit.canvas.tsx`*
