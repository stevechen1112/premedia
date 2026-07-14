# PRE MEDIA 文章前台 SEO 變更規格（逐篇 Before／After）

| 項目 | 說明 |
|------|------|
| 文件日期 | 2026-07-14 |
| 資料基準 | 生產環境 23 篇已發布文章 |
| 文件用途 | 先審核「會改什麼」；**本文件不代表已套用前台** |
| 實作階段 | 下一階段（Phase 2b+） |
| 核心原則 | 一頁一主詞；週報不搶常青教學詞；只連向真正相關內容 |

## 0. 這一階段會改哪些前台訊號

每篇文章最多涉及以下五類變更：

1. **顯示標題／H1**：文章頁與列表卡片可見。
2. **SEO Title**：Google 搜尋結果與瀏覽器標題；盡量不超過 55 字。
3. **SEO Description**：Google／社群摘要；統一為單行、約 70–110 字。
4. **首段**：最小幅度補入主關鍵字與搜尋意圖，不整篇重寫。
5. **內鏈**：在語意相符的段落加入 2–4 條，不做無關鍵字硬塞。

> `title`、H1 與列表卡片目前共用文章標題，因此「顯示標題」一改會同時影響文章頁 H1 與列表卡片。`seoTitle`、`seoDescription` 則主要影響搜尋與分享預覽。

## 1. 避免互搶的主力頁

| 主關鍵字 | 唯一主力文章 |
|----------|--------------|
| AI Agent 是什麼 | `/articles/what-is-ai-agent` |
| 企業導入 AI Agent／AI Agent 導入流程 | `/articles/enterprise-ai-agent-guide` |
| AI Agent 工作流程／AI 自動化工作流程 | `/articles/ai-agent-enterprise-workflow` |
| Human in the loop／人機協作 AI | `/articles/human-in-the-loop-ai-agent` |
| Tool Use 是什麼 | `/articles/what-is-ai-tool-use` |
| LLM 是什麼 | `/articles/what-is-llm` |
| AI 上下文是什麼 | `/articles/what-is-context` |
| 企業 AI 導入 ROI | `/articles/ai-roi-challenge` |

---

## 2. 逐篇 Before／After

### 01｜`gpt-5-6-vs-chatgpt-work`

**定位：需微調（Tier 4 事件／產品文，不搶「AI Agent vs ChatGPT」）**

- Primary：GPT-5.6 vs ChatGPT Work
- Secondary：ChatGPT Work、OpenAI Codex
- Before 顯示標題／SEO Title：`GPT-5.6 與 ChatGPT Work 差在哪？一次看懂 OpenAI 這次更新重點`
- After 顯示標題／H1：`GPT-5.6 與 ChatGPT Work 差在哪？功能與使用情境比較`
- After SEO Title：`GPT-5.6 vs ChatGPT Work：功能與使用情境比較`
- Before Description：`GPT-5.6 與 ChatGPT Work 有什麼不同？本文整理 GPT-5.6 Sol、Terra、Luna 的定位，以及 ChatGPT Work、Chat、Codex 的功能差異，帶你看懂 OpenAI 為什麼正從聊天工具走向完整工作平台。`
- After Description：`比較 GPT-5.6 與 ChatGPT Work 的定位、版本與功能差異，並整理 Chat、Codex 和工作型 Agent 各自適合的使用情境。`
- 首段 After：在第一段後新增：`如果你正評估工作型 AI，本篇會先釐清模型能力與工作型 Agent 的差別，再比較各產品適用情境。`
- 內鏈：
  - 「工作型 agent」段落：`AI Agent 是什麼` → `/articles/what-is-ai-agent`
  - 「可重複工作流程」段落：`AI Agent 工作流程` → `/articles/ai-agent-enterprise-workflow`
  - 「Chat、Codex」比較段落：`OpenAI Codex` → `/articles/openai-codex-update`

### 02｜`ai-news-0706`

**定位：需改（Tier 4 週報，縮短標題）**

- Primary：本週 AI 新聞 2026/07/06
- Secondary：GPT-5.6、AI 成本
- Before 顯示標題／SEO Title：`VOL.005｜本週 AI 大小事：OpenAI 全面搶工作入口、AI 燒錢競賽連馬克思都開始踩煞車？反 AI 聲浪走上街頭`
- After 顯示標題／H1：`本週 AI：OpenAI 搶工作入口，AI 成本與反彈升高`
- After SEO Title：`本週 AI 新聞：OpenAI 工作入口、成本與社會反彈`
- Before Description：`這週 AI 最值得看的三件大事，不只是 OpenAI 一口氣推出 GPT-5.6、ChatGPT Work、GPT-Live，更包括大廠開始面對 AI 成本失控、連馬斯克旗下 Tesla 也傳出限制員工 AI 工具預算，以及舊金山街頭與全美地方社區對 AI 競賽和資料中心的反彈同步升高。`
- After Description：`整理本週三項 AI 產業動態：OpenAI 推出 GPT-5.6 與 ChatGPT Work、企業開始控制 AI 成本，以及社會對 AI 競賽與資料中心的反彈。`
- 首段 After：將開頭第一句改為：`本週 AI 新聞聚焦三條產業主線：工作入口、企業成本，以及 AI 基礎建設帶來的社會反彈。`
- 內鏈：
  - OpenAI 產品段：`GPT-5.6 與 ChatGPT Work 比較` → `/articles/gpt-5-6-vs-chatgpt-work`
  - AI 成本段：`企業 AI 導入 ROI` → `/articles/ai-roi-challenge`
  - 文末延伸閱讀：`更多 AI 產業動態` → `/ai-news`

