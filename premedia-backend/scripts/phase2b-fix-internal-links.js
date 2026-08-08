/**
 * Phase 2b follow-up: replace short mid-sentence internal links with
 * meaningful anchors via natural related-reading sentences.
 *
 * Usage:
 *   node scripts/phase2b-fix-internal-links.js --simulate-dump
 *   node scripts/phase2b-fix-internal-links.js --dry-run
 *   node scripts/phase2b-fix-internal-links.js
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

function linkList(items) {
  return items.map(({ href, text }) => a(href, text)).join('、');
}

/** Unwrap relative/site internal links; keep external absolute URLs. */
function unwrapInternalLinks(html) {
  return html.replace(
    /<a\s+([^>]*?)href=["']([^"']+)["']([^>]*)>([\s\S]*?)<\/a>/gi,
    (full, pre, href, post, inner) => {
      const h = href.trim();
      const isInternal =
        h.startsWith('/articles/') ||
        h === '/ai-news' ||
        h === '/solutions' ||
        /^https?:\/\/(?:www\.)?premierbiz\.com\.tw\/(articles\/|ai-news|solutions)/i.test(h);
      if (!isInternal) return full;
      return inner;
    },
  );
}

/** Remove previously auto-appended related-reading paragraphs. */
function removeAutoRelatedParagraphs(html) {
  const patterns = [
    /<p>\s*延伸閱讀：[\s\S]*?<\/p>\s*/gi,
    /<p>\s*若要比較微軟同類型產品[\s\S]*?<\/p>\s*/gi,
    /<p>\s*如果你正在評估導入路徑[\s\S]*?<\/p>\s*/gi,
    /<p>\s*當 AI 需要讀取外部資料或呼叫功能時[\s\S]*?<\/p>\s*/gi,
    /<p>\s*同品牌工作台產品可參考[\s\S]*?<\/p>\s*/gi,
  ];
  let out = html;
  for (const re of patterns) out = out.replace(re, '');
  return out;
}

/** Insert block before CTA / sources / end. */
function insertRelatedBlock(html, block) {
  if (html.includes(block)) return html;
  const markers = [
    '如果你對 AI Agent 提升企業效率',
    '如果你對 AI',
    '參考來源',
    '<h2>FAQ',
    '<h2>常見問題',
  ];
  for (const marker of markers) {
    const idx = html.indexOf(marker);
    if (idx !== -1) {
      // find start of containing tag (usually <p> or heading already)
      const before = html.slice(0, idx);
      const pStart = before.lastIndexOf('<p');
      const hStart = Math.max(before.lastIndexOf('<h2'), before.lastIndexOf('<h3'));
      const cut = Math.max(pStart, hStart);
      if (cut >= 0 && idx - cut < 200) {
        return `${html.slice(0, cut)}${block}\n${html.slice(cut)}`;
      }
      return `${html.slice(0, idx)}${block}\n${html.slice(idx)}`;
    }
  }
  return `${html.trimEnd()}\n${block}\n`;
}

function replaceOnce(html, from, to) {
  const idx = html.indexOf(from);
  if (idx === -1) return html;
  return html.slice(0, idx) + to + html.slice(idx + from.length);
}

/**
 * Per-article content polish after unwrap.
 * relatedHtml: a paragraph (or more) with meaningful anchors.
 * polish: optional extra string replacements / inserts.
 */
