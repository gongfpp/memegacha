// Cloudflare Pages Function: /api/stats
// Reads and increments global pack-opening statistics in Cloudflare D1 (binding: DB).
// Gracefully degrades if D1 is not bound yet so static previews never break.

const CORS_HEADERS = {
  "Content-Type": "application/json; charset=utf-8",
  "Cache-Control": "no-store",
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type"
};

export async function onRequestOptions() {
  return new Response(null, { status: 204, headers: CORS_HEADERS });
}

export async function onRequestGet({ env }) {
  if (!env || !env.DB) {
    return new Response(
      JSON.stringify({ ok: true, mode: "local-fallback", packs_opened: 0, cards_pulled: 0, ex_pulls: 0 }),
      { headers: CORS_HEADERS }
    );
  }

  try {
    const { results } = await env.DB.prepare("SELECT key, value FROM global_stats").all();
    const stats = { packs_opened: 0, cards_pulled: 0, ex_pulls: 0 };
    for (const row of results || []) {
      stats[row.key] = Number(row.value) || 0;
    }
    return new Response(JSON.stringify({ ok: true, mode: "d1", ...stats }), { headers: CORS_HEADERS });
  } catch (err) {
    return new Response(
      JSON.stringify({ ok: false, error: "d1_query_failed", packs_opened: 0, cards_pulled: 0 }),
      { status: 200, headers: CORS_HEADERS }
    );
  }
}

export async function onRequestPost({ request, env }) {
  let body = {};
  try {
    body = await request.json();
  } catch (e) {
    return new Response(JSON.stringify({ ok: false, error: "invalid_json" }), { status: 400, headers: CORS_HEADERS });
  }

  if (!env || !env.DB) {
    return new Response(JSON.stringify({ ok: true, mode: "local-fallback" }), { headers: CORS_HEADERS });
  }

  try {
    const packs = Math.max(1, Math.min(20, Number(body.packs) || 1));
    const cards = Array.isArray(body.cards) ? body.cards.slice(0, 60) : [];
    const exCount = Math.max(0, Math.min(60, Number(body.exCount) || 0));

    const stmts = [
      env.DB.prepare("UPDATE global_stats SET value = value + ?, updated_at = datetime('now') WHERE key = 'packs_opened'").bind(packs),
      env.DB.prepare("UPDATE global_stats SET value = value + ?, updated_at = datetime('now') WHERE key = 'cards_pulled'").bind(cards.length || packs * 3)
    ];

    if (exCount > 0) {
      stmts.push(
        env.DB.prepare("UPDATE global_stats SET value = value + ?, updated_at = datetime('now') WHERE key = 'ex_pulls'").bind(exCount)
      );
    }

    for (const item of cards) {
      if (item && item.id && item.rarity) {
        stmts.push(
          env.DB.prepare(
            "INSERT INTO card_drops (card_id, rarity, drop_count, last_pulled_at) VALUES (?, ?, 1, datetime('now')) ON CONFLICT(card_id) DO UPDATE SET drop_count = drop_count + 1, last_pulled_at = datetime('now')"
          ).bind(String(item.id).slice(0, 64), String(item.rarity).slice(0, 12))
        );
      }
    }

    if (body.redeemCode) {
      const country = request.cf ? request.cf.country : "XX";
      stmts.push(
        env.DB.prepare("INSERT INTO redeem_logs (code, country) VALUES (?, ?)").bind(String(body.redeemCode).slice(0, 32), country)
      );
    }

    await env.DB.batch(stmts);
    const { results } = await env.DB.prepare("SELECT key, value FROM global_stats").all();
    const stats = { packs_opened: 0, cards_pulled: 0, ex_pulls: 0 };
    for (const row of results || []) stats[row.key] = Number(row.value) || 0;

    return new Response(JSON.stringify({ ok: true, mode: "d1", ...stats }), { headers: CORS_HEADERS });
  } catch (err) {
    return new Response(JSON.stringify({ ok: false, error: "d1_write_failed" }), { status: 200, headers: CORS_HEADERS });
  }
}