### 03｜`enterprise-ai-agent-guide`

**定位：需微調（Tier 1 主力頁：企業導入 AI Agent）**

- Primary：企業導入 AI Agent
- Secondary：AI Agent 導入流程、AI Agent vs RPA
- Before 顯示標題／SEO Title：`AI Agent 和一般 AI 工具有什麼不同？企業導入 AI Agent 前要準備的 3 個條件`
- After 顯示標題／H1：`企業導入 AI Agent 指南：流程、資料與權限 3 個條件`
- After SEO Title：`企業導入 AI Agent：流程、資料與權限完整指南`
- Before Description：`AI Agent 和 ChatGPT、傳統自動化差在哪裡？本文透過企業工作情境，說明 企業導入 AI Agent 的適用流程與限制，以及導入前必須確認的流程、資料、權限與人工接管條件。`
- After Description：`企業導入 AI Agent 前該準備什麼？從適用流程、資料可用性、系統權限到人工接管，整理導入步驟與 AI Agent、ChatGPT、RPA 的差異。`
- 首段 After：將首段最後一句改為：`本文聚焦企業導入 AI Agent 的評估與導入流程，帶你確認流程、資料、權限與人工接管條件。`
- 內鏈：
  - 首次解釋 Agent 處：`AI Agent 是什麼` → `/articles/what-is-ai-agent`
  - 「哪些流程適合」段：`AI Agent 工作流程` → `/articles/ai-agent-enterprise-workflow`
  - 「人工接管」段：`Human in the loop` → `/articles/human-in-the-loop-ai-agent`
  - 「評估效益」段或文末：`企業 AI 導入 ROI` → `/articles/ai-roi-challenge`

### 04｜`human-in-the-loop-ai-agent`

**定位：需微調（Tier 2 主力頁）**

- Primary：Human in the loop
- Secondary：人機協作 AI、AI Agent 風險
- Before 顯示標題／SEO Title：`Human in the loop 是什麼？為什麼不能完全放手給 AI Agent？`
- After 顯示標題／H1：`Human in the loop 是什麼？AI Agent 為何需要人類把關`
- After SEO Title：`Human in the loop 是什麼？AI Agent 人機協作指南`
- Before Description：`Human-in-the-loop 是什麼？這篇用 AI 新手也能懂的方式，帶你看懂為什麼 AI 越會做事，越需要人類在關鍵步驟介入、確認與負責。`
- After Description：`Human in the loop 是什麼？認識人機協作 AI 的設計方式、適合人工介入的高風險節點，以及企業使用 AI Agent 時的權責與審核原則。`
- 首段 After：在第一段後新增：`Human in the loop 是企業控制 AI Agent 風險的重要設計，讓人類在關鍵節點保留確認與決策權。`
- 內鏈：
  - 首次出現 AI Agent：`AI Agent 是什麼` → `/articles/what-is-ai-agent`
  - 「高風險動作」段：`企業導入 AI Agent 的權限與接管條件` → `/articles/enterprise-ai-agent-guide`
  - 「工具執行」段：`Tool Use 是什麼` → `/articles/what-is-ai-tool-use`

### 05｜`claude-fable-5-redeployment`

**定位：可維持主題，僅精簡（Tier 4 事件文）**

- Primary：Claude Fable 5
- Secondary：Claude Fable 5 重新部署、AI 安全限制
- Before 顯示標題／SEO Title：`Claude Fable 5 重新部署，一次看懂暫停原因、模型能力與安全限制`
- After 顯示標題／H1：`Claude Fable 5 重新部署：暫停原因與安全限制`
- After SEO Title：`Claude Fable 5 重新部署：原因、能力與安全限制`
- Before Description：`Claude Fable 5 為什麼發布後被暫停，又在 2026 年 7 月重新部署？本文整理 Fable 5 與 Mythos 5 差異、官方時間線、safeguards 更新、Opus 4.8 fallback 機制，以及使用者實際可能感受到的改變。`
- After Description：`Claude Fable 5 為何發布後暫停又重新部署？整理官方時間線、與 Mythos 5 的差異、安全分類器及 fallback 機制的更新。`
- 首段 After：不改敘事；在時間線前新增：`以下依時間線整理事件，並區分模型能力與安全政策兩種變化。`
- 內鏈：
  - 「人工把關／風險」段：`Human in the loop` → `/articles/human-in-the-loop-ai-agent`
  - 文末事件背景：`本週 AI：Fable 5 重新開放` → `/articles/ai-news-0629`

### 06｜`ai-news-0629`

