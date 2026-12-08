// Cloudflare Pages Function: Minimalist Card Rating with Cancel/Switch Support
// GET  /api/rate?id=<cardId>                     -> { ok, score, count }
// POST /api/rate { cardId, vote, prevVote }      -> vote: "up" | "down" | "" (cancel)

async function ensureRateTable(db) {
  await db.prepare(`
    CREATE TABLE IF NOT EXISTS card_ratings (
      card_id TEXT PRIMARY KEY,
      up_votes INTEGER NOT NULL DEFAULT 0,
      down_votes INTEGER NOT NULL DEFAULT 0
    )
  `).run();
}

function calcAvgScore(up, down) {
  const total = up + down;
  if (total <= 0) return null;
  const avg = (up * 10 + down * 2 + 14) / (total + 2);
  return Number(avg.toFixed(1));
}

export async function onRequestGet(context) {
  const { env, request } = context;
  if (!env || !env.DB) return Response.json({ ok: false, error: "offline" }, { status: 503 });
  try {
    const url = new URL(request.url);
    const cardId = String(url.searchParams.get("id") || "").trim().toLowerCase();
    if (!cardId || cardId.length > 48) return Response.json({ ok: false }, { status: 400 });
    await ensureRateTable(env.DB);
    const row = await env.DB.prepare("SELECT up_votes, down_votes FROM card_ratings WHERE card_id = ?").bind(cardId).first();
    const up = row ? row.up_votes : 0;
    const down = row ? row.down_votes : 0;
    return Response.json({ ok: true, score: calcAvgScore(up, down), count: up + down });
  } catch (e) {
    return Response.json({ ok: false }, { status: 500 });
  }
}

export async function onRequestPost(context) {
  const { env, request } = context;
  if (!env || !env.DB) return Response.json({ ok: false, error: "offline" }, { status: 503 });
  try {
    const body = await request.json();
    const cardId = String(body.cardId || "").trim().toLowerCase();
    const vote = ["up", "down", ""].includes(body.vote) ? body.vote : null;
    const prevVote = ["up", "down", ""].includes(body.prevVote) ? body.prevVote : "";
    if (!cardId || cardId.length > 48 || vote === null) {
      return Response.json({ ok: false }, { status: 400 });
    }
    const dUp = (vote === "up" ? 1 : 0) - (prevVote === "up" ? 1 : 0);
    const dDown = (vote === "down" ? 1 : 0) - (prevVote === "down" ? 1 : 0);

    await ensureRateTable(env.DB);
    await env.DB.prepare(
      "INSERT INTO card_ratings (card_id, up_votes, down_votes) VALUES (?, ?, ?) ON CONFLICT(card_id) DO UPDATE SET up_votes = MAX(0, up_votes + ?), down_votes = MAX(0, down_votes + ?)"
    ).bind(cardId, Math.max(0, dUp), Math.max(0, dDown), dUp, dDown).run();

    const row = await env.DB.prepare("SELECT up_votes, down_votes FROM card_ratings WHERE card_id = ?").bind(cardId).first();
    const up = row ? row.up_votes : 0;
    const down = row ? row.down_votes : 0;
    return Response.json({ ok: true, score: calcAvgScore(up, down), count: up + down });
  } catch (e) {
    return Response.json({ ok: false }, { status: 500 });
  }
}
