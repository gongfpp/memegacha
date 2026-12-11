// Cloudflare Pages Function: Shareable 9-Slot Museum Showcase (?vault=XXXXXX) backed by D1
// POST /api/vault  -> { title, slots } => creates short 6-char vault ID
// GET  /api/vault?id=XXXXXX -> returns vault JSON + likes
// PUT  /api/vault  -> { id } => increments likes ("馆藏认证 +1")

function randomVaultId() {
  const chars = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  return Array.from({ length: 6 }, () => chars[Math.floor(Math.random() * chars.length)]).join("");
}

async function ensureVaultTable(db) {
  await db.prepare(`
    CREATE TABLE IF NOT EXISTS museum_vaults (
      id TEXT PRIMARY KEY,
      title TEXT NOT NULL,
      slots_json TEXT NOT NULL,
      likes INTEGER NOT NULL DEFAULT 0,
      created_at INTEGER NOT NULL
    )
  `).run();
}

export async function onRequestGet(context) {
  const { env, request } = context;
  if (!env || !env.DB) return Response.json({ ok: false, error: "offline" }, { status: 503 });
  try {
    const url = new URL(request.url);
    const id = String(url.searchParams.get("id") || "").trim().toUpperCase();
    if (!/^[A-Z0-9]{6}$/.test(id)) return Response.json({ ok: false, error: "invalid_id" }, { status: 400 });
    await ensureVaultTable(env.DB);
    const row = await env.DB.prepare("SELECT id, title, slots_json, likes, created_at FROM museum_vaults WHERE id = ?").bind(id).first();
    if (!row) return Response.json({ ok: false, error: "not_found" }, { status: 404 });
    return Response.json({ ok: true, id: row.id, title: row.title, slots: JSON.parse(row.slots_json || "[]"), likes: row.likes || 0 });
  } catch (e) {
    return Response.json({ ok: false }, { status: 500 });
  }
}

export async function onRequestPost(context) {
  const { env, request } = context;
  if (!env || !env.DB) return Response.json({ ok: false, error: "offline" }, { status: 503 });
  try {
    const body = await request.json();
    const title = String(body.title || "My MEMEGACHA Vault").trim().slice(0, 36);
    const rawSlots = Array.isArray(body.slots) ? body.slots.slice(0, 9) : [];
    const cleanSlots = rawSlots
      .filter(s => s && typeof s.id === "string" && s.id.length <= 48)
      .map(s => ({
        id: s.id,
        edition: ["none", "foil", "holo", "poly", "neg"].includes(s.edition) ? s.edition : "none",
        grade: Number(s.grade) >= 1 && Number(s.grade) <= 10 ? Number(s.grade) : 0,
        misprint: !!s.misprint
      }));
    if (!cleanSlots.length) return Response.json({ ok: false, error: "empty" }, { status: 400 });

    await ensureVaultTable(env.DB);
    const id = randomVaultId();
    await env.DB.prepare(
      "INSERT INTO museum_vaults (id, title, slots_json, likes, created_at) VALUES (?, ?, ?, 0, ?)"
    ).bind(id, title, JSON.stringify(cleanSlots), Date.now()).run();

    return Response.json({ ok: true, id });
  } catch (e) {
    return Response.json({ ok: false }, { status: 500 });
  }
}

export async function onRequestPut(context) {
  const { env, request } = context;
  if (!env || !env.DB) return Response.json({ ok: false, error: "offline" }, { status: 503 });
  try {
    const body = await request.json();
    const id = String(body.id || "").trim().toUpperCase();
    if (!/^[A-Z0-9]{6}$/.test(id)) return Response.json({ ok: false }, { status: 400 });
    await ensureVaultTable(env.DB);
    await env.DB.prepare("UPDATE museum_vaults SET likes = likes + 1 WHERE id = ?").bind(id).run();
    const row = await env.DB.prepare("SELECT likes FROM museum_vaults WHERE id = ?").bind(id).first();
    return Response.json({ ok: true, id, likes: row ? row.likes : 1 });
  } catch (e) {
    return Response.json({ ok: false }, { status: 500 });
  }
}