**定位：需改（Tier 4 週報，縮短標題）**

- Primary：本週 AI 新聞 2026/06/29
- Secondary：Claude Fable 5、AI 算力、Codex
- Before 顯示標題／SEO Title：`VOL.004｜本週 AI 大小事：Claude Fable 5 重新開放、Meta 想出租算力、OpenAI 推出開發者硬體配件`
- After 顯示標題／H1：`本週 AI：Fable 5 回歸、Meta 算力與 Codex Micro`
- After SEO Title：`本週 AI 新聞：Fable 5、Meta 算力與 Codex Micro`
- Before Description：`本週最值得看的三件 AI 大事，不是單純哪家又發新產品，而是產業規則正在變。Anthropic 的 Fable 5 顯示前沿模型要先過治理這一關；Meta 傳出出租 AI 算力代表基建軍備賽開始轉向變現；OpenAI 的 Codex Micro 則透露 AI 工具競爭正延伸到工作流入口。`
- After Description：`本週 AI 新聞整理 Claude Fable 5 重新開放、Meta 算力變現與 Codex Micro，觀察模型治理、AI 基建與工作流程入口三條產業主線。`
- 首段 After：將第一句改為：`本週 AI 新聞聚焦模型治理、算力變現與工作流程入口三條產業主線。`
- 內鏈：
  - Fable 5 段：`Claude Fable 5 重新部署完整整理` → `/articles/claude-fable-5-redeployment`
  - Codex 段：`OpenAI Codex 團隊工作台` → `/articles/openai-codex-update`
  - 文末：`更多 AI 產業動態` → `/ai-news`

### 07｜`ai-agent-enterprise-workflow`

**定位：需微調（Tier 1 主力頁：AI Agent 工作流程）**

- Primary：AI Agent 工作流程
- Secondary：AI 自動化工作流程、AI Agent 應用
- Before 顯示標題／SEO Title：`不要只跟 AI 聊天，企業如何用 AI Agent 讓 AI 開始做事`
- After 顯示標題／H1：`AI Agent 工作流程：企業如何讓 AI 從聊天走向執行`
- After SEO Title：`AI Agent 工作流程：企業從聊天走向自動化執行`
- Before Description：`AI Agent 不只會回答問題，還能串接工具、查詢資料並執行流程。本文用企業客服、製造與金融情境，說明 AI Agent 和聊天型 AI 的差異，以及企業導入第一步該怎麼選。`
- After Description：`AI Agent 工作流程如何設計？用客服、製造與金融案例說明 AI 如何串接工具、查詢資料、執行任務，以及企業挑選第一條自動化流程的方法。`
- 首段 After：在第一段後新增：`本文聚焦 AI Agent 工作流程，說明企業如何把資料、工具、規則與人工審核串成可執行的任務。`
- 內鏈：
  - 首次解釋 Agent：`AI Agent 是什麼` → `/articles/what-is-ai-agent`
  - 「企業第一步」段：`企業導入 AI Agent 指南` → `/articles/enterprise-ai-agent-guide`
  - 「串接工具」段：`Tool Use 是什麼` → `/articles/what-is-ai-tool-use`
  - 「風險／審核」段：`Human in the loop` → `/articles/human-in-the-loop-ai-agent`

### 08｜`what-is-ai-tool-use`

**定位：需微調（Tier 2 主力頁）**

- Primary：Tool Use 是什麼
- Secondary：AI 工具使用、function calling
- Before 顯示標題／SEO Title：`Tool Use 是什麼？你的 AI 要會用工具，才能真的開始幫你做事`
- After 顯示標題／H1：`Tool Use 是什麼？AI 如何呼叫工具完成任務`
- After SEO Title：`Tool Use 是什麼？AI 呼叫工具與 API 的入門指南`
- Before Description：`Tool Use 是什麼？這篇用 AI 新手也能懂的方式，帶你理解 AI 為什麼不能只會聊天，還要會查資料、讀文件、叫工具，才有機會真的完成任務。`
- After Description：`Tool Use 是什麼？說明 AI 如何透過 API 與 function calling 查資料、讀文件和執行功能，以及導入工具使用時的權限與安全原則。`
- 首段 After：將第二段改為：`Tool Use（工具使用）讓 AI 能呼叫外部資料與功能，是 AI Agent 從回答問題走向完成任務的關鍵能力。`
- 內鏈：
  - 「AI Agent」說明：`AI Agent 是什麼` → `/articles/what-is-ai-agent`
  - 「組合流程」段：`AI Agent 工作流程` → `/articles/ai-agent-enterprise-workflow`
  - 「權限／高風險」段：`Human in the loop` → `/articles/human-in-the-loop-ai-agent`
  - 「讀取背景資料」段：`AI Context 是什麼` → `/articles/what-is-context`

### 09｜`claude-tag-slack-ai-agent`

**定位：需微調（Tier 3 產品文）**

