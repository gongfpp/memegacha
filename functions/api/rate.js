// Cloudflare Pages Function: Minimalist Card Rating (🔺顶级 / 🔻拉完了 -> Average Score)
// GET  /api/rate?id=<cardId>         -> { ok, score, count }
// POST /api/rate { cardId, vote }    -> vote: "up" (10) | "down" (2), returns updated { ok, score, count }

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
  // Bayesian smoothing with 2 neutral prior votes (7.0) so 1 vote doesn't swing wildly to 2.0/10.0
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
    const vote = body.vote;
    if (!cardId || cardId.length > 48 || (vote !== "up" && vote !== "down")) {
      return Response.json({ ok: false }, { status: 400 });
    }
    await ensureRateTable(env.DB);
    await env.DB.prepare(
      "INSERT INTO card_ratings (card_id, up_votes, down_votes) VALUES (?, ?, ?) ON CONFLICT(card_id) DO UPDATE SET up_votes = up_votes + excluded.up_votes, down_votes = down_votes + excluded.down_votes"
    ).bind(cardId, vote === "up" ? 1 : 0, vote === "down" ? 1 : 0).run();
    const row = await env.DB.prepare("SELECT up_votes, down_votes FROM card_ratings WHERE card_id = ?").bind(cardId).first();
    const up = row ? row.up_votes : 0;
    const down = row ? row.down_votes : 0;
    return Response.json({ ok: true, score: calcAvgScore(up, down), count: up + down });
  } catch (e) {
    return Response.json({ ok: false }, { status: 500 });
  }
}
