/**
 * Phase 2b — apply SEO title / description / lead / internal-link updates
 * from docs/seo-frontend-article-change-spec-2026-07-14.md
 *
 * Usage (on server with DATABASE_URL):
 *   node scripts/phase2b-seo-content.js --dry-run
 *   node scripts/phase2b-seo-content.js
 *   node scripts/phase2b-seo-content.js --only=what-is-ai-agent,ai-roi-challenge
 *   node scripts/phase2b-seo-content.js --simulate-dump
 */
const dryRun = process.argv.includes('--dry-run');
const simulateDump = process.argv.includes('--simulate-dump');
const onlyArg = process.argv.find((a) => a.startsWith('--only='));
const onlySlugs = onlyArg
  ? onlyArg.slice('--only='.length).split(',').map((s) => s.trim()).filter(Boolean)
  : null;

let prisma = null;
if (!simulateDump) {
  const { PrismaClient } = await import('@prisma/client');
  prisma = new PrismaClient();
}

function p(text) {
  return `<p>${text}</p>`;
}

function a(href, text) {
  return `<a href="${href}">${text}</a>`;
}

/** Normalize absolute site article URLs to relative paths. */
function normalizeSiteLinks(html) {
  return html.replace(
    /https?:\/\/(?:www\.)?premierbiz\.com\.tw(\/articles\/[a-z0-9-]+)/gi,
    '$1',
  );
}

function countHref(html, href) {
  const re = new RegExp(`href=["']${href.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}["']`, 'gi');
  return (html.match(re) || []).length;
}

/**
 * Wrap the first plain-text occurrence of `find` with a link, if href not present.
 * Skips matches that already sit inside an <a>…</a>.
 */
function linkFirst(html, { href, find, anchor = find }) {
  // Always wrap the matched `find` text in place.
  // Custom `anchor` is only used when find === anchor; otherwise keep original wording
  // to avoid mangling sentences (e.g. replacing「工作流程」with「AI Agent 工作流程」).
  if (countHref(html, href) > 0) return html;
  const needle = find;
  const label = find; // preserve surrounding sentence integrity
  void anchor;
  let i = 0;
  while (i < html.length) {
    const idx = html.indexOf(needle, i);
    if (idx === -1) return html;
    const before = html.slice(0, idx);
    const openA = before.lastIndexOf('<a ');
    const closeA = before.lastIndexOf('</a>');
    const inTag = (() => {
      const lt = before.lastIndexOf('<');
      const gt = before.lastIndexOf('>');
      return lt > gt;
    })();
    if (inTag || openA > closeA) {
      i = idx + needle.length;
      continue;
    }
    return (
      html.slice(0, idx) +
      a(href, label) +
      html.slice(idx + needle.length)
    );
  }
  return html;
}

/** Insert a new paragraph immediately after the first </p>. */
function insertAfterFirstParagraph(html, paragraphHtml) {
  const marker = '</p>';
  const idx = html.indexOf(marker);
  if (idx === -1) return `${paragraphHtml}\n${html}`;
  return `${html.slice(0, idx + marker.length)}\n${paragraphHtml}${html.slice(idx + marker.length)}`;
}

/** Prepend text inside the first <p>…</p> (before existing content). */
function prependInsideFirstParagraph(html, text) {
  return html.replace(/<p([^>]*)>/i, (m, attrs) => `<p${attrs}>${text}`);
}

/** Replace first occurrence of exact string (HTML-aware optional). */
function replaceOnce(html, from, to) {
  const idx = html.indexOf(from);
  if (idx === -1) return html;
  return html.slice(0, idx) + to + html.slice(idx + from.length);
}

/** True if text exists in HTML, even after parts were wrapped by <a> tags. */
function hasLooseText(html, text) {
  if (!text) return false;
  if (html.includes(text)) return true;
  const plain = html.replace(/<[^>]+>/g, '').replace(/\s+/g, '');
  const needle = text.replace(/\s+/g, '');
  return plain.includes(needle);
}

/** Keep at most one link to href; remove later <a>…</a> duplicates. */
function dedupeHref(html, href) {
  let seen = 0;
  const re = new RegExp(
    `<a\\s+[^>]*href=["']${href.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}["'][^>]*>[\\s\\S]*?<\\/a>`,
    'gi',
  );
  return html.replace(re, (match) => {
    seen += 1;
    if (seen === 1) return match;
    // unwrap duplicate: keep inner text only
    return match.replace(/^<a[^>]*>/i, '').replace(/<\/a>$/i, '');
  });
}

function appendBeforeEnd(html, block) {
  if (html.includes(block)) return html;
  return `${html.trimEnd()}\n${block}\n`;
}

function relatedLinksParagraph(items) {
  const parts = items.map(({ href, anchor }) => a(href, anchor));
  return p(`延伸閱讀：${parts.join('、')}。`);
}

/**
 * @typedef {{
 *   title: string,
 *   seoTitle: string,
 *   seoDescription: string,
 *   transform?: (html: string) => string,
 * }} ArticlePatch
 */