- Primary：Claude Tag
- Secondary：Slack AI Agent、團隊型 AI Agent
- Before 顯示標題／SEO Title：`Claude Tag 是什麼？ Anthropic 把 AI agent 放進 Slack，這代表什麼？`
- After 顯示標題／H1：`Claude Tag 是什麼？Slack 團隊型 AI Agent 完整解析`
- After SEO Title：`Claude Tag 是什麼？Slack 團隊型 AI Agent 解析`
- Before Description：`Claude Tag 是 Anthropic 推出的 Slack 團隊型 AI agent，讓團隊可以在頻道中 @Claude 並委派任務。這文用白話解析 Claude Tag 和一般聊天機器人、Claude in Slack 的差異，以及企業導入前該注意的權限與適用情境。`
- After Description：`Claude Tag 是 Anthropic 推出的 Slack 團隊型 AI Agent。本文比較它與聊天機器人、Claude in Slack 的差異，並整理適用情境與權限風險。`
- 首段 After：在第一段後新增：`它屬於產品型 Agent 應用案例，重點在多人協作、工作脈絡與任務推進，而非一般問答。`
- 內鏈：
  - 首次出現 Agent：`AI Agent 是什麼` → `/articles/what-is-ai-agent`
  - 「團隊工作台」段：`Claude Cowork` → `/articles/what-is-claude-cowork`
  - 「權限」段：`Human in the loop` → `/articles/human-in-the-loop-ai-agent`

### 10｜`ai-news-0622`

**定位：需改（Tier 4 週報，縮短標題）**

- Primary：本週 AI 新聞 2026/06/22
- Secondary：AI 模型監管、Gemini、AI 成本
- Before 顯示標題／SEO Title：`VOL.003｜本週 AI 大小事：最強模型先過白宮、Gemini 3.5 Pro 踩煞車？AI 成本開始轉嫁到你身上`
- After 顯示標題／H1：`本週 AI：模型監管、Gemini 延後與 AI 成本外溢`
- After SEO Title：`本週 AI 新聞：模型監管、Gemini 延後與成本外溢`
- Before Description：`AI 產業動盪：最強模型面臨政策監管、Google 推遲 Gemini 3.5 Pro 與人才流失，AI 成本亦開始轉嫁消費者。帶您掌握 AI 從功能競賽轉向政策與成本角力的新階段`
- After Description：`整理本週 AI 模型監管、Gemini 3.5 Pro 延後與人才變動，以及 AI 基建成本轉嫁消費者的趨勢，掌握政策與成本角力。`
- 首段 After：將首句改為：`本週 AI 新聞顯示產業焦點正從功能競賽，轉向模型監管、人才穩定與成本外溢。`
- 內鏈：
  - 模型安全段：`Human in the loop` → `/articles/human-in-the-loop-ai-agent`
  - 成本段：`企業 AI 導入 ROI` → `/articles/ai-roi-challenge`
  - 文末：`更多 AI 產業動態` → `/ai-news`

### 11｜`ai-roi-challenge`

**定位：需改（Tier 2 主力頁：企業 AI 導入 ROI）**

- Primary：企業 AI 導入 ROI
- Secondary：企業導入 AI、AI 導入成效
- Before 顯示標題：`為什麼企業 AI 導入做不出 ROI？88% 企業在用，只有 6% 真的賺到，企業 AI 導入該怎麼做？`
- Before SEO Title：`為什麼企業 AI導入做不出 ROI？88% 企業在用，只有 6% 真的賺到，企業 AI 導入該怎麼做？`
- After 顯示標題／H1：`企業 AI 導入 ROI 怎麼算？從場景選擇到成效驗收`
- After SEO Title：`企業 AI 導入 ROI：場景選擇與成效驗收指南`
- Before Description：`企業 AI 採用率高，卻常看不到 ROI？從全球與台灣數據解析 企業 AI 導入卡關原因，並提供中小企業可執行的流程檢核與改善方法。`
- After Description：`企業 AI 導入為何看不到 ROI？從場景選擇、流程指標、試點週期與負責人制度，整理中小企業可執行的成效驗收方法。`
- 首段 After：
  - 將首段第一句改為：`企業 AI 導入 ROI 不是看員工用了多少工具，而是看特定流程的時間、成本、品質或營收是否改善。`
  - 將「這不是你家特別爛」改為：`這不是單一企業的問題，而是多數 AI 導入缺乏場景、流程與成效指標的共同現象。`
- 內鏈：
  - 「先選流程」段：`AI Agent 工作流程` → `/articles/ai-agent-enterprise-workflow`
  - 「導入準備」段：`企業導入 AI Agent 指南` → `/articles/enterprise-ai-agent-guide`
  - 文末 CTA：`AI 解決方案` → `/solutions`

### 12｜`what-is-llm`

**定位：需改（Tier 2 主力頁：LLM 是什麼）**

