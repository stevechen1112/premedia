# PRE MEDIA 文章前台 SEO 變更規格（逐篇 Before／After＋學習說明）

| 項目 | 說明 |
|------|------|
| 文件日期 | 2026-07-14（學習說明補強同日） |
| 資料基準 | 生產環境 23 篇已發布文章 |
| 文件用途 | 審核「會改什麼」＋說明「為什麼這樣改」；**已於 2026-07-14 套用至生產 CMS** |
| 實作階段 | Phase 2b（`premedia-backend/scripts/phase2b-seo-content.js`） |
| 核心原則 | 一頁一主詞；週報不搶常青教學詞；只連向真正相關內容 |
| 怎麼讀 | 先讀「學習導讀」→ 再看逐篇的 **為什麼這樣改** → 最後才看 Before／After 字句 |


## 學習導讀｜為什麼 SEO 要這樣改（先讀這段）

這次大改不是「把關鍵字塞進標題」而已。你可以把搜尋引擎想成一個很忙的圖書館員：它要在一秒內判斷「這頁在回答什麼問題」，並決定要不要把這頁排到搜尋結果前面。我們改的每一項，都是在幫它更快、更準地做這件事。

### 五種改動各自解決什麼問題

| 改什麼 | 使用者／Google 看得到嗎 | 為什麼要改 |
|--------|-------------------------|------------|
| **Primary 關鍵字** | 間接（透過標題、首段、內文） | 一頁只回答一個主要搜尋意圖。若兩頁搶同一主詞，Google 不知道該推哪頁，兩邊都變弱（這叫 **keyword cannibalization／關鍵字互搶**）。 |
| **顯示標題／H1** | 前台列表＋文章頁大標 | H1 是頁面主題的「正式宣告」。標題太長、太文青、或主詞放後面，人類與爬蟲都較難一眼抓到主題。 |
| **SEO Title** | 搜尋結果藍字連結（可與 H1 略不同） | 搜尋結果空間有限（約 50–60 字）。超過會被截斷；截斷點若落在主詞後面，點擊率會掉。 |
| **SEO Description** | 搜尋結果灰字摘要 | 不一定直接影響排名，但影響「要不要點進來」。應含主詞＋利益點，單行、可讀。換行與「未來…」這類截斷會顯得不專業。 |
| **首段** | 文章開頭＋爬蟲常抽摘要 | Google 很看重頁面開頭是否快速對題。首段若不出現主詞、或先講故事太久，主題訊號會變弱。 |
| **內鏈** | 文章內可點連結 | 告訴 Google「這幾頁主題相關」；也把讀者從新聞／產品文導向你真正想排名的常青頁（pillar）。硬塞無關連結沒幫助，還傷體驗。 |

### Tier 是什麼？為什麼週報不能搶「AI Agent 是什麼」

- **Tier 1／2（常青）**：長期都有人搜，例如「AI Agent 是什麼」「企業導入 AI Agent」。這些頁值得反覆優化、累積內鏈。
- **Tier 3（產品）**：Claude Cowork、Copilot Cowork 等。有搜尋量，但產品生命週期短，標題要含產品名，不要硬搶通用 Agent 定義詞。
- **Tier 4（週報／事件）**：本週新聞、Fable 5 暫停等。流量來得快去得也快。若週報標題寫成「AI Agent 是什麼」，會跟教學頁互搶，結果兩邊都排不好。

### 三個你這次一定要記住的判斷句

1. **先問：這頁要成為哪個搜尋問題的標準答案？** → 那就是 Primary。  
2. **標題與首段必須讓人 3 秒內看出答案方向。**  
3. **內鏈是把流量與權重「導向你想養大的頁」，不是裝飾。**

---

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

<details>
<summary><strong>為什麼這樣改（點開學習）</strong></summary>