const FIXES = {
  'gpt-5-6-vs-chatgpt-work': {
    related: p(
      `延伸閱讀：若你想先釐清概念，可看${a('/articles/what-is-ai-agent', 'AI Agent 是什麼')}；若關心如何把 AI 接進實際流程，可看${a('/articles/ai-agent-enterprise-workflow', 'AI Agent 工作流程')}；Codex 細節見${a('/articles/openai-codex-update', 'OpenAI Codex 是什麼')}。`,
    ),
  },

  'ai-news-0706': {
    related: p(
      `延伸閱讀：產品細節可看${a('/articles/gpt-5-6-vs-chatgpt-work', 'GPT-5.6 與 ChatGPT Work 比較')}；成本與成效評估見${a('/articles/ai-roi-challenge', '企業 AI 導入 ROI')}；更多週報見${a('/ai-news', 'AI 產業動態列表')}。`,
    ),
  },

  'enterprise-ai-agent-guide': {
    polish(html) {
      let h = html;
      // Remove awkward injected prefix from first apply
      h = replaceOnce(
        h,
        'AI Agent 是什麼。上一篇我們談到，AI 正在從「聊天」走向「做事」',
        '上一篇我們談到，AI 正在從「聊天」走向「做事」',
      );
      // Re-link the pin related-reading line with full meaningful title
      h = replaceOnce(
        h,
        '📌 延伸閱讀：AI Agent 工作流程：企業如何讓 AI 從聊天走向執行',
        `📌 延伸閱讀：${a('/articles/ai-agent-enterprise-workflow', 'AI Agent 工作流程：企業如何讓 AI 從聊天走向執行')}`,
      );
      return h;
    },
    related: p(
      `延伸閱讀：先補定義可看${a('/articles/what-is-ai-agent', 'AI Agent 是什麼')}；人工把關見${a('/articles/human-in-the-loop-ai-agent', 'Human in the loop 是什麼')}；成效驗收見${a('/articles/ai-roi-challenge', '企業 AI 導入 ROI')}。`,
    ),
  },

  'human-in-the-loop-ai-agent': {
    related: p(
      `延伸閱讀：背景概念見${a('/articles/what-is-ai-agent', 'AI Agent 是什麼')}；落地權限與接管條件見${a('/articles/enterprise-ai-agent-guide', '企業導入 AI Agent 指南')}；工具呼叫機制見${a('/articles/what-is-ai-tool-use', 'Tool Use 是什麼')}。`,
    ),
  },

  'claude-fable-5-redeployment': {
    related: p(
      `延伸閱讀：治理與人機把關見${a('/articles/human-in-the-loop-ai-agent', 'Human in the loop 是什麼')}；當期週報背景見${a('/articles/ai-news-0629', '本週 AI：Fable 5 回歸、Meta 算力與 Codex Micro')}。`,
    ),
  },

  'ai-news-0629': {
    related: p(
      `延伸閱讀：Fable 5 完整整理見${a('/articles/claude-fable-5-redeployment', 'Claude Fable 5 重新部署')}；Codex 產品線見${a('/articles/openai-codex-update', 'OpenAI Codex 是什麼')}；更多週報見${a('/ai-news', 'AI 產業動態列表')}。`,
    ),
  },

  'ai-agent-enterprise-workflow': {
    related: p(
      `延伸閱讀：定義見${a('/articles/what-is-ai-agent', 'AI Agent 是什麼')}；導入條件見${a('/articles/enterprise-ai-agent-guide', '企業導入 AI Agent 指南')}；工具呼叫見${a('/articles/what-is-ai-tool-use', 'Tool Use 是什麼')}；人工審核見${a('/articles/human-in-the-loop-ai-agent', 'Human in the loop 是什麼')}。`,
    ),
  },

  'what-is-ai-tool-use': {
    related: p(
      `延伸閱讀：Agent 定義見${a('/articles/what-is-ai-agent', 'AI Agent 是什麼')}；如何串成流程見${a('/articles/ai-agent-enterprise-workflow', 'AI Agent 工作流程')}；權限與把關見${a('/articles/human-in-the-loop-ai-agent', 'Human in the loop 是什麼')}；背景資料品質見${a('/articles/what-is-context', 'AI 上下文 Context 是什麼')}。`,
    ),
  },

  'claude-tag-slack-ai-agent': {
    related: p(
      `延伸閱讀：通用定義見${a('/articles/what-is-ai-agent', 'AI Agent 是什麼')}；同品牌工作台見${a('/articles/what-is-claude-cowork', 'Claude Cowork 是什麼')}；權限與風險見${a('/articles/human-in-the-loop-ai-agent', 'Human in the loop 是什麼')}。`,
    ),
  },

  'ai-news-0622': {
    related: p(
      `延伸閱讀：模型安全與人機把關見${a('/articles/human-in-the-loop-ai-agent', 'Human in the loop 是什麼')}；成本與成效見${a('/articles/ai-roi-challenge', '企業 AI 導入 ROI')}；更多週報見${a('/ai-news', 'AI 產業動態列表')}。`,
    ),
  },

  'ai-roi-challenge': {
    related: p(
      `延伸閱讀：如何挑第一條流程見${a('/articles/ai-agent-enterprise-workflow', 'AI Agent 工作流程')}；導入前條件見${a('/articles/enterprise-ai-agent-guide', '企業導入 AI Agent 指南')}；若要談落地方案可看${a('/solutions', 'AI 解決方案')}。`,
    ),
  },

  'what-is-llm': {
    related: p(
      `延伸閱讀：為什麼回答品質不穩，見${a('/articles/what-is-context', 'AI 上下文 Context 是什麼')}；LLM 之上的任務系統見${a('/articles/what-is-ai-agent', 'AI Agent 是什麼')}；如何接外部資料見${a('/articles/what-is-ai-tool-use', 'Tool Use 是什麼')}。`,
    ),
  },

  'claude-design-update-0617': {
    related: p(
      `延伸閱讀：同品牌工作台見${a('/articles/what-is-claude-cowork', 'Claude Cowork 是什麼')}；通用流程設計見${a('/articles/ai-agent-enterprise-workflow', 'AI Agent 工作流程')}。`,
    ),
  },

  'ai-news-0615': {
    related: p(
      `延伸閱讀：Siri 產品解析見${a('/articles/apple-intelligence-siri-ai', 'Apple Intelligence 與 Siri AI')}；Agent 安全與人工把關見${a('/articles/human-in-the-loop-ai-agent', 'Human in the loop 是什麼')}；更多週報見${a('/ai-news', 'AI 產業動態列表')}。`,
    ),
  },

  'microsoft-copilot-cowork': {
    related: p(
      `延伸閱讀：對照產品見${a('/articles/what-is-claude-cowork', 'Claude Cowork 是什麼')}；企業導入條件見${a('/articles/enterprise-ai-agent-guide', '企業導入 AI Agent 指南')}；長任務流程設計見${a('/articles/ai-agent-enterprise-workflow', 'AI Agent 工作流程')}。`,
    ),
  },

  'ai-news-0608': {
    related: p(
      `延伸閱讀：Siri 與系統級 AI 見${a('/articles/apple-intelligence-siri-ai', 'Apple Intelligence 與 Siri AI')}；ChatGPT 走向工作入口的概念背景見${a('/articles/what-is-ai-agent', 'AI Agent 是什麼')}；更多週報見${a('/ai-news', 'AI 產業動態列表')}。`,
    ),
  },

  'apple-intelligence-siri-ai': {
    related: p(
      `延伸閱讀：當期產業背景見${a('/articles/ai-news-0608', '本週 AI：Siri AI、Amazon 算力與 ChatGPT 入口戰')}；若想對照「會做事的 AI」概念，可看${a('/articles/what-is-ai-agent', 'AI Agent 是什麼')}。`,
    ),
  },

  'what-is-claude-cowork': {
    related: p(
      `延伸閱讀：工作流程設計見${a('/articles/ai-agent-enterprise-workflow', 'AI Agent 工作流程')}；企業導入條件見${a('/articles/enterprise-ai-agent-guide', '企業導入 AI Agent 指南')}；競品比較見${a('/articles/microsoft-copilot-cowork', 'Copilot Cowork 與 Claude Cowork 比較')}。`,
    ),
  },

  'microsoft-ai-system': {
    related: p(
      `延伸閱讀：微軟工作型 Agent 產品見${a('/articles/microsoft-copilot-cowork', 'Copilot Cowork 是什麼')}；企業導入框架見${a('/articles/enterprise-ai-agent-guide', '企業導入 AI Agent 指南')}。`,
    ),
  },

  'openai-codex-update': {
    related: p(
      `延伸閱讀：工具呼叫觀念見${a('/articles/what-is-ai-tool-use', 'Tool Use 是什麼')}；團隊流程設計見${a('/articles/ai-agent-enterprise-workflow', 'AI Agent 工作流程')}；審核與人機把關見${a('/articles/human-in-the-loop-ai-agent', 'Human in the loop 是什麼')}。`,
    ),
  },

  'ai-native-startup': {
    related: p(
      `延伸閱讀：驗證與成效指標見${a('/articles/ai-roi-challenge', '企業 AI 導入 ROI')}；營運流程設計見${a('/articles/ai-agent-enterprise-workflow', 'AI Agent 工作流程')}；Claude 工作台產品見${a('/articles/what-is-claude-cowork', 'Claude Cowork 是什麼')}。`,
    ),
  },

  'what-is-context': {
    related: p(
      `延伸閱讀：模型如何生成文字見${a('/articles/what-is-llm', 'LLM 是什麼')}；讀檔與呼叫功能見${a('/articles/what-is-ai-tool-use', 'Tool Use 是什麼')}；多步驟任務系統見${a('/articles/what-is-ai-agent', 'AI Agent 是什麼')}。`,
    ),
  },

  'what-is-ai-agent': {
    polish(html) {
      let h = html;
      const linked = `本文先釐清定義與差異；企業導入步驟請見${a('/articles/enterprise-ai-agent-guide', '企業導入 AI Agent 指南')}，工作流程設計請見${a('/articles/ai-agent-enterprise-workflow', 'AI Agent 工作流程')}。`;
      // Old boundary (pre-fix) or unwrapped boundary (after re-run)
      const candidates = [
        '本文先釐清定義與差異；企業導入步驟與工作流程設計，請另見專文。',
        '本文先釐清定義與差異；企業導入步驟請見企業導入 AI Agent 指南，工作流程設計請見 AI Agent 工作流程。',
        '本文先釐清定義與差異；企業導入步驟請見企業導入 AI Agent 指南，工作流程設計請見AI Agent 工作流程。',
      ];
      for (const from of candidates) {
        if (h.includes(from)) {
          h = replaceOnce(h, from, linked);
          break;
        }
      }
      return h;
    },
    related: p(
      `延伸閱讀：工具呼叫能力見${a('/articles/what-is-ai-tool-use', 'Tool Use 是什麼')}；人工把關見${a('/articles/human-in-the-loop-ai-agent', 'Human in the loop 是什麼')}。`,
    ),
  },
};