- Primary：LLM 是什麼
- Secondary：大型語言模型是什麼、ChatGPT
- Before 顯示標題／SEO Title：`LLM 是什麼？怎麼樣能讓 ChatGPT 的回答都符合我想要的答案？`
- After 顯示標題／H1：`LLM 是什麼？大型語言模型如何生成答案`
- After SEO Title：`LLM 是什麼？大型語言模型與 ChatGPT 入門指南`
- Before Description：`LLM 是什麼？如何讓 ChatGPT 的回答符合你的期待？本文帶你搞懂大型語言模型，並學會設計有效任務，輕鬆駕馭 AI 聊天工具。`
- After Description：`LLM 是什麼？用白話說明大型語言模型如何預測文字、它與 ChatGPT 的差異、常見限制，以及上下文為何會影響回答品質。`
- 首段 After：將 LLM 定義句提前為首句：`LLM 是 Large Language Model 的縮寫，中文稱為大型語言模型，是 ChatGPT 等生成式 AI 的核心技術。`
- 內鏈：
  - 「上下文」段：`Context 是什麼` → `/articles/what-is-context`
  - 「LLM 與 Agent」延伸段：`AI Agent 是什麼` → `/articles/what-is-ai-agent`
  - 「使用外部資料」段：`Tool Use 是什麼` → `/articles/what-is-ai-tool-use`

### 13｜`claude-design-update-0617`

**定位：可維持主題，微調用語（Tier 3 產品文）**

- Primary：Claude Design
- Secondary：AI 設計工作流程
- Before 顯示標題／SEO Title：`Claude Design 更新四大重點，如何串聯設計工作流減少重工`
- After 顯示標題／H1：`Claude Design 更新 4 大重點：串聯設計工作流程`
- After SEO Title：`Claude Design 更新：4 大功能與設計工作流程`
- Before Description：`Anthropic 在 2026 年 6 月 17 日更新 Claude Design，重點不只是生成版型，而是把設計串成同一條工作流。這篇用白話帶你看懂 Claude Design 更新四大重點以及 Claude Design 如何把品牌一致的內容製作流程變快。`
- After Description：`整理 Claude Design 四項更新：design system、Claude Code 交接、日常編修與多格式輸出，觀察 AI 如何減少設計工作流程重工。`
- 首段 After：在第一段後新增：`本文聚焦 Claude Design 如何串聯設計工作流程，而不是把它包裝成通用 AI Agent 教學。`
- 內鏈：
  - 「Claude Code／工作台」段：`Claude Cowork` → `/articles/what-is-claude-cowork`
  - 「工作流程」段：`AI Agent 工作流程` → `/articles/ai-agent-enterprise-workflow`

### 14｜`ai-news-0615`

**定位：需改（Tier 4 週報，縮短標題）**

- Primary：本週 AI 新聞 2026/06/15
- Secondary：Claude 管制、Siri AI、Agent 安全
- Before 顯示標題：`VOL.002｜本週 AI 大小事：Claude 模型一推出就被管制、Siri 砍掉重練重新出發、Google 開始防範失控 Agent`
- Before SEO Title：`02期｜本週 AI 大小事：Claude 模型一推出就被管制、Siri 砍掉重練重新出發、Google 開始防範失控 Agent`
- After 顯示標題／H1：`本週 AI：Claude 管制、Siri 重做與 Agent 安全`
- After SEO Title：`本週 AI 新聞：Claude 管制、Siri 與 Agent 安全`
- Before Description：`Claude 最強模型遭國安管制、Apple Siri AI 砍掉重練，以及 Google DeepMind 針對 AI Agent 的資安防範規劃。深入了解 AI 進入可控與戰略資源化的新階段。`
- After Description：`整理本週 Claude 模型管制、Apple Siri AI 架構重做，以及 Google DeepMind 對自主 Agent 的安全規劃，觀察 AI 治理趨勢。`
- 首段 After：將第一句改為：`本週 AI 新聞聚焦模型管制、系統級 AI 與自主 Agent 安全三條主線。`
- 內鏈：
  - Siri 段：`Siri AI 與 Apple Intelligence` → `/articles/apple-intelligence-siri-ai`
  - Agent 安全段：`Human in the loop` → `/articles/human-in-the-loop-ai-agent`
  - 文末：`更多 AI 產業動態` → `/ai-news`

### 15｜`microsoft-copilot-cowork`

**定位：需微調（Tier 3 產品比較文）**

- Primary：Copilot Cowork
- Secondary：Copilot Cowork vs Claude Cowork、企業 AI Agent
- Before 顯示標題／SEO Title：`微軟推出 Copilot Cowork 代表什麼？平均成本比 Claude Cowork 低 30%?`
- After 顯示標題／H1：`Copilot Cowork 是什麼？與 Claude Cowork 功能比較`
- After SEO Title：`Copilot Cowork vs Claude Cowork：功能與成本比較`
- Before Description：`Copilot Cowork 在 2026 年 6 月 16 日正式上市。究竟它和一般 Copilot、Microsoft Scout有什麼不同？什麼讓它成為值得單獨關注的企業 agent 產品？`
- After Description：`Copilot Cowork 是什麼？比較它與 Microsoft 365 Copilot、Scout、Claude Cowork 的任務能力、企業權限、稽核與成本差異。`
- 首段 After：在官方公告後新增：`本文會分別比較產品定位、任務能力、企業治理與成本，不把官方宣稱直接當成導入結論。`
- 內鏈：
  - 比較段：`Claude Cowork 完整介紹` → `/articles/what-is-claude-cowork`
  - 「企業 agent」段：`企業導入 AI Agent 指南` → `/articles/enterprise-ai-agent-guide`
  - 「長任務」段：`AI Agent 工作流程` → `/articles/ai-agent-enterprise-workflow`