- **Primary 選產品比較詞，不選「AI Agent vs ChatGPT」：** 這篇比較的是 GPT-5.6 與 ChatGPT Work 兩項產品，不是通用「Agent 對 ChatGPT」教學。若硬搶後者，會跟 `what-is-ai-agent` 互搶，兩頁都變弱。
- **標題拿掉「一次看懂 OpenAI 這次更新」：** 「這次更新」是新聞口吻、時效短，且主詞被擠到前面後仍偏長。改成「功能與使用情境比較」直接對應搜尋意圖（比較型查詢）。
- **Description 縮短並具體化：** Before 列太多產品名（Sol／Terra／Luna／Chat／Codex），摘要變雜訊。After 先講清楚「比什麼」，點擊動機更明確。
- **首段補評估者視角：** 讓進來的人立刻知道「這頁能幫我做產品選型」，不是另一篇產業評論。
- **內鏈邏輯：** 產品文 → 定義頁／流程頁／Codex 專文。讀者若卡住概念，有地方深讀；常青頁也收到權重。

</details>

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

<details>
<summary><strong>為什麼這樣改（點開學習）</strong></summary>

- **這是週報（Tier 4）：** 目標不是長期排名「AI Agent 是什麼」，而是讓當期事件可讀、可分享，並把人導向深度文。
- **標題從 60+ 字砍到約 25 字：** 搜尋結果與手機列表會截斷；VOL 編號＋三個長事件名塞在一起，SERP 幾乎只剩「VOL.005｜本週…」。縮短後主事件仍在，點擊率通常更好。
- **VOL 從 SEO Title 拿掉：** 系列編號對內部有用，對搜尋用戶幾乎無意義；改放內文或標籤即可。
- **Description 只留三件事：** Before 是長句堆砌；After 用「整理本週三項…」結構，掃讀更容易。
- **內鏈到深度文與 `/ai-news`：** 週報是入口，不是終點。OpenAI 細節 → 專文；成本討論 → ROI 文；列表 → `/ai-news`。

</details>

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

<details>
<summary><strong>為什麼這樣改（點開學習）</strong></summary>

- **這是 Tier 1 商業頁：** 「企業導入 AI Agent」商業意圖強（可能轉成諮詢／方案），必須清楚宣告。
- **Before 標題把主詞放後半：** 前半是「和一般 AI 工具有什麼不同」（比較／定義意圖），後半才是導入。Google 與讀者可能以為這是定義文，跟 `what-is-ai-agent` 重疊。After 把「企業導入 AI Agent」置前，頁面角色立刻分開。
- **Description 以「導入前該準備什麼」開場：** 對齊決策者搜尋語氣；並保留 vs ChatGPT／RPA 作為 secondary 覆蓋。
- **首段明確說「聚焦導入，不重複定義」：** 主動把定義任務讓給 `what-is-ai-agent`，這是反互搶的寫作技巧。
- **內鏈形成決策路徑：** 定義 → 流程 → 人機把關 → ROI。這是企業買家真實閱讀順序。

</details>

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

<details>
<summary><strong>為什麼這樣改（點開學習）</strong></summary>

- **Primary 鎖定 HITL 概念詞：** 這是專業但仍有搜尋量的常青詞；同時用「人機協作 AI」「AI Agent 風險」當 secondary 擴大覆蓋。
- **標題微調「為何需要人類把關」：** 把抽象縮寫翻成企業能理解的利益／風險語言，仍保留英文主詞（搜尋常混用中英）。
- **Description 補「權責與審核」：** 企業搜尋 HITL 常是因為資安／合規焦慮，不只好奇名詞。
- **首段點出「風險控制設計」：** 讓主題從「科普」升級成「治理方法」，與導入指南互補、不互搶定義。
- **內鏈：** 定義頁補背景；導入指南補落地；Tool Use 補「工具一開就有風險」的技術脈絡。

</details>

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

<details>
<summary><strong>為什麼這樣改（點開學習）</strong></summary>