function transformContent(html, fix) {
  let h = unwrapInternalLinks(html);
  h = removeAutoRelatedParagraphs(h);
  if (fix.polish) h = fix.polish(h);
  if (fix.related) h = insertRelatedBlock(h, fix.related);
  // collapse excessive blank lines from removals
  h = h.replace(/\n{3,}/g, '\n\n');
  return h;
}

function summarizeInternalLinks(html) {
  return [...html.matchAll(/<a href="(\/(?:articles\/[^"]+|ai-news|solutions))">([^<]*)<\/a>/g)].map(
    (m) => `${m[2]} → ${m[1]}`,
  );
}

async function simulateFromDump() {
  const { readFileSync } = await import('fs');
  const { resolve, dirname } = await import('path');
  const { fileURLToPath } = await import('url');
  const here = dirname(fileURLToPath(import.meta.url));
  const dump = JSON.parse(readFileSync(resolve(here, '_phase2b/articles-current.json'), 'utf8'));
  const slugs = onlySlugs || Object.keys(FIXES);
  for (const slug of slugs) {
    const row = dump.find((a) => a.slug === slug);
    const fix = FIXES[slug];
    if (!row || !fix) {
      console.log(slug, 'missing');
      continue;
    }
    const next = transformContent(row.content, fix);
    const links = summarizeInternalLinks(next);
    const short = links.filter((l) => {
      const anchor = l.split(' → ')[0];
      return anchor.length <= 4;
    });
    console.log(`\n=== ${slug} ===`);
    console.log('links:', links.length);
    links.forEach((l) => console.log(' ', l));
    if (short.length) console.log('WARN short anchors:', short);
    // show if mid-sentence short words still linked poorly - check first paragraph
    const p0 = (next.match(/<p[^>]*>([\s\S]*?)<\/p>/) || [])[1] || '';
    const p0plain = p0.replace(/<[^>]+>/g, '');
    console.log('P0:', p0plain.slice(0, 120));
  }
}