### 16｜`ai-news-0608`

**定位：需改（Tier 4 週報，縮短標題）**

- Primary：本週 AI 新聞 2026/06/08
- Secondary：Siri AI、Amazon AI、ChatGPT
- Before 顯示標題：`VOL.001｜AI 大小事掌握新趨勢：Apple 補上 Siri AI、Amazon 繼續燒錢、ChatGPT 想變成超級入口`
- Before SEO Title：`01期｜本週 AI 大小事：Apple 補上 Siri AI，Amazon 繼續燒錢，ChatGPT 想變成超級入口`
- After 顯示標題／H1：`本週 AI：Siri AI、Amazon 算力與 ChatGPT 入口戰`
- After SEO Title：`本週 AI 新聞：Siri、Amazon 算力與 ChatGPT 入口`
- Before Description：`上週 AI 焦點：Apple Siri AI 變身手機入口、Amazon 砸 175 億強化基建、ChatGPT 挑戰超級應用。AI 已進化為深度融入工作流程的「入口」與「基建」，掌握這場關鍵競爭新格局。`
- After Description：`整理本週 Siri AI 與 Apple Intelligence、Amazon AI 基建投資，以及 ChatGPT 從聊天工具走向工作入口的三項產業動態。`
- 首段 After：將第一句改為：`本週 AI 新聞從系統入口、算力基建與工作平台三個角度，看 AI 如何融入日常工具。`
- 內鏈：
  - Siri 段：`Siri AI 與 Apple Intelligence` → `/articles/apple-intelligence-siri-ai`
  - ChatGPT 工作入口段：`AI Agent 是什麼` → `/articles/what-is-ai-agent`
  - 文末：`更多 AI 產業動態` → `/ai-news`

### 17｜`apple-intelligence-siri-ai`

**定位：需微調（Tier 3 產品文）**

- Primary：Apple Intelligence
- Secondary：Siri AI、系統級 AI
- Before 顯示標題／SEO Title：`Apple 推出的 Siri AI 和 Apple Intelligence 到底想改變什麼？`
- After 顯示標題／H1：`Apple Intelligence 與 Siri AI 是什麼？功能與定位解析`
- After SEO Title：`Apple Intelligence 與 Siri AI：功能與定位解析`
- Before Description：`Apple Siri AI 與 Apple Intelligence 將 AI 化為系統底層，融入日常 App，不再是單一工具，而是你的自動化幫手。看 Apple 如何透過整合，重新定義你的 AI 使用體驗。`
- After Description：`Apple Intelligence 與 Siri AI 有何不同？整理系統級 AI、App 整合與情境理解能力，說明 Apple 想如何改變日常操作體驗。`
- 首段 After：在第一段後新增：`本文會先區分 Apple Intelligence 與 Siri AI 的定位，再說明它們如何透過系統與 App 整合工作。`
- 內鏈：
  - 產品發布背景：`本週 AI：Siri 與 ChatGPT 入口戰` → `/articles/ai-news-0608`
  - 「自動化幫手」段：`AI Agent 是什麼` → `/articles/what-is-ai-agent`

### 18｜`what-is-claude-cowork`

**定位：需改（Tier 3 產品主力頁）**

- Primary：Claude Cowork
- Secondary：Claude Cowork 適用工作、Agentic AI
- Before 顯示標題／SEO Title：`Claude Cowork 讓企業 AI 從聊天框走向工作系統，什麼樣的工作適合給 Claude Cowork 做？`
- After 顯示標題／H1：`Claude Cowork 是什麼？適用工作與導入條件`
- After SEO Title：`Claude Cowork 是什麼？功能、適用工作與導入條件`
- Before Description：`Claude Cowork 產品指南的重點，不只是推出一個新 AI 工具，而是把 AI 從聊天框推向企業工作系統。這篇導讀整理它對知識工作者、團隊流程與企業導入 AI 的意義。`
- After Description：`Claude Cowork 是什麼？比較它與 Claude Chat、Claude Code 的差異，並整理適合交給 Cowork 的任務、工作流程與企業導入條件。`
- 首段 After：將首句改為：`Claude Cowork 是 Anthropic 面向多步驟工作任務的 Agentic AI 產品，目標是跨檔案與應用程式完成具體成果。`
- 內鏈：
  - 「工作流程」段：`AI Agent 工作流程` → `/articles/ai-agent-enterprise-workflow`
  - 「企業導入」段：`企業導入 AI Agent 指南` → `/articles/enterprise-ai-agent-guide`
  - 產品比較段：`Copilot Cowork 比較` → `/articles/microsoft-copilot-cowork`

### 19｜`microsoft-ai-system`

**定位：需微調（Tier 3 產品／產業文）**

