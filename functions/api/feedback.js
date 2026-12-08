// Cloudflare Pages Function: Open Feedback & Suggestion Board (D1)
// GET  /api/feedback?cat=all|card|feature|bug  -> list suggestions
// POST /api/feedback                           -> submit suggestion (no keyword censorship; basic length & 10s anti-flood)
// PUT  /api/feedback                           -> upvote { id }

const VALID_CATS = new Set(["card", "feature", "bug"]);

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
  if (!env || !env.DB) return Response.json({ ok: false, error: "offline_mode", items: [] }, { status: 503 });
  try {
    await ensureFeedbackTable(env.DB);
    const url = new URL(request.url);
    const cat = url.searchParams.get("cat") || "all";
    const stmt = VALID_CATS.has(cat)
      ? env.DB.prepare("SELECT id, category, title, content, author, upvotes, created_at FROM feedback_posts WHERE status = 'approved' AND category = ? ORDER BY upvotes DESC, created_at DESC LIMIT 60").bind(cat)
      : env.DB.prepare("SELECT id, category, title, content, author, upvotes, created_at FROM feedback_posts WHERE status = 'approved' ORDER BY upvotes DESC, created_at DESC LIMIT 60");
    const { results } = await stmt.all();
    return Response.json({ ok: true, items: results || [] });
  } catch (err) {
    return Response.json({ ok: false, error: "db_error", items: [] }, { status: 500 });
  }
}

export async function onRequestPost(context) {
  const { env, request } = context;
  if (!env || !env.DB) return Response.json({ ok: false, error: "offline_mode", msgZh: "离线单机模式下留言板暂不可用" }, { status: 503 });
  try {
    const body = await request.json();
    const cat = VALID_CATS.has(body.category) ? body.category : "feature";
    const title = String(body.title || "").trim().slice(0, 60);
    const content = String(body.content || "").trim().slice(0, 400);
    const author = String(body.author || "").trim().slice(0, 24) || "匿名玩家";

    if (!title || !content) {
      return Response.json({ ok: false, error: "empty", msgZh: "请填写标题和内容", msgEn: "Please fill in title and content" }, { status: 400 });
    }

    await ensureFeedbackTable(env.DB);
    const ip = request.headers.get("CF-Connecting-IP") || "unknown";
    const ipHash = await sha256Short(ip + ":mg-fb-v1");
    const now = Date.now();

    const recent = await env.DB.prepare(
      "SELECT COUNT(*) AS cnt FROM feedback_posts WHERE ip_hash = ? AND created_at > ?"
    ).bind(ipHash, now - 10 * 1000).first();
    if (recent && recent.cnt >= 1) {
      return Response.json({ ok: false, error: "rate_limited", msgZh: "提交太快了，请 10 秒后再试", msgEn: "Please wait 10 seconds" }, { status: 429 });
    }

    const ins = await env.DB.prepare(
      "INSERT INTO feedback_posts (category, title, content, author, ip_hash, upvotes, status, created_at) VALUES (?, ?, ?, ?, ?, 1, 'approved', ?)"
    ).bind(cat, title, content, author, ipHash, now).run();

    return Response.json({
      ok: true,
      item: { id: ins.meta ? ins.meta.last_row_id : now, category: cat, title, content, author, upvotes: 1, created_at: now }
    });
  } catch (err) {
    return Response.json({ ok: false, error: "db_error", msgZh: "提交失败，请稍后重试" }, { status: 500 });
  }
}

export async function onRequestPut(context) {
  const { env, request } = context;
  if (!env || !env.DB) return Response.json({ ok: false, error: "offline_mode" }, { status: 503 });
  try {
    const body = await request.json();
    const id = Number(body.id);
    if (!Number.isInteger(id) || id <= 0) return Response.json({ ok: false }, { status: 400 });
    await ensureFeedbackTable(env.DB);
    await env.DB.prepare("UPDATE feedback_posts SET upvotes = upvotes + 1 WHERE id = ?").bind(id).run();
    const row = await env.DB.prepare("SELECT upvotes FROM feedback_posts WHERE id = ?").bind(id).first();
    return Response.json({ ok: true, id, upvotes: row ? row.upvotes : 1 });
  } catch (err) {
    return Response.json({ ok: false }, { status: 500 });
  }
}
