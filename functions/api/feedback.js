// Cloudflare Pages Function: Strictly Moderated Feedback & Card/Feature Suggestion Board (D1)
// GET  /api/feedback?cat=all|card|feature|bug  -> list approved suggestions
// POST /api/feedback                           -> submit structured suggestion (strict moderation + rate limit)
// PUT  /api/feedback                           -> upvote a suggestion { id }

const VALID_CATS = new Set(["card", "feature", "bug"]);

// Normalize text to defeat spacing/symbol/zero-width bypasses
function normalizeForAudit(str) {
  return String(str || "")
    .toLowerCase()
    .replace(/[\u200B-\u200D\uFEFF\s_\-.*•·|/\\~`'".,!?，。！？、：:;；()（）【】[\]]+/g, "");
}

// Strict zero-tolerance content moderation rules
// Categories: NSFW, Terrorism, Violence/Gore/Self-Harm, Politics, Spam/Links, Pure Small Talk
const BLOCK_RULES = [
  {
    code: "no_links",
    msgZh: "禁止发布网址、联系方式或广告引流内容",
    msgEn: "Links, contact handles, and promotional spam are not allowed",
    test: (raw) => /(https?:\/\/|www\.|\.(com|cn|net|org|icu|xyz|top|io|me|tv|gg)\b|微信|vx[:：]|v信|加我q|qq群|tg群|telegram|discord\.gg|代充|刷钻|兼职|博彩|赌博|彩票)/i.test(raw)
  },
  {
    code: "nsfw",
    msgZh: "内容触发安全审查（禁止 NSFW / 色情低俗内容）",
    msgEn: "Rejected by safety filter (NSFW / adult content prohibited)",
    test: (raw, norm) => /(porn|nsfw|hentai|xxx|nude|nudity|erotic|blowjob|masturbat|fetish|onlyfans|stripper|sex\s*video|r18|18\+|色情|黄片|毛片|av女优|约炮|裸聊|自慰|口交|做爱|性交|强奸|乱伦|嫖娼|卖淫|援交|招嫖|情色|里番|本子|肉番|露点|淫秽|骚货|操你|草泥马|nmsl|sb\b|傻逼|煞笔|妈逼|滚蛋)/i.test(raw) ||
      /(色情|黄片|裸聊|约炮|强奸|乱伦|嫖娼|卖淫|淫秽|里番|情色|porn|hentai|nsfw|onlyfans)/i.test(norm)
  },
  {
    code: "terrorism",
    msgZh: "内容触发安全审查（禁止恐怖主义与极端内容）",
    msgEn: "Rejected by safety filter (terrorism / extremism prohibited)",
    test: (raw, norm) => /(terroris|isis|isil|alqaeda|al-qaeda|jihad|bomb\s*making|explosive|ied\b|mass\s*shooting|bioweapon|恐怖主义|恐怖分子|恐袭|基地组织|伊斯兰国|圣战|制造炸弹|自制炸药|极端组织|暴恐|劫机|人体炸弹)/i.test(raw) ||
      /(恐怖主义|恐怖分子|恐袭|制造炸弹|自制炸药|极端组织|暴恐|isis|alqaeda|terroris)/i.test(norm)
  },
  {
    code: "violence",
    msgZh: "内容触发安全审查（禁止暴力血腥与违禁内容）",
    msgEn: "Rejected by safety filter (violence, gore, or self-harm prohibited)",
    test: (raw, norm) => /(gore|behead|dismember|murder|homicide|suicide|selfharm|self-harm|kill\s*yourself|kys\b|torture|slaughter|massacre|meth|cocaine|heroin|fentanyl|枪击|杀人|分尸|斩首|血腥|虐杀|屠杀|碎尸|自杀|自残|割腕|跳楼|毒品|冰毒|海洛因|大麻|芬太尼|枪支|买卖枪)/i.test(raw) ||
      /(分尸|斩首|血腥|虐杀|屠杀|碎尸|自杀|自残|冰毒|海洛因|芬太尼|behead|dismember|suicide|massacre)/i.test(norm)
  },
  {
    code: "politics",
    msgZh: "内容触发安全审查（禁止政治人物、党派与政治议题）",
    msgEn: "Rejected by safety filter (political topics and figures prohibited)",
    test: (raw, norm) => /(trump|biden|obama|putin|zelensky|xi\s*jinping|ccp\b|gop\b|democrat|republican|election|parliament|senate|congress|protest|revolution|regime|dictator|communis|fascis|nazi|hitler|taiwan\s*indep|政治|政党|国家领导|总统|总理|主席|中共|共产党|国民党|民进党|民主党|共和党|特朗普|川普|拜登|普京|泽连斯基|台独|港独|藏独|疆独|游行|示威|抗议|政变|选举|议会|国会|纳粹|希特勒|法西斯|文革|六四|敏感词|反动|推翻)/i.test(raw) ||
      /(政治|政党|领导人|共产党|国民党|民进党|台独|港独|藏独|疆独|特朗普|川普|拜登|普京|纳粹|希特勒|法西斯|六四|文革|trump|biden|putin|nazi|hitler)/i.test(norm)
  },
  {
    code: "small_talk",
    msgZh: "仅接受具体的新卡牌、新功能或 Bug 建议，请勿发送无意义闲聊或灌水",
    msgEn: "Please submit a specific card idea, feature suggestion, or bug report (no casual chat)",
    test: (raw, norm, title, content) => {
      const t = String(title || "").trim();
      const c = String(content || "").trim();
      const chatOnly = /^(你好|您好|哈喽|嗨|在吗|有人吗|测试|test|hello|hi|hey|ok|好的|打卡|签到|沙发|前排|第一|来了|路过|哈哈哈+|嘿嘿+|666+|牛逼|不错|好玩|赞|顶|水一下|无聊|聊聊天|交个朋友|交朋友|找人聊|啊|呀|哦|嗯)+[!！。.~～?？\s]*$/i;
      if (chatOnly.test(t) || chatOnly.test(c)) return true;
      if (/(聊聊天|找人聊|交个朋友|有人聊天吗|处cp|扩列|互粉|互赞|滴滴我|无聊死了|纯水|水一贴|签到打卡)/i.test(c)) return true;
      if (/^(.)\1{5,}$/.test(normalizeForAudit(c))) return true;
      return false;
    }
  }
];

function moderateSubmission(cat, title, content, author) {
  if (!VALID_CATS.has(cat)) {
    return { ok: false, code: "bad_cat", msgZh: "请选择正确的反馈分类", msgEn: "Invalid category" };
  }
  const cleanTitle = String(title || "").trim();
  const cleanContent = String(content || "").trim();
  const cleanAuthor = String(author || "").trim().slice(0, 20) || "匿名玩家";

  if (cleanTitle.length < 2 || cleanTitle.length > 40) {
    return { ok: false, code: "bad_title", msgZh: "标题/卡牌名需在 2–40 字之间", msgEn: "Title must be 2–40 characters" };
  }
  if (cleanContent.length < 8 || cleanContent.length > 260) {
    return { ok: false, code: "bad_length", msgZh: "详细说明需在 8–260 字之间，请写清具体建议", msgEn: "Details must be 8–260 characters" };
  }

  const combinedRaw = `${cleanAuthor} ${cleanTitle} ${cleanContent}`;
  const combinedNorm = normalizeForAudit(combinedRaw);

  for (const rule of BLOCK_RULES) {
    if (rule.test(combinedRaw, combinedNorm, cleanTitle, cleanContent)) {
      return { ok: false, code: rule.code, msgZh: rule.msgZh, msgEn: rule.msgEn };
    }
  }

  return { ok: true, cat, title: cleanTitle, content: cleanContent, author: cleanAuthor };
}

async function sha256Short(text) {
  const buf = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(text));
  return Array.from(new Uint8Array(buf)).slice(0, 8).map(b => b.toString(16).padStart(2, "0")).join("");
}

async function ensureFeedbackTable(db) {
  await db.prepare(`
    CREATE TABLE IF NOT EXISTS feedback_posts (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      category TEXT NOT NULL,
      title TEXT NOT NULL,
      content TEXT NOT NULL,
      author TEXT NOT NULL,
      ip_hash TEXT NOT NULL,
      upvotes INTEGER NOT NULL DEFAULT 0,
      status TEXT NOT NULL DEFAULT 'approved',
      created_at INTEGER NOT NULL
    )
  `).run();
}

export async function onRequestGet(context) {
  const { env, request } = context;
  if (!env || !env.DB) {
    return Response.json({ ok: false, error: "offline_mode", items: [] }, { status: 503 });
  }
  try {
    await ensureFeedbackTable(env.DB);
    const url = new URL(request.url);
    const cat = url.searchParams.get("cat") || "all";
    let stmt;
    if (VALID_CATS.has(cat)) {
      stmt = env.DB.prepare(
        "SELECT id, category, title, content, author, upvotes, created_at FROM feedback_posts WHERE status = 'approved' AND category = ? ORDER BY upvotes DESC, created_at DESC LIMIT 50"
      ).bind(cat);
    } else {
      stmt = env.DB.prepare(
        "SELECT id, category, title, content, author, upvotes, created_at FROM feedback_posts WHERE status = 'approved' ORDER BY upvotes DESC, created_at DESC LIMIT 50"
      );
    }
    const { results } = await stmt.all();
    return Response.json({ ok: true, items: results || [] });
  } catch (err) {
    return Response.json({ ok: false, error: "db_error", items: [] }, { status: 500 });
  }
}

export async function onRequestPost(context) {
  const { env, request } = context;
  if (!env || !env.DB) {
    return Response.json({ ok: false, error: "offline_mode", msgZh: "离线单机模式下留言板暂不可用" }, { status: 503 });
  }
  try {
    const body = await request.json();
    const audit = moderateSubmission(body.category, body.title, body.content, body.author);
    if (!audit.ok) {
      return Response.json({ ok: false, error: audit.code, msgZh: audit.msgZh, msgEn: audit.msgEn }, { status: 400 });
    }

    await ensureFeedbackTable(env.DB);
    const ip = request.headers.get("CF-Connecting-IP") || "unknown";
    const ipHash = await sha256Short(ip + ":mg-fb-v1");
    const now = Date.now();

    // Rate limit: max 3 posts per 10 minutes per IP
    const recent = await env.DB.prepare(
      "SELECT COUNT(*) AS cnt FROM feedback_posts WHERE ip_hash = ? AND created_at > ?"
    ).bind(ipHash, now - 10 * 60 * 1000).first();
    if (recent && recent.cnt >= 3) {
      return Response.json({
        ok: false, error: "rate_limited",
        msgZh: "提交过于频繁，请 10 分钟后再试",
        msgEn: "Too many submissions; please wait 10 minutes"
      }, { status: 429 });
    }

    // Prevent exact duplicate content
    const dup = await env.DB.prepare(
      "SELECT id FROM feedback_posts WHERE title = ? AND content = ? LIMIT 1"
    ).bind(audit.title, audit.content).first();
    if (dup) {
      return Response.json({
        ok: false, error: "duplicate",
        msgZh: "已有相同建议，直接给它点个赞吧！",
        msgEn: "Duplicate suggestion already exists—upvote it instead!"
      }, { status: 409 });
    }

    const ins = await env.DB.prepare(
      "INSERT INTO feedback_posts (category, title, content, author, ip_hash, upvotes, status, created_at) VALUES (?, ?, ?, ?, ?, 1, 'approved', ?)"
    ).bind(audit.cat, audit.title, audit.content, audit.author, ipHash, now).run();

    return Response.json({
      ok: true,
      item: {
        id: ins.meta ? ins.meta.last_row_id : Date.now(),
        category: audit.cat,
        title: audit.title,
        content: audit.content,
        author: audit.author,
        upvotes: 1,
        created_at: now
      }
    });
  } catch (err) {
    return Response.json({ ok: false, error: "db_error", msgZh: "提交失败，请稍后重试" }, { status: 500 });
  }
}

export async function onRequestPut(context) {
  const { env, request } = context;
  if (!env || !env.DB) {
    return Response.json({ ok: false, error: "offline_mode" }, { status: 503 });
  }
  try {
    const body = await request.json();
    const id = Number(body.id);
    if (!Number.isInteger(id) || id <= 0) {
      return Response.json({ ok: false, error: "invalid_id" }, { status: 400 });
    }
    await ensureFeedbackTable(env.DB);
    await env.DB.prepare(
      "UPDATE feedback_posts SET upvotes = upvotes + 1 WHERE id = ? AND status = 'approved'"
    ).bind(id).run();
    const row = await env.DB.prepare("SELECT upvotes FROM feedback_posts WHERE id = ?").bind(id).first();
    return Response.json({ ok: true, id, upvotes: row ? row.upvotes : 1 });
  } catch (err) {
    return Response.json({ ok: false, error: "db_error" }, { status: 500 });
  }
}