- **事件文精簡即可，不必大改主題：** Primary 就是產品事件名「Claude Fable 5」。
- **標題刪「一次看懂」等填充語：** 不增加資訊量，卻佔字數。保留「暫停原因與安全限制」才是搜尋者真正想知道的。
- **Description 去掉過長機制清單：** Before 把 Mythos、safeguards、fallback 全塞進摘要；After 仍覆蓋但更可讀。
- **首段區分「能力 vs 政策」：** 幫讀者建立閱讀框架，也降低誤解成「模型大升級」的期待。
- **內鏈到 HITL 與當期週報：** 事件 → 治理概念；事件 → 週報脈絡。不連到「AI Agent 是什麼」以免事件文搶教學詞。

</details>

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

<details>
<summary><strong>為什麼這樣改（點開學習）</strong></summary>

- **與其他週報同一套規則：** 縮標題、去 VOL、三主題、導向深度文。
- **為什麼連 Fable 5 專文而不是定義文：** 當期最大事件已有深度文，週報應分流到專文，避免週報自己變成「Fable 5 百科」。
- **Codex 連產品文：** 硬體／Codex Micro 屬於產品線延伸，給專文承接長期搜尋。

</details>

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

<details>
<summary><strong>為什麼這樣改（點開學習）</strong></summary>

- **Before 標題像口號，不像搜尋查詢：** 「不要只跟 AI 聊天」有傳播力，但搜尋量與意圖對齊較弱。人們較常搜「AI Agent 工作流程／自動化流程」。
- **把 Primary 放到標題最前：** 這頁的角色是「怎麼設計流程」，不是「Agent 定義」也不是「要不要導入」。三頁分工：定義／導入／流程。
- **Description 問句開頭「如何設計」：** 對齊 how-to 意圖；並點出產業案例，提高點擊。
- **首段直接說「本文聚焦工作流程」：** 再次用文案邊界防互搶。
- **內鏈四向：** 定義、導入、Tool Use、HITL——剛好組成 Agent 落地的技術＋治理拼圖。

</details>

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

<details>
<summary><strong>為什麼這樣改（點開學習）</strong></summary>

- **保留「Tool Use 是什麼」定義結構：** 這是正確的常青句型（What is X）。
- **後半從口號改成機制說明：** 「才能真的開始幫你做事」情緒好但資訊少；「呼叫工具與 API」對齊真實搜尋／學習目標。
- **Description 補 API／function calling：** 進階讀者會用這些詞搜；同時仍白話解釋。
- **首段點明「是 Agent 的能力元件，不是 Agent 本體」：** 防止這頁被誤當成 Agent 定義頁。
- **內鏈到 Context：** Tool Use 常要讀檔／查資料，上下文品質直接影響工具呼叫成敗——這是概念叢集，不是硬塞。

</details>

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

<details>
<summary><strong>為什麼這樣改（點開學習）</strong></summary>

- **Primary 是產品名 Claude Tag：** 產品文必須讓產品名可被搜到；「這代表什麼」太虛。
- **標題加上「Slack 團隊型 AI Agent」：** 補使用場景與品類，長尾搜尋（Slack AI agent）較容易對上，但仍不搶通用「AI Agent 是什麼」。
- **首段標明「產品案例，非通用教學」：** 主動降權通用意圖，保護定義頁。
- **內鏈 Claude Cowork：** 同品牌產品線互連，方便比較選型。

</details>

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

<details>
<summary><strong>為什麼這樣改（點開學習）</strong></summary>

- **週報標準作業：** 縮短、三主題、不塞教學主詞。
- **內鏈 HITL／ROI：** 本週主題是監管與成本——對應治理與成效頁，比連定義頁更貼題。

</details>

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

<details>
<summary><strong>為什麼這樣改（點開學習）</strong></summary>

- **Before 標題資訊過載：** 問句＋兩個百分比＋「該怎麼做」全塞，超過 55 字，手機必截斷；百分比也容易過時。
- **After 改成「ROI 怎麼算／場景到驗收」：** 對齊決策搜尋（how to measure），比聳動統計更耐看、更常青。
- **百分比可留在內文當證據，不放標題：** 標題負責意圖，內文負責說服。
- **首段改「ROI 定義」＋去掉「你家特別爛」：** 前者建立專業框架；後者口吻傷品牌信任，也不利分享。
- **內鏈到流程／導入／solutions：** ROI 文的下一步通常是「怎麼做」與「找方案」，這是轉換路徑設計。