- Primary：Microsoft AI 模型
- Secondary：MAI 模型、Microsoft Foundry
- Before 顯示標題／SEO Title：`Microsoft 一口氣推出 7 款 AI 模型，微軟為什麼開始打造自己的 AI 軍團？`
- After 顯示標題／H1：`Microsoft 推出 7 款 AI 模型：MAI 模型與企業布局`
- After SEO Title：`Microsoft 7 款 AI 模型：MAI 與企業生態布局`
- Before Description：`微軟近期推出 7 款 AI 模型，涵蓋推理、影像與程式開發等多種應用，目的在強化企業生態系主導權。此舉顯示 AI 產業正從單一模型競爭，轉向更實際的企業部署與基礎設施整合。未來....`
- After Description：`整理 Microsoft 7 款 MAI 模型的推理、影像、語音與開發能力，並分析微軟如何透過 Foundry 強化企業部署與生態系主導權。`
- 首段 After：在第一段後新增：`本文聚焦 MAI 模型組合與企業部署意義，不把單次產品發布延伸成通用 AI Agent 教學。`
- 內鏈：
  - 「企業工作系統」段：`Copilot Cowork` → `/articles/microsoft-copilot-cowork`
  - 「企業部署」段：`企業導入 AI Agent 指南` → `/articles/enterprise-ai-agent-guide`

### 20｜`openai-codex-update`

**定位：需微調（Tier 3 產品主力頁）**

- Primary：OpenAI Codex
- Secondary：AI coding agent、Codex plugins
- Before 顯示標題／SEO Title：`OpenAI Codex 如何讓 AI coding agent 從工程師工具變成團隊工作台`
- After 顯示標題／H1：`OpenAI Codex 是什麼？從 Coding Agent 到團隊工作台`
- After SEO Title：`OpenAI Codex 是什麼？Coding Agent 與團隊工作台`
- Before Description：`OpenAI 發布 Codex for every role, tool, and workflow，重點不只是讓 AI 寫程式，而是透過插件 Codex plugins、Sites 與 annotations，把 Codex 從工程師工具推向更多團隊的工作台。`
- After Description：`OpenAI Codex 是什麼？整理 Codex plugins、Sites 與 annotations，說明 Coding Agent 如何從工程師工具走向跨職能團隊工作台。`
- 首段 After：在第一段後新增：`本文以 Codex 產品功能為主，不承接「AI Agent 工具」這個泛用核心詞。`
- 內鏈：
  - 「呼叫工具／Plugins」段：`Tool Use 是什麼` → `/articles/what-is-ai-tool-use`
  - 「工作流程」段：`AI Agent 工作流程` → `/articles/ai-agent-enterprise-workflow`
  - 「審核流程」段：`Human in the loop` → `/articles/human-in-the-loop-ai-agent`

### 21｜`ai-native-startup`

**定位：需改（Tier 3 趨勢文，標題過長）**

- Primary：AI-Native Startup
- Secondary：AI 原生新創、AI 創業
- Before 顯示標題／SEO Title：`AI 創業正夯，Claude 官方告訴你 AI 原生新創 AI-Native Startup 真正的瓶頸不是技術`
- After 顯示標題／H1：`AI-Native Startup 是什麼？AI 原生新創的 4 個階段`
- After SEO Title：`AI-Native Startup：AI 原生新創的 4 個成長階段`
- Before Description：`Anthropic 的 The Founder's Playbook 不只是在介紹 Claude 工具，而是在提醒創業者：當 AI 讓建構變便宜，真正稀缺的會變成判斷力、驗證能力與系統設計能力。`
- After Description：`AI-Native Startup 是什麼？依 Anthropic 創業手冊整理點子、MVP、上線與規模化四階段，以及 AI 原生新創常見的驗證與治理風險。`
- 首段 After：將第一句改為：`AI-Native Startup（AI 原生新創）是把 AI 能力納入產品、營運與組織設計的新創公司，而不只是使用 AI 工具。`
- 內鏈：
  - 「驗證與指標」段：`企業 AI 導入 ROI` → `/articles/ai-roi-challenge`
  - 「營運流程」段：`AI Agent 工作流程` → `/articles/ai-agent-enterprise-workflow`
  - 「Claude 工具」段：`Claude Cowork` → `/articles/what-is-claude-cowork`

### 22｜`what-is-context`

**定位：需微調（Tier 2 主力頁）**

- Primary：AI 上下文是什麼
- Secondary：Context 是什麼、AI 記憶
- Before 顯示標題／SEO Title：`Context 是什麼？AI 有時懂你，有時又像失憶，可能是你的上下文不夠清楚`
- After 顯示標題／H1：`AI 上下文 Context 是什麼？它和記憶有何不同`
- After SEO Title：`AI 上下文是什麼？Context 與記憶的差異`
- Before Description：`Context 是什麼？這篇用 AI 新手也能懂的方式，帶你看懂 AI 為什麼有時候像記得你、有時候又像失憶，並理解上下文在 AI 回答品質裡扮演的角色。`
- After Description：`AI 上下文是什麼？說明 Context 與長期記憶的差異、上下文如何影響模型回答，以及提供背景資料時應避免太少或太亂。`
- 首段 After：將定義提前為首句：`AI 上下文（Context）是模型在當次任務中看得到、用得到的背景資料、指令與限制條件。`
- 內鏈：
  - 「模型如何回答」段：`LLM 是什麼` → `/articles/what-is-llm`
  - 「工具讀取資料」段：`Tool Use 是什麼` → `/articles/what-is-ai-tool-use`
  - 「多步驟任務」段：`AI Agent 是什麼` → `/articles/what-is-ai-agent`