/** @type {Record<string, ArticlePatch>} */
const PATCHES = {
  'gpt-5-6-vs-chatgpt-work': {
    title: 'GPT-5.6 與 ChatGPT Work 差在哪？功能與使用情境比較',
    seoTitle: 'GPT-5.6 vs ChatGPT Work：功能與使用情境比較',
    seoDescription:
      '比較 GPT-5.6 與 ChatGPT Work 的定位、版本與功能差異，並整理 Chat、Codex 和工作型 Agent 各自適合的使用情境。',
    transform(html) {
      let h = html;
      const lead =
        '如果你正評估工作型 AI，本篇會先釐清模型能力與工作型 Agent 的差別，再比較各產品適用情境。';
      if (!hasLooseText(h, lead)) h = insertAfterFirstParagraph(h, p(lead));
      h = linkFirst(h, {
        href: '/articles/what-is-ai-agent',
        find: '工作型 agent',
        anchor: 'AI Agent 是什麼',
      });
      // fallback if casing differs
      h = linkFirst(h, {
        href: '/articles/what-is-ai-agent',
        find: '工作型 Agent',
        anchor: 'AI Agent 是什麼',
      });
      h = linkFirst(h, {
        href: '/articles/ai-agent-enterprise-workflow',
        find: '可重複工作流程',
        anchor: 'AI Agent 工作流程',
      });
      h = linkFirst(h, {
        href: '/articles/ai-agent-enterprise-workflow',
        find: '工作流程',
        anchor: 'AI Agent 工作流程',
      });
      h = linkFirst(h, {
        href: '/articles/openai-codex-update',
        find: 'Codex',
        anchor: 'OpenAI Codex',
      });
      if (countHref(h, '/articles/what-is-ai-agent') === 0) {
        h = appendBeforeEnd(
          h,
          relatedLinksParagraph([
            { href: '/articles/what-is-ai-agent', anchor: 'AI Agent 是什麼' },
            { href: '/articles/ai-agent-enterprise-workflow', anchor: 'AI Agent 工作流程' },
            { href: '/articles/openai-codex-update', anchor: 'OpenAI Codex' },
          ]),
        );
      }
      return h;
    },
  },

  'ai-news-0706': {
    title: '本週 AI：OpenAI 搶工作入口，AI 成本與反彈升高',
    seoTitle: '本週 AI 新聞：OpenAI 工作入口、成本與社會反彈',
    seoDescription:
      '整理本週三項 AI 產業動態：OpenAI 推出 GPT-5.6 與 ChatGPT Work、企業開始控制 AI 成本，以及社會對 AI 競賽與資料中心的反彈。',
    transform(html) {
      let h = replaceOnce(
        html,
        '本週帶你看上週三條 AI 圈值得關注的新聞，',
        '本週 AI 新聞聚焦三條產業主線：工作入口、企業成本，以及 AI 基礎建設帶來的社會反彈。',
      );
      h = linkFirst(h, {
        href: '/articles/gpt-5-6-vs-chatgpt-work',
        find: 'ChatGPT Work',
        anchor: 'GPT-5.6 與 ChatGPT Work 比較',
      });
      h = linkFirst(h, {
        href: '/articles/ai-roi-challenge',
        find: 'AI 成本',
        anchor: '企業 AI 導入 ROI',
      });
      if (countHref(h, '/ai-news') === 0) {
        h = appendBeforeEnd(h, p(`延伸閱讀：${a('/ai-news', '更多 AI 產業動態')}。`));
      }
      return h;
    },
  },

  'enterprise-ai-agent-guide': {
    title: '企業導入 AI Agent 指南：流程、資料與權限 3 個條件',
    seoTitle: '企業導入 AI Agent：流程、資料與權限完整指南',
    seoDescription:
      '企業導入 AI Agent 前該準備什麼？從適用流程、資料可用性、系統權限到人工接管，整理導入步驟與 AI Agent、ChatGPT、RPA 的差異。',
    transform(html) {
      let h = normalizeSiteLinks(html);
      // Fix wrong first-paragraph link pointing at workflow; point Agent concept to definition page.
      h = h.replace(
        /<a href="\/articles\/ai-agent-enterprise-workflow"[^>]*>上一篇我們談到，AI 正在從「聊天」走向「做事」<\/a>/,
        `${a('/articles/what-is-ai-agent', 'AI Agent 是什麼')}。上一篇我們談到，AI 正在從「聊天」走向「做事」`,
      );
      h = dedupeHref(h, '/articles/ai-agent-enterprise-workflow');
      // Refresh 延伸閱讀 anchor to new title wording
      h = h.replace(
        /📌 延伸閱讀：不要只跟 AI 聊天，企業如何用 AI Agent 讓 AI 開始做事/,
        '📌 延伸閱讀：AI Agent 工作流程：企業如何讓 AI 從聊天走向執行',
      );
      const focus =
        '本文聚焦企業導入 AI Agent 的評估與導入流程，帶你確認流程、資料、權限與人工接管條件。';
      if (!hasLooseText(h, focus)) {
        h = replaceOnce(
          h,
          '這篇文章我會用企業主最熟悉的語言，把這個問題說清楚，不談技術架構，只談它能做什麼、不能做什麼，以及導入它之前，你需要先想清楚哪些事。',
          focus,
        );
      }
      h = linkFirst(h, {
        href: '/articles/what-is-ai-agent',
        find: 'AI Agent，究竟是什麼',
        anchor: 'AI Agent 是什麼',
      });
      h = linkFirst(h, {
        href: '/articles/ai-agent-enterprise-workflow',
        find: '哪些企業流程適合導入 AI Agent？',
        anchor: 'AI Agent 工作流程',
      });
      h = linkFirst(h, {
        href: '/articles/human-in-the-loop-ai-agent',
        find: '人工接管',
        anchor: 'Human in the loop',
      });
      h = linkFirst(h, {
        href: '/articles/ai-roi-challenge',
        find: '導入它之前',
        anchor: '企業 AI 導入 ROI',
      });
      if (countHref(h, '/articles/ai-roi-challenge') === 0) {
        h = appendBeforeEnd(
          h,
          relatedLinksParagraph([
            { href: '/articles/human-in-the-loop-ai-agent', anchor: 'Human in the loop' },
            { href: '/articles/ai-roi-challenge', anchor: '企業 AI 導入 ROI' },
          ]),
        );
      }
      return h;
    },
  },

  'human-in-the-loop-ai-agent': {
    title: 'Human in the loop 是什麼？AI Agent 為何需要人類把關',
    seoTitle: 'Human in the loop 是什麼？AI Agent 人機協作指南',
    seoDescription:
      'Human in the loop 是什麼？認識人機協作 AI 的設計方式、適合人工介入的高風險節點，以及企業使用 AI Agent 時的權責與審核原則。',
    transform(html) {
      let h = html;
      const lead =
        'Human in the loop 是企業控制 AI Agent 風險的重要設計，讓人類在關鍵節點保留確認與決策權。';
      if (!hasLooseText(h, lead)) h = insertAfterFirstParagraph(h, p(lead));
      h = linkFirst(h, {
        href: '/articles/what-is-ai-agent',
        find: 'AI Agent',
        anchor: 'AI Agent 是什麼',
      });
      h = linkFirst(h, {
        href: '/articles/enterprise-ai-agent-guide',
        find: '高風險動作',
        anchor: '企業導入 AI Agent 的權限與接管條件',
      });
      h = linkFirst(h, {
        href: '/articles/what-is-ai-tool-use',
        find: '叫工具',
        anchor: 'Tool Use 是什麼',
      });
      if (countHref(h, '/articles/what-is-ai-tool-use') === 0) {
        h = appendBeforeEnd(
          h,
          relatedLinksParagraph([
            { href: '/articles/enterprise-ai-agent-guide', anchor: '企業導入 AI Agent 指南' },
            { href: '/articles/what-is-ai-tool-use', anchor: 'Tool Use 是什麼' },
          ]),
        );
      }
      return h;
    },
  },

  'claude-fable-5-redeployment': {
    title: 'Claude Fable 5 重新部署：暫停原因與安全限制',
    seoTitle: 'Claude Fable 5 重新部署：原因、能力與安全限制',
    seoDescription:
      'Claude Fable 5 為何發布後暫停又重新部署？整理官方時間線、與 Mythos 5 的差異、安全分類器及 fallback 機制的更新。',
    transform(html) {
      let h = html;
      const lead = '以下依時間線整理事件，並區分模型能力與安全政策兩種變化。';
      if (!hasLooseText(h, lead)) h = insertAfterFirstParagraph(h, p(lead));
      h = linkFirst(h, {
        href: '/articles/human-in-the-loop-ai-agent',
        find: '安全限制',
        anchor: 'Human in the loop',
      });
      h = linkFirst(h, {
        href: '/articles/human-in-the-loop-ai-agent',
        find: 'safeguards',
        anchor: 'Human in the loop',
      });
      h = linkFirst(h, {
        href: '/articles/ai-news-0629',
        find: '重新開放',
        anchor: '本週 AI：Fable 5 重新開放',
      });
      if (countHref(h, '/articles/human-in-the-loop-ai-agent') === 0) {
        h = appendBeforeEnd(
          h,
          relatedLinksParagraph([
            { href: '/articles/human-in-the-loop-ai-agent', anchor: 'Human in the loop' },
            { href: '/articles/ai-news-0629', anchor: '本週 AI：Fable 5 重新開放' },
          ]),
        );
      }
      return h;
    },
  },

  'ai-news-0629': {
    title: '本週 AI：Fable 5 回歸、Meta 算力與 Codex Micro',
    seoTitle: '本週 AI 新聞：Fable 5、Meta 算力與 Codex Micro',
    seoDescription:
      '本週 AI 新聞整理 Claude Fable 5 重新開放、Meta 算力變現與 Codex Micro，觀察模型治理、AI 基建與工作流程入口三條產業主線。',
    transform(html) {
      let h = replaceOnce(
        html,
        '如果把本週幾則最值得看的 AI 消息放在一起看，會發現焦點不是單一新品，而在於三條更大的產業主線正在成形。',
        '本週 AI 新聞聚焦模型治理、算力變現與工作流程入口三條產業主線。',
      );
      h = linkFirst(h, {
        href: '/articles/claude-fable-5-redeployment',
        find: 'Fable 5',
        anchor: 'Claude Fable 5 重新部署完整整理',
      });
      h = linkFirst(h, {
        href: '/articles/openai-codex-update',
        find: 'Codex Micro',
        anchor: 'OpenAI Codex 團隊工作台',
      });
      if (countHref(h, '/ai-news') === 0) {
        h = appendBeforeEnd(h, p(`延伸閱讀：${a('/ai-news', '更多 AI 產業動態')}。`));
      }
      return h;
    },
  },

  'ai-agent-enterprise-workflow': {
    title: 'AI Agent 工作流程：企業如何讓 AI 從聊天走向執行',
    seoTitle: 'AI Agent 工作流程：企業從聊天走向自動化執行',
    seoDescription:
      'AI Agent 工作流程如何設計？用客服、製造與金融案例說明 AI 如何串接工具、查詢資料、執行任務，以及企業挑選第一條自動化流程的方法。',
    transform(html) {
      let h = html;
      const lead =
        '本文聚焦 AI Agent 工作流程，說明企業如何把資料、工具、規則與人工審核串成可執行的任務。';
      if (!hasLooseText(h, lead)) h = insertAfterFirstParagraph(h, p(lead));
      h = linkFirst(h, {
        href: '/articles/what-is-ai-agent',
        find: '什麼是 AI Agent',
        anchor: 'AI Agent 是什麼',
      });
      h = linkFirst(h, {
        href: '/articles/what-is-ai-agent',
        find: 'AI Agent',
        anchor: 'AI Agent 是什麼',
      });
      h = linkFirst(h, {
        href: '/articles/enterprise-ai-agent-guide',
        find: '導入 AI Agent 的第一步',
        anchor: '企業導入 AI Agent 指南',
      });
      h = linkFirst(h, {
        href: '/articles/what-is-ai-tool-use',
        find: '串接工具',
        anchor: 'Tool Use 是什麼',
      });
      h = linkFirst(h, {
        href: '/articles/what-is-ai-tool-use',
        find: '使用工具',
        anchor: 'Tool Use 是什麼',
      });
      h = linkFirst(h, {
        href: '/articles/human-in-the-loop-ai-agent',
        find: '人工審核',
        anchor: 'Human in the loop',
      });
      if (countHref(h, '/articles/what-is-ai-tool-use') === 0) {
        h = appendBeforeEnd(
          h,
          relatedLinksParagraph([
            { href: '/articles/enterprise-ai-agent-guide', anchor: '企業導入 AI Agent 指南' },
            { href: '/articles/what-is-ai-tool-use', anchor: 'Tool Use 是什麼' },
            { href: '/articles/human-in-the-loop-ai-agent', anchor: 'Human in the loop' },
          ]),
        );
      }
      return h;
    },
  },

  'what-is-ai-tool-use': {
    title: 'Tool Use 是什麼？AI 如何呼叫工具完成任務',
    seoTitle: 'Tool Use 是什麼？AI 呼叫工具與 API 的入門指南',
    seoDescription:
      'Tool Use 是什麼？說明 AI 如何透過 API 與 function calling 查資料、讀文件和執行功能，以及導入工具使用時的權限與安全原則。',
    transform(html) {
      let h = html;
      const toolUseAfter =
        'Tool Use（工具使用）讓 AI 能呼叫外部資料與功能，是 AI Agent 從回答問題走向完成任務的關鍵能力。';
      if (!hasLooseText(h, toolUseAfter)) {
        // Prefer replacing the full definition paragraph when present
        const toolUseBefore =
          'Tool Use 又稱為工具使用，它讓 AI 不只回答，還能呼叫外部工具、資料或功能來完成任務，你可以這樣想，<strong>AI 模型像大腦；Tool Use 像幫你做事的手腳</strong>，沒有手腳，大腦再會想，也只能停在回答問題。';
        if (h.includes(toolUseBefore)) {
          h = replaceOnce(h, toolUseBefore, toolUseAfter);
        } else {
          h = replaceOnce(
            h,
            'Tool Use 又稱為工具使用，它讓 AI 不只回答，還能呼叫外部工具、資料或功能來完成任務',
            toolUseAfter.replace(/。$/, ''),
          );
        }
      }
      h = linkFirst(h, {
        href: '/articles/what-is-ai-agent',
        find: 'AI Agent',
        anchor: 'AI Agent 是什麼',
      });
      h = linkFirst(h, {
        href: '/articles/ai-agent-enterprise-workflow',
        find: '組合流程',
        anchor: 'AI Agent 工作流程',
      });
      h = linkFirst(h, {
        href: '/articles/human-in-the-loop-ai-agent',
        find: '權限',
        anchor: 'Human in the loop',
      });
      h = linkFirst(h, {
        href: '/articles/what-is-context',
        find: '讀檔案',
        anchor: 'AI Context 是什麼',
      });
      if (countHref(h, '/articles/what-is-context') === 0) {
        h = appendBeforeEnd(
          h,
          relatedLinksParagraph([
            { href: '/articles/ai-agent-enterprise-workflow', anchor: 'AI Agent 工作流程' },
            { href: '/articles/human-in-the-loop-ai-agent', anchor: 'Human in the loop' },
            { href: '/articles/what-is-context', anchor: 'AI Context 是什麼' },
          ]),
        );
      }
      return h;
    },
  },

  'claude-tag-slack-ai-agent': {
    title: 'Claude Tag 是什麼？Slack 團隊型 AI Agent 完整解析',
    seoTitle: 'Claude Tag 是什麼？Slack 團隊型 AI Agent 解析',
    seoDescription:
      'Claude Tag 是 Anthropic 推出的 Slack 團隊型 AI Agent。本文比較它與聊天機器人、Claude in Slack 的差異，並整理適用情境與權限風險。',
    transform(html) {
      let h = html;
      const lead =
        '它屬於產品型 Agent 應用案例，重點在多人協作、工作脈絡與任務推進，而非一般問答。';
      if (!hasLooseText(h, lead)) h = insertAfterFirstParagraph(h, p(lead));
      h = linkFirst(h, {
        href: '/articles/what-is-ai-agent',
        find: 'AI agent',
        anchor: 'AI Agent 是什麼',
      });
      h = linkFirst(h, {
        href: '/articles/what-is-ai-agent',
        find: 'AI Agent',
        anchor: 'AI Agent 是什麼',
      });
      h = linkFirst(h, {
        href: '/articles/human-in-the-loop-ai-agent',
        find: '權限',
        anchor: 'Human in the loop',
      });
      if (countHref(h, '/articles/what-is-claude-cowork') === 0) {
        h = appendBeforeEnd(
          h,
          p(
            `同品牌工作台產品可參考${a('/articles/what-is-claude-cowork', 'Claude Cowork')}。`,
          ),
        );
      }
      return h;
    },
  },

  'ai-news-0622': {
    title: '本週 AI：模型監管、Gemini 延後與 AI 成本外溢',
    seoTitle: '本週 AI 新聞：模型監管、Gemini 延後與成本外溢',
    seoDescription:
      '整理本週 AI 模型監管、Gemini 3.5 Pro 延後與人才變動，以及 AI 基建成本轉嫁消費者的趨勢，掌握政策與成本角力。',
    transform(html) {
      let h = replaceOnce(
        html,
        '這週如果只看三件事，其實就夠理解 AI 產業正在往哪裡走。',
        '本週 AI 新聞顯示產業焦點正從功能競賽，轉向模型監管、人才穩定與成本外溢。',
      );
      h = linkFirst(h, {
        href: '/articles/human-in-the-loop-ai-agent',
        find: '監管',
        anchor: 'Human in the loop',
      });
      h = linkFirst(h, {
        href: '/articles/ai-roi-challenge',
        find: '成本',
        anchor: '企業 AI 導入 ROI',
      });
      if (countHref(h, '/ai-news') === 0) {
        h = appendBeforeEnd(h, p(`延伸閱讀：${a('/ai-news', '更多 AI 產業動態')}。`));
      }
      return h;
    },
  },

  'ai-roi-challenge': {
    title: '企業 AI 導入 ROI 怎麼算？從場景選擇到成效驗收',
    seoTitle: '企業 AI 導入 ROI：場景選擇與成效驗收指南',
    seoDescription:
      '企業 AI 導入為何看不到 ROI？從場景選擇、流程指標、試點週期與負責人制度，整理中小企業可執行的成效驗收方法。',
    transform(html) {
      let h = replaceOnce(
        html,
        '你的企業 AI 導入是不是也有這樣的狀況？',
        '企業 AI 導入 ROI 不是看員工用了多少工具，而是看特定流程的時間、成本、品質或營收是否改善。',
      );
      h = replaceOnce(
        h,
        '先說，這不是你家特別爛 —— 這是現在多數企業 AI 導入時都會遇到的的共同現象。',
        '這不是單一企業的問題，而是多數 AI 導入缺乏場景、流程與成效指標的共同現象。',
      );
      // typo variant without double 的
      h = replaceOnce(
        h,
        '先說，這不是你家特別爛 —— 這是現在多數企業 AI 導入時都會遇到的共同現象。',
        '這不是單一企業的問題，而是多數 AI 導入缺乏場景、流程與成效指標的共同現象。',
      );
      h = linkFirst(h, {
        href: '/articles/ai-agent-enterprise-workflow',
        find: '選場景',
        anchor: 'AI Agent 工作流程',
      });
      h = linkFirst(h, {
        href: '/articles/enterprise-ai-agent-guide',
        find: '導入 AI',
        anchor: '企業導入 AI Agent 指南',
      });
      if (countHref(h, '/solutions') === 0) {
        h = appendBeforeEnd(h, p(`如果你正在評估導入路徑，也可參考我們的${a('/solutions', 'AI 解決方案')}。`));
      }
      return h;
    },
  },

  'what-is-llm': {
    title: 'LLM 是什麼？大型語言模型如何生成答案',
    seoTitle: 'LLM 是什麼？大型語言模型與 ChatGPT 入門指南',
    seoDescription:
      'LLM 是什麼？用白話說明大型語言模型如何預測文字、它與 ChatGPT 的差異、常見限制，以及上下文為何會影響回答品質。',
    transform(html) {
      let h = html;
      const def =
        'LLM 是 Large Language Model 的縮寫，中文稱為大型語言模型，是 ChatGPT 等生成式 AI 的核心技術。';
      if (!h.startsWith('<p>' + def) && !h.includes('>' + def)) {
        // Prefer moving existing definition paragraph to top if present
        const existingDef =
          'LLM 是 Large Language Model 的縮寫，中文常翻成「大型語言模型」，是一個讀過大量文字資料、很擅長預測下一句話怎麼接的 AI 系統。';
        if (h.includes(existingDef)) {
          h = h.replace(p(existingDef), '');
          h = `${p(def)}\n${h}`;
        } else {
          h = `${p(def)}\n${h}`;
        }
      }
      h = linkFirst(h, {
        href: '/articles/what-is-context',
        find: '上下文',
        anchor: 'Context 是什麼',
      });
      h = linkFirst(h, {
        href: '/articles/what-is-ai-agent',
        find: 'AI Agent',
        anchor: 'AI Agent 是什麼',
      });
      h = linkFirst(h, {
        href: '/articles/what-is-ai-tool-use',
        find: '工具',
        anchor: 'Tool Use 是什麼',
      });
      if (countHref(h, '/articles/what-is-ai-agent') === 0) {
        h = appendBeforeEnd(
          h,
          relatedLinksParagraph([
            { href: '/articles/what-is-context', anchor: 'Context 是什麼' },
            { href: '/articles/what-is-ai-agent', anchor: 'AI Agent 是什麼' },
            { href: '/articles/what-is-ai-tool-use', anchor: 'Tool Use 是什麼' },
          ]),
        );
      }
      return h;
    },
  },

  'claude-design-update-0617': {
    title: 'Claude Design 更新 4 大重點：串聯設計工作流程',
    seoTitle: 'Claude Design 更新：4 大功能與設計工作流程',
    seoDescription:
      '整理 Claude Design 四項更新：design system、Claude Code 交接、日常編修與多格式輸出，觀察 AI 如何減少設計工作流程重工。',
    transform(html) {
      let h = html;
      const lead =
        '本文聚焦 Claude Design 如何串聯設計工作流程，而不是把它包裝成通用 AI Agent 教學。';
      if (!hasLooseText(h, lead)) h = insertAfterFirstParagraph(h, p(lead));
      // Unify「工作流」→「工作流程」(skip already-normalized 工作流程)
      h = h.replace(/工作流(?!程)/g, '工作流程');
      h = linkFirst(h, {
        href: '/articles/what-is-claude-cowork',
        find: 'Claude Code',
        anchor: 'Claude Cowork',
      });
      h = linkFirst(h, {
        href: '/articles/ai-agent-enterprise-workflow',
        find: '工作流程',
        anchor: 'AI Agent 工作流程',
      });
      if (countHref(h, '/articles/what-is-claude-cowork') === 0) {
        h = appendBeforeEnd(
          h,
          relatedLinksParagraph([
            { href: '/articles/what-is-claude-cowork', anchor: 'Claude Cowork' },
            { href: '/articles/ai-agent-enterprise-workflow', anchor: 'AI Agent 工作流程' },
          ]),
        );
      }
      return h;
    },
  },

  'ai-news-0615': {
    title: '本週 AI：Claude 管制、Siri 重做與 Agent 安全',
    seoTitle: '本週 AI 新聞：Claude 管制、Siri 與 Agent 安全',
    seoDescription:
      '整理本週 Claude 模型管制、Apple Siri AI 架構重做，以及 Google DeepMind 對自主 Agent 的安全規劃，觀察 AI 治理趨勢。',
    transform(html) {
      let h = replaceOnce(
        html,
        '這週 AI 新聞可以分成三個很值得一般人注意的方向。',
        '本週 AI 新聞聚焦模型管制、系統級 AI 與自主 Agent 安全三條主線。',
      );
      h = linkFirst(h, {
        href: '/articles/apple-intelligence-siri-ai',
        find: 'Siri',
        anchor: 'Siri AI 與 Apple Intelligence',
      });
      h = linkFirst(h, {
        href: '/articles/human-in-the-loop-ai-agent',
        find: 'Agent',
        anchor: 'Human in the loop',
      });
      if (countHref(h, '/ai-news') === 0) {
        h = appendBeforeEnd(h, p(`延伸閱讀：${a('/ai-news', '更多 AI 產業動態')}。`));
      }
      return h;
    },
  },

  'microsoft-copilot-cowork': {
    title: 'Copilot Cowork 是什麼？與 Claude Cowork 功能比較',
    seoTitle: 'Copilot Cowork vs Claude Cowork：功能與成本比較',
    seoDescription:
      'Copilot Cowork 是什麼？比較它與 Microsoft 365 Copilot、Scout、Claude Cowork 的任務能力、企業權限、稽核與成本差異。',
    transform(html) {
      let h = html;
      const lead =
        '本文會分別比較產品定位、任務能力、企業治理與成本，不把官方宣稱直接當成導入結論。';
      if (!hasLooseText(h, lead)) h = insertAfterFirstParagraph(h, p(lead));
      h = linkFirst(h, {
        href: '/articles/what-is-claude-cowork',
        find: 'Claude Cowork',
        anchor: 'Claude Cowork 完整介紹',
      });
      h = linkFirst(h, {
        href: '/articles/enterprise-ai-agent-guide',
        find: '企業',
        anchor: '企業導入 AI Agent 指南',
      });
      h = linkFirst(h, {
        href: '/articles/ai-agent-enterprise-workflow',
        find: '長任務',
        anchor: 'AI Agent 工作流程',
      });
      if (countHref(h, '/articles/ai-agent-enterprise-workflow') === 0) {
        h = appendBeforeEnd(
          h,
          relatedLinksParagraph([
            { href: '/articles/what-is-claude-cowork', anchor: 'Claude Cowork 完整介紹' },
            { href: '/articles/enterprise-ai-agent-guide', anchor: '企業導入 AI Agent 指南' },
            { href: '/articles/ai-agent-enterprise-workflow', anchor: 'AI Agent 工作流程' },
          ]),
        );
      }
      return h;
    },
  },

  'ai-news-0608': {
    title: '本週 AI：Siri AI、Amazon 算力與 ChatGPT 入口戰',
    seoTitle: '本週 AI 新聞：Siri、Amazon 算力與 ChatGPT 入口',
    seoDescription:
      '整理本週 Siri AI 與 Apple Intelligence、Amazon AI 基建投資，以及 ChatGPT 從聊天工具走向工作入口的三項產業動態。',
    transform(html) {
      let h = html;
      const newLead =
        '本週 AI 新聞從系統入口、算力基建與工作平台三個角度，看 AI 如何融入日常工具。';
      // Replace long first paragraph opening — keep rest if we only swap first sentence start
      const oldStart =
        '這週 AI 圈的三件大事，剛好從不同角度說明同一個現實：AI 已經不只是聊天機器人或單一 App，而是在往「入口」和「基礎建設」兩邊同時擴張。';
      if (h.includes(oldStart)) {
        h = replaceOnce(h, oldStart, newLead);
      } else if (!hasLooseText(h, newLead)) {
        h = insertAfterFirstParagraph(h, p(newLead));
      }
      h = linkFirst(h, {
        href: '/articles/apple-intelligence-siri-ai',
        find: 'Siri AI',
        anchor: 'Siri AI 與 Apple Intelligence',
      });
      h = linkFirst(h, {
        href: '/articles/what-is-ai-agent',
        find: '工作入口',
        anchor: 'AI Agent 是什麼',
      });
      if (countHref(h, '/ai-news') === 0) {
        h = appendBeforeEnd(h, p(`延伸閱讀：${a('/ai-news', '更多 AI 產業動態')}。`));
      }
      return h;
    },
  },

  'apple-intelligence-siri-ai': {
    title: 'Apple Intelligence 與 Siri AI 是什麼？功能與定位解析',
    seoTitle: 'Apple Intelligence 與 Siri AI：功能與定位解析',
    seoDescription:
      'Apple Intelligence 與 Siri AI 有何不同？整理系統級 AI、App 整合與情境理解能力，說明 Apple 想如何改變日常操作體驗。',
    transform(html) {
      let h = html;
      const lead =
        '本文會先區分 Apple Intelligence 與 Siri AI 的定位，再說明它們如何透過系統與 App 整合工作。';
      if (!hasLooseText(h, lead)) h = insertAfterFirstParagraph(h, p(lead));
      h = linkFirst(h, {
        href: '/articles/ai-news-0608',
        find: 'Apple Intelligence',
        anchor: '本週 AI：Siri 與 ChatGPT 入口戰',
      });
      h = linkFirst(h, {
        href: '/articles/what-is-ai-agent',
        find: '自動化幫手',
        anchor: 'AI Agent 是什麼',
      });
      h = linkFirst(h, {
        href: '/articles/what-is-ai-agent',
        find: '助理',
        anchor: 'AI Agent 是什麼',
      });
      if (countHref(h, '/articles/what-is-ai-agent') === 0) {
        h = appendBeforeEnd(
          h,
          relatedLinksParagraph([
            { href: '/articles/ai-news-0608', anchor: '本週 AI：Siri 與 ChatGPT 入口戰' },
            { href: '/articles/what-is-ai-agent', anchor: 'AI Agent 是什麼' },
          ]),
        );
      }
      return h;
    },
  },

  'what-is-claude-cowork': {
    title: 'Claude Cowork 是什麼？適用工作與導入條件',
    seoTitle: 'Claude Cowork 是什麼？功能、適用工作與導入條件',
    seoDescription:
      'Claude Cowork 是什麼？比較它與 Claude Chat、Claude Code 的差異，並整理適合交給 Cowork 的任務、工作流程與企業導入條件。',
    transform(html) {
      let h = replaceOnce(
        html,
        'Claude Cowork 正在讓企業 AI 從聊天框，走向可以處理實際工作的工作系統，平常大家熟悉使用的 AI 聊天框很好用，但它有一個限制，就是太多工作仍然需要人類自己複製貼上、整理檔案、切換工具、回到系統裡執行。',
        'Claude Cowork 是 Anthropic 面向多步驟工作任務的 Agentic AI 產品，目標是跨檔案與應用程式完成具體成果。平常大家熟悉的 AI 聊天框很好用，但它有一個限制，就是太多工作仍然需要人類自己複製貼上、整理檔案、切換工具、回到系統裡執行。',
      );
      h = linkFirst(h, {
        href: '/articles/ai-agent-enterprise-workflow',
        find: '工作流程',
        anchor: 'AI Agent 工作流程',
      });
      h = linkFirst(h, {
        href: '/articles/enterprise-ai-agent-guide',
        find: '企業導入',
        anchor: '企業導入 AI Agent 指南',
      });
      if (countHref(h, '/articles/microsoft-copilot-cowork') === 0) {
        h = appendBeforeEnd(
          h,
          p(
            `若要比較微軟同類型產品，可參考${a('/articles/microsoft-copilot-cowork', 'Copilot Cowork 比較')}。`,
          ),
        );
      }
      return h;
    },
  },

  'microsoft-ai-system': {
    title: 'Microsoft 推出 7 款 AI 模型：MAI 模型與企業布局',
    seoTitle: 'Microsoft 7 款 AI 模型：MAI 與企業生態布局',
    seoDescription:
      '整理 Microsoft 7 款 MAI 模型的推理、影像、語音與開發能力，並分析微軟如何透過 Foundry 強化企業部署與生態系主導權。',
    transform(html) {
      let h = html;
      const lead =
        '本文聚焦 MAI 模型組合與企業部署意義，不把單次產品發布延伸成通用 AI Agent 教學。';
      if (!hasLooseText(h, lead)) h = insertAfterFirstParagraph(h, p(lead));
      h = linkFirst(h, {
        href: '/articles/microsoft-copilot-cowork',
        find: 'Copilot',
        anchor: 'Copilot Cowork',
      });
      h = linkFirst(h, {
        href: '/articles/enterprise-ai-agent-guide',
        find: '企業',
        anchor: '企業導入 AI Agent 指南',
      });
      if (countHref(h, '/articles/enterprise-ai-agent-guide') === 0) {
        h = appendBeforeEnd(
          h,
          relatedLinksParagraph([
            { href: '/articles/microsoft-copilot-cowork', anchor: 'Copilot Cowork' },
            { href: '/articles/enterprise-ai-agent-guide', anchor: '企業導入 AI Agent 指南' },
          ]),
        );
      }
      return h;
    },
  },

  'openai-codex-update': {
    title: 'OpenAI Codex 是什麼？從 Coding Agent 到團隊工作台',
    seoTitle: 'OpenAI Codex 是什麼？Coding Agent 與團隊工作台',
    seoDescription:
      'OpenAI Codex 是什麼？整理 Codex plugins、Sites 與 annotations，說明 Coding Agent 如何從工程師工具走向跨職能團隊工作台。',
    transform(html) {
      let h = html;
      const lead = '本文以 Codex 產品功能為主，不承接「AI Agent 工具」這個泛用核心詞。';
      if (!hasLooseText(h, lead)) h = insertAfterFirstParagraph(h, p(lead));
      h = linkFirst(h, {
        href: '/articles/what-is-ai-tool-use',
        find: 'Plugins',
        anchor: 'Tool Use 是什麼',
      });
      h = linkFirst(h, {
        href: '/articles/what-is-ai-tool-use',
        find: '插件',
        anchor: 'Tool Use 是什麼',
      });
      h = linkFirst(h, {
        href: '/articles/ai-agent-enterprise-workflow',
        find: '工作流程',
        anchor: 'AI Agent 工作流程',
      });
      h = linkFirst(h, {
        href: '/articles/human-in-the-loop-ai-agent',
        find: '審核',
        anchor: 'Human in the loop',
      });
      if (countHref(h, '/articles/human-in-the-loop-ai-agent') === 0) {
        h = appendBeforeEnd(
          h,
          relatedLinksParagraph([
            { href: '/articles/what-is-ai-tool-use', anchor: 'Tool Use 是什麼' },
            { href: '/articles/ai-agent-enterprise-workflow', anchor: 'AI Agent 工作流程' },
            { href: '/articles/human-in-the-loop-ai-agent', anchor: 'Human in the loop' },
          ]),
        );
      }
      return h;
    },
  },

  'ai-native-startup': {
    title: 'AI-Native Startup 是什麼？AI 原生新創的 4 個階段',
    seoTitle: 'AI-Native Startup：AI 原生新創的 4 個成長階段',
    seoDescription:
      'AI-Native Startup 是什麼？依 Anthropic 創業手冊整理點子、MVP、上線與規模化四階段，以及 AI 原生新創常見的驗證與治理風險。',
    transform(html) {
      let h = replaceOnce(
        html,
        '這份 Anthropic 公告給創業者的官方手冊，表面上是在說 Claude、Claude Code、Claude Cowork 可以怎麼協助新創公司，但如果只把它看成工具教學，其實有點可惜。',
        'AI-Native Startup（AI 原生新創）是把 AI 能力納入產品、營運與組織設計的新創公司，而不只是使用 AI 工具。這份 Anthropic 公告給創業者的官方手冊，表面上是在說 Claude、Claude Code、Claude Cowork 可以怎麼協助新創公司，但如果只把它看成工具教學，其實有點可惜。',
      );
      h = linkFirst(h, {
        href: '/articles/ai-roi-challenge',
        find: '驗證',
        anchor: '企業 AI 導入 ROI',
      });
      h = linkFirst(h, {
        href: '/articles/ai-agent-enterprise-workflow',
        find: '流程',
        anchor: 'AI Agent 工作流程',
      });
      h = linkFirst(h, {
        href: '/articles/what-is-claude-cowork',
        find: 'Claude Cowork',
        anchor: 'Claude Cowork',
      });
      if (countHref(h, '/articles/ai-roi-challenge') === 0) {
        h = appendBeforeEnd(
          h,
          relatedLinksParagraph([
            { href: '/articles/ai-roi-challenge', anchor: '企業 AI 導入 ROI' },
            { href: '/articles/ai-agent-enterprise-workflow', anchor: 'AI Agent 工作流程' },
            { href: '/articles/what-is-claude-cowork', anchor: 'Claude Cowork' },
          ]),
        );
      }
      return h;
    },
  },

  'what-is-context': {
    title: 'AI 上下文 Context 是什麼？它和記憶有何不同',
    seoTitle: 'AI 上下文是什麼？Context 與記憶的差異',
    seoDescription:
      'AI 上下文是什麼？說明 Context 與長期記憶的差異、上下文如何影響模型回答，以及提供背景資料時應避免太少或太亂。',
    transform(html) {
      let h = html;
      const def =
        'AI 上下文（Context）是模型在當次任務中看得到、用得到的背景資料、指令與限制條件。';
      if (!hasLooseText(h, def)) {
        h = `${p(def)}\n${h}`;
      }
      h = linkFirst(h, {
        href: '/articles/what-is-llm',
        find: '模型',
        anchor: 'LLM 是什麼',
      });
      h = linkFirst(h, {
        href: '/articles/what-is-ai-agent',
        find: '任務',
        anchor: 'AI Agent 是什麼',
      });
      if (countHref(h, '/articles/what-is-ai-tool-use') === 0) {
        h = appendBeforeEnd(
          h,
          p(
            `當 AI 需要讀取外部資料或呼叫功能時，可進一步了解${a('/articles/what-is-ai-tool-use', 'Tool Use 是什麼')}。`,
          ),
        );
      }
      return h;
    },
  },

  'what-is-ai-agent': {
    title: 'AI Agent 是什麼？與 ChatGPT 的差異、原理與應用',
    seoTitle: 'AI Agent 是什麼？與 ChatGPT 差異及應用指南',
    seoDescription:
      'AI Agent 是什麼？比較 AI Agent 與 ChatGPT、聊天機器人的差異，並說明任務規劃、工具使用、常見應用及企業導入前的基本觀念。',
    transform(html) {
      let h = html;
      const def =
        'AI Agent 是能為了目標規劃步驟、使用工具並持續推進任務的 AI 系統，不只是回答問題的聊天機器人。';
      if (!hasLooseText(h, def)) {
        h = prependInsideFirstParagraph(h, `${def} `);
      }
      const boundary =
        '本文先釐清定義與差異；企業導入步驟與工作流程設計，請另見專文。';
      if (!hasLooseText(h, boundary)) h = insertAfterFirstParagraph(h, p(boundary));
      h = linkFirst(h, {
        href: '/articles/ai-agent-enterprise-workflow',
        find: '工作流程 Agent',
        anchor: 'AI Agent 工作流程',
      });
      h = linkFirst(h, {
        href: '/articles/ai-agent-enterprise-workflow',
        find: '工作流程',
        anchor: 'AI Agent 工作流程',
      });
      h = linkFirst(h, {
        href: '/articles/enterprise-ai-agent-guide',
        find: '企業',
        anchor: '企業導入 AI Agent 指南',
      });
      h = linkFirst(h, {
        href: '/articles/what-is-ai-tool-use',
        find: '使用工具',
        anchor: 'Tool Use 是什麼',
      });
      h = linkFirst(h, {
        href: '/articles/human-in-the-loop-ai-agent',
        find: '審核',
        anchor: 'Human in the loop',
      });
      if (countHref(h, '/articles/human-in-the-loop-ai-agent') === 0) {
        h = appendBeforeEnd(
          h,
          relatedLinksParagraph([
            { href: '/articles/ai-agent-enterprise-workflow', anchor: 'AI Agent 工作流程' },
            { href: '/articles/enterprise-ai-agent-guide', anchor: '企業導入 AI Agent 指南' },
            { href: '/articles/what-is-ai-tool-use', anchor: 'Tool Use 是什麼' },
            { href: '/articles/human-in-the-loop-ai-agent', anchor: 'Human in the loop' },
          ]),
        );
      }
      return h;
    },
  },
};

