-- Cloudflare D1 Schema for MemeGacha (meme1b.gongfpp.com)
-- Run locally:  npx wrangler d1 execute meme1b-db --local --file=./schema.sql
-- Run remotely: npx wrangler d1 execute meme1b-db --remote --file=./schema.sql

CREATE TABLE IF NOT EXISTS global_stats (
  key TEXT PRIMARY KEY,
  value INTEGER NOT NULL DEFAULT 0,
  updated_at TEXT NOT NULL DEFAULT (datetime('now'))
);

INSERT OR IGNORE INTO global_stats (key, value) VALUES ('packs_opened', 0);
INSERT OR IGNORE INTO global_stats (key, value) VALUES ('cards_pulled', 0);
INSERT OR IGNORE INTO global_stats (key, value) VALUES ('ex_pulls', 0);

CREATE TABLE IF NOT EXISTS card_drops (
  card_id TEXT PRIMARY KEY,
  rarity TEXT NOT NULL,
  drop_count INTEGER NOT NULL DEFAULT 0,
  last_pulled_at TEXT NOT NULL DEFAULT (datetime('now'))
);

CREATE TABLE IF NOT EXISTS redeem_logs (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  code TEXT NOT NULL,
  country TEXT,
  redeemed_at TEXT NOT NULL DEFAULT (datetime('now'))
);