### 23｜`what-is-ai-agent`

**定位：需微調（Tier 1 唯一主力頁：AI Agent 是什麼）**

- Primary：AI Agent 是什麼
- Secondary：AI Agent vs ChatGPT、AI Agent 應用
- Before 顯示標題／SEO Title：`AI Agent 是什麼？從聊天機器人到會做事的 AI 助手`
- After 顯示標題／H1：`AI Agent 是什麼？與 ChatGPT 的差異、原理與應用`
- After SEO Title：`AI Agent 是什麼？與 ChatGPT 差異及應用指南`
- Before Description：`AI Agent 是什麼？這篇用 AI 新手也能懂的方式，帶你看懂 AI Agent 和聊天機器人的差別，以及它如何在工作流程裡幫你規劃、使用工具、完成任務。`
- After Description：`AI Agent 是什麼？比較 AI Agent 與 ChatGPT、聊天機器人的差異，並說明任務規劃、工具使用、常見應用及企業導入前的基本觀念。`
- 首段 After：在第一段最前新增：`AI Agent 是能為了目標規劃步驟、使用工具並持續推進任務的 AI 系統，不只是回答問題的聊天機器人。`
- 內鏈：
  - 「工作流程 Agent」段：`AI Agent 工作流程` → `/articles/ai-agent-enterprise-workflow`
  - 「企業導入」段：`企業導入 AI Agent 指南` → `/articles/enterprise-ai-agent-guide`
  - 「使用工具」段：`Tool Use 是什麼` → `/articles/what-is-ai-tool-use`
  - 「人工審核」段：`Human in the loop` → `/articles/human-in-the-loop-ai-agent`

---

## 3. 內鏈執行總表

### 核心入口應收到的內鏈

| 目標文章 | 建議來源數 | 主要來源 |
|----------|------------|----------|
| `what-is-ai-agent` | 10+ | Agent、產品、週報與基礎概念文 |
| `enterprise-ai-agent-guide` | 6+ | 工作流程、ROI、Cowork、Microsoft 文 |
| `ai-agent-enterprise-workflow` | 10+ | Agent 定義、Tool Use、產品與企業文 |
| `human-in-the-loop-ai-agent` | 7+ | 導入、Tool Use、Codex、風險新聞 |
| `what-is-ai-tool-use` | 6+ | Agent、LLM、Context、Codex |
| `ai-roi-challenge` | 4+ | 企業導入、週報、AI-Native Startup |

### 內鏈實作規則

1. 同一目標在同一篇文章最多連一次；現有 `enterprise-ai-agent-guide` 重複連到 workflow 的情況需去重。
2. Anchor 使用自然語句，不用每次完全相同。
3. 優先放在首次出現概念的正文，不把所有連結堆在文末。
4. 週報只連向深度文章與 `/ai-news`，不讓週報承接常青主詞。
5. 新缺口文（AI Agent 工具、應用案例、vs ChatGPT）尚未上線前，不建立空連結；上線後再補第二輪內鏈。

## 4. 本文件刻意未包含的變更

以下應另開規格，不與本次 23 篇文章混在一起：

- 首頁、`/ai-news`、`/courses`、`/solutions`、`/about` 的前台文案。
- 尚未存在的缺口文章全文與 URL。
- 品牌字串統一、favicon／manifest、舊圖片壓縮。
- 分類 slug 小寫化。
- 文章版面、元件或視覺樣式調整。

## 5. 建議審核與上線順序

1. **第一批：8 篇主力常青文**  
   `what-is-ai-agent`、`enterprise-ai-agent-guide`、`ai-agent-enterprise-workflow`、`human-in-the-loop-ai-agent`、`what-is-ai-tool-use`、`what-is-llm`、`what-is-context`、`ai-roi-challenge`
2. **第二批：10 篇產品／趨勢文**  
   GPT-5.6、Claude、Microsoft、Apple、Codex、AI-Native Startup 等。
3. **第三批：5 篇週報**  
   只縮標題、整理 Description、補深度內鏈。
4. 每批上線前先匯出 CMS 備份；上線後抽查 title、H1、canonical、description 與內鏈。

## 6. 實作前需由你確認的兩個選項

1. **顯示標題是否一併改？**  
   建議：是。這會改文章頁 H1 與列表卡片；若選否，就只改 `seoTitle`／`seoDescription`／首段／內鏈。
2. **週報系列格式是否統一？**  
   建議：統一成「本週 AI：三個主題」，VOL 編號保留在內文或標籤，不放 SEO Title。

除上述兩項外，沒有阻塞性疑問；逐篇修改內容與內鏈位置已可依本文件直接執行。