async function main() {
  if (simulateDump) {
    await simulateFromDump();
    return;
  }

  const slugs = onlySlugs || Object.keys(FIXES);
  console.log(dryRun ? 'DRY RUN' : 'APPLYING internal-link fixes');
  const results = [];

  for (const slug of slugs) {
    const fix = FIXES[slug];
    if (!fix) {
      results.push({ slug, status: 'no_fix' });
      continue;
    }
    const row = await prisma.article.findFirst({ where: { slug } });
    if (!row) {
      results.push({ slug, status: 'missing' });
      continue;
    }
    const next = transformContent(row.content || '', fix);
    const links = summarizeInternalLinks(next);
    if (next === row.content) {
      results.push({ slug, status: 'unchanged', links: links.length });
      continue;
    }
    if (dryRun) {
      results.push({
        slug,
        status: 'would_update',
        delta: next.length - row.content.length,
        links: links.length,
      });
      continue;
    }
    await prisma.article.update({ where: { id: row.id }, data: { content: next } });
    results.push({
      slug,
      status: 'updated',
      delta: next.length - row.content.length,
      links: links.length,
    });
  }

  console.table(results);
}

main()
  .catch((err) => {
    console.error(err);
    process.exitCode = 1;
  })
  .finally(async () => {
    if (prisma) await prisma.$disconnect();
  });