</details>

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

<details>
<summary><strong>為什麼這樣改（點開學習）</strong></summary>

- **Before 標題後半搶到「如何讓 ChatGPT 符合答案」：** 那是提示工程／使用技巧意圖，會稀釋「LLM 是什麼」定義意圖。
- **After 回到定義＋原理：** 定義頁要先贏「是什麼」，技巧可當 secondary 或另開文。
- **首段把定義句提前：** 很多原文先講使用情境才定義；SEO 與教學都建議「先定義再展開」。
- **Description 去掉換行、補限制與 Context：** 單行、完整；並為內鏈到 Context／Tool Use 鋪路。
- **內鏈 Agent／Tool Use：** 告訴讀者「LLM 之上還有 Agent／工具」——這是主題叢集，不是離題。

</details>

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

<details>
<summary><strong>為什麼這樣改（點開學習）</strong></summary>

- **產品更新文：保留產品名＋更新重點即可。**
- **「工作流」改「工作流程」：** 用詞統一，和站內「AI Agent 工作流程」叢集一致，但不把本頁做成通用流程 pillar。
- **首段聲明「不是通用 Agent 教學」：** 防止產品更新文誤吸 Tier 1 流量期待。

</details>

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

<details>
<summary><strong>為什麼這樣改（點開學習）</strong></summary>

- **週報標準作業。** Before 的 title 與 seoTitle 還不一致（VOL.002 vs 02期）——這本身就傷品牌一致性。
- **「Agent 安全」只當新聞主題，不當教學 Primary：** 安全細節導向 HITL 文；Siri 細節導向 Apple 專文。

</details>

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

<details>
<summary><strong>為什麼這樣改（點開學習）</strong></summary>

- **Before 用「代表什麼？低 30%?」：** 問號＋未驗證成本宣稱當標題，SEO 與信任都弱；成本數字應放內文並附條件。
- **After 走「是什麼＋vs Claude Cowork」：** 比較型搜尋明確，也服務選型讀者。
- **首段強調「不把官方宣稱當結論」：** 媒體站要建立可信度；這也是內容差異化。
- **內鏈 Claude Cowork／導入／流程：** 比較文必須能跳到對照產品與落地方法。

</details>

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

<details>
<summary><strong>為什麼這樣改（點開學習）</strong></summary>

- **週報標準作業；統一系列命名。**
- **ChatGPT 入口戰可連 Agent 定義：** 因為新聞談的是「從聊天變工作入口」——這正好是 Agent 概念的入口故事，但仍用週報當導流，不把週報標題改成定義詞。

</details>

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

<details>
<summary><strong>為什麼這樣改（點開學習）</strong></summary>

- **Before「到底想改變什麼」太文青、意圖模糊。**
- **After 用「是什麼／功能與定位」：** 對齊資訊型搜尋；把 Apple Intelligence 置前（系統層級概念），Siri AI 當 secondary。
- **首段先區分兩個名詞：** 讀者最大困惑就是兩者差異——先解惑再談體驗。
- **內鏈週報當背景、Agent 當概念對照：** 產品 ↔ 時事 ↔ 抽象概念，形成閱讀路徑。

</details>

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

<details>
<summary><strong>為什麼這樣改（點開學習）</strong></summary>

- **Before 標題過長且像導讀文案：** 主詞「Claude Cowork」被前後修飾淹沒。
- **After 經典「是什麼＋適用／導入」：** 產品 pillar 標準結構，利於長期累積。
- **首段直接定義產品：** 定義句前置，和 LLM／Agent 教學頁同一紀律。
- **內鏈流程／導入／Copilot：** 產品 → 通用方法 → 競品，方便決策，也分散互連權重。

</details>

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

<details>
<summary><strong>為什麼這樣改（點開學習）</strong></summary>