function applyPatch(row, patch) {
  let nextContent = row.content || '';
  if (patch.transform) {
    nextContent = patch.transform(normalizeSiteLinks(nextContent));
  }
  return {
    title: patch.title,
    seoTitle: patch.seoTitle,
    seoDescription: patch.seoDescription,
    excerpt: patch.seoDescription,
    content: nextContent,
  };
}

function summarizeLinks(html) {
  const hrefs = [...html.matchAll(/href="(\/articles\/[^"]+|\/ai-news|\/solutions)"/g)].map((m) => m[1]);
  return [...new Set(hrefs)];
}

async function simulateFromDump() {
  const { readFileSync } = await import('fs');
  const { resolve, dirname } = await import('path');
  const { fileURLToPath } = await import('url');
  const here = dirname(fileURLToPath(import.meta.url));
  const dump = JSON.parse(readFileSync(resolve(here, '_phase2b/articles-dump.json'), 'utf8'));
  const bySlug = Object.fromEntries(dump.map((a) => [a.slug, a]));
  const slugs = onlySlugs || Object.keys(PATCHES);
  const results = [];
  for (const slug of slugs) {
    const patch = PATCHES[slug];
    const row = bySlug[slug];
    if (!patch || !row) {
      results.push({ slug, status: !patch ? 'no_patch' : 'missing' });
      continue;
    }
    const data = applyPatch(row, patch);
    const links = summarizeLinks(data.content);
    results.push({
      slug,
      titleOk: data.title === patch.title,
      descLen: data.seoDescription.length,
      contentDelta: data.content.length - (row.content?.length || 0),
      internalLinks: links.length,
      links: links.join(', '),
    });
  }
  console.table(results.map(({ links, ...r }) => r));
  for (const r of results) {
    console.log(`\n[${r.slug}] links: ${r.links || '(none)'}`);
  }
}

