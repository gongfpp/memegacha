// Cloudflare Pages Function: Single-Use 1-to-1 Card Gift Codes backed by D1
// POST /api/gift  -> { cardId, edition } => creates a unique one-time code MG-XXXX-XXXX
// PUT  /api/gift  -> { code }            => atomically claims it ONCE (second attempt fails)

function randomCode() {
  const chars = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  const pick = (n) => Array.from({ length: n }, () => chars[Math.floor(Math.random() * chars.length)]).join("");
  return `MG-${pick(4)}-${pick(4)}`;
}

async function ensureTable(db) {
  await db.prepare(`
    CREATE TABLE IF NOT EXISTS card_gifts (
      code TEXT PRIMARY KEY,
      card_id TEXT NOT NULL,
      edition TEXT NOT NULL DEFAULT 'none',
      created_at TEXT DEFAULT CURRENT_TIMESTAMP,
      claimed INTEGER NOT NULL DEFAULT 0,
      claimed_at TEXT
    )
  `).run();
}

export async function onRequestPost(context) {
  const { env, request } = context;
  if (!env || !env.DB) {
    return Response.json({ ok: false, error: "offline_mode" }, { status: 503 });
  }
  try {
    const body = await request.json();
    const cardId = String(body.cardId || "").trim().toLowerCase();
    const edition = ["none", "foil", "holo", "poly", "neg"].includes(body.edition) ? body.edition : "none";
    if (!cardId || cardId.length > 48) {
      return Response.json({ ok: false, error: "invalid_card" }, { status: 400 });
    }
    await ensureTable(env.DB);
    const code = randomCode();
    await env.DB.prepare(
      "INSERT INTO card_gifts (code, card_id, edition, claimed) VALUES (?, ?, ?, 0)"
    ).bind(code, cardId, edition).run();

    return Response.json({ ok: true, code, cardId, edition });
  } catch (err) {
    return Response.json({ ok: false, error: "db_error" }, { status: 500 });
  }
}

export async function onRequestPut(context) {
  const { env, request } = context;
  if (!env || !env.DB) {
    return Response.json({ ok: false, error: "offline_mode" }, { status: 503 });
  }
  try {
    const body = await request.json();
    const code = String(body.code || "").trim().toUpperCase();
    if (!/^MG-[A-Z0-9]{4}-[A-Z0-9]{4}$/.test(code)) {
      return Response.json({ ok: false, error: "invalid_code" }, { status: 400 });
    }
    await ensureTable(env.DB);
    const row = await env.DB.prepare(
      "SELECT code, card_id, edition, claimed FROM card_gifts WHERE code = ?"
    ).bind(code).first();

    if (!row) {
      return Response.json({ ok: false, error: "not_found" }, { status: 404 });
    }
    if (row.claimed) {
      return Response.json({ ok: false, error: "already_claimed" }, { status: 409 });
    }

    // Atomic conditional update prevents race-condition double claims
    const res = await env.DB.prepare(
      "UPDATE card_gifts SET claimed = 1, claimed_at = CURRENT_TIMESTAMP WHERE code = ? AND claimed = 0"
    ).bind(code).run();

    if (!res.meta || res.meta.changes === 0) {
      return Response.json({ ok: false, error: "already_claimed" }, { status: 409 });
    }

    return Response.json({ ok: true, cardId: row.card_id, edition: row.edition });
  } catch (err) {
    return Response.json({ ok: false, error: "db_error" }, { status: 500 });
  }
}