- **「AI 軍團」比喻傳播強但搜尋弱：** 改成「7 款 AI 模型／MAI／企業布局」對齊可搜實體詞。
- **Description 刪「未來....」截斷：** 這是明顯的編輯未完成，會傷害點擊與信任。
- **首段限制範圍：** 避免一篇模型新聞被寫成企業導入總論，搶 `enterprise-ai-agent-guide`。

</details>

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

<details>
<summary><strong>為什麼這樣改（點開學習）</strong></summary>

- **保留 Codex 產品主詞，弱化「AI coding agent」當唯一賣點：** 後者太泛，易與通用 Agent 文重疊。
- **標題改「是什麼／從 Coding Agent 到團隊工作台」：** 同時覆蓋定義與更新敘事。
- **首段聲明不搶「AI Agent 工具」泛用詞：** 缺口文「AI Agent 工具」未來會另建；本頁先守產品邊界。
- **內鏈 Tool Use／流程／HITL：** Codex 本質是工具編排＋審核，概念互鏈合理。

</details>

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

<details>
<summary><strong>為什麼這樣改（點開學習）</strong></summary>

- **Before 標題過長且多主詞：** 「AI 創業」「Claude 官方」「AI-Native Startup」「瓶頸不是技術」——搜尋引擎難以判斷主題。
- **After 單一主詞 AI-Native Startup＋四階段：** 清晰、可記、可排長期。
- **首段給定義：** 很多讀者連名詞都不熟；先定義再談瓶頸。
- **不把「AI 商業應用」當 Primary：** 那是首頁／產業叢集詞，避免新創文搶站級主詞。

</details>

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

<details>
<summary><strong>為什麼這樣改（點開學習）</strong></summary>

- **Before 標題像經驗談：** 「有時懂你有時失憶」生動，但主詞「Context／上下文」不夠前置。
- **After 明確「AI 上下文是什麼＋與記憶差異」：** 這正是讀者最大混淆點，也是高價值 secondary。
- **首段定義前置：** 與其他「是什麼」系列同一模板，網站教學文風格一致。
- **內鏈 LLM／Tool Use／Agent：** Context 是橫切能力，連三個相關概念頁可強化新手必修叢集。

</details>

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

<details>
<summary><strong>為什麼這樣改（點開學習）</strong></summary>

- **這是全站最重要的定義頁（Tier 1 #1）。** 幾乎所有產品／週報／導入文都應能連回來。
- **標題補「與 ChatGPT 的差異」：** 「AI Agent vs ChatGPT」是高價值比較意圖；在定義頁用 secondary／標題覆蓋，比另開弱頁或讓產品文搶詞更穩（至少在缺口比較文上線前）。
- **Description 涵蓋定義＋差異＋應用＋導入觀念：** 一頁可吃多意圖，但仍以「是什麼」為主。
- **首段第一句就是定義：** 定義頁黃金法則——別先說故事太久。
- **首段聲明導入／流程另有專文：** 主動分流，保護另外兩篇 Tier 1。
- **內鏈四件套：** 流程、導入、Tool Use、HITL——這就是 Agent 主題叢集的骨架。

</details>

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

## 7. 給學習者的自我檢查清單

之後你自己寫新文章或改標題時，可依序問：

1. **這頁的唯一 Primary 是什麼？** 能否用一句話寫成「搜尋者的問題」？
2. **站內是否已有另一頁在回答同一問題？** 有 → 改寫或合併，不要互搶。
3. **標題前 20 字是否已含主詞？** 手機截斷後還看不看得懂？
4. **SEO Title ≤55 字？Description 單行、含主詞與利益？**
5. **首段 100 字內是否出現主詞並說明本文範圍？**
6. **至少 2 條內鏈：一條連同叢集 pillar，一條連下一步行動（導入／方案／相關產品）？**
7. **若是週報／單次事件：是否避免寫成常青定義標題？**

---

*文件產生：2026-07-14*  
*同日補強：學習導讀＋逐篇「為什麼這樣改」*