async function main() {
  if (simulateDump) {
    await simulateFromDump();
    return;
  }

  const slugs = onlySlugs || Object.keys(PATCHES);
  console.log(dryRun ? 'DRY RUN — no writes' : 'APPLYING Phase 2b SEO content patches');
  console.log(`articles in patch set: ${Object.keys(PATCHES).length}; processing: ${slugs.length}`);

  const results = [];
  for (const slug of slugs) {
    const patch = PATCHES[slug];
    if (!patch) {
      results.push({ slug, status: 'no_patch' });
      continue;
    }

    const row = await prisma.article.findFirst({ where: { slug } });
    if (!row) {
      results.push({ slug, status: 'missing' });
      continue;
    }

    const data = applyPatch(row, patch);

    const metaChanged =
      row.title !== data.title ||
      row.seoTitle !== data.seoTitle ||
      row.seoDescription !== data.seoDescription ||
      row.excerpt !== data.excerpt;
    const contentChanged = row.content !== data.content;

    if (!metaChanged && !contentChanged) {
      results.push({ slug, status: 'unchanged' });
      continue;
    }

    if (dryRun) {
      results.push({
        slug,
        status: 'would_update',
        metaChanged,
        contentChanged,
        contentDelta: (data.content?.length || 0) - (row.content?.length || 0),
        links: summarizeLinks(data.content).length,
      });
      continue;
    }

    await prisma.article.update({ where: { id: row.id }, data });
    results.push({
      slug,
      status: 'updated',
      metaChanged,
      contentChanged,
      contentDelta: (data.content?.length || 0) - (row.content?.length || 0),
      links: summarizeLinks(data.content).length,
    });
  }

  console.table(results);
  const updated = results.filter((r) => r.status === 'updated' || r.status === 'would_update').length;
  console.log(`\ndone. touched=${updated}${dryRun ? ' (dry-run)' : ''}`);
}

main()
  .catch((err) => {
    console.error(err);
    process.exitCode = 1;
  })
  .finally(async () => {
    if (prisma) await prisma.$disconnect();
  });
