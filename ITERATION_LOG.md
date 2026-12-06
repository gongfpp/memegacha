# MEMEGACHA Iteration Log

## v2.0 — 2026-12-06
- **Card Inspect & Lore Overhaul**: Added interactive 3D card-back flip in Inspect modal with unique archive serials (`ARCHIVE · NO. XXXXXX`), Balatro-style passive traits, origin lore, synergy/counter notes, and rarity/seal/coating appraisal.
- **Share Poster Export**: Added one-click Canvas PNG collector poster generator in card inspection.
- **Retention Loop (Offline-Compatible)**:
  - Daily Check-in Gifts (`Daily Gifts`) with streak rewards (Day 3 & Day 7 bonus packs).
  - 8 Achievement Trophies (`Trophies`) with claimable pack/shard rewards.
  - Dex upgrades: `All / Favorites / N / R / SR / SSR / UR / LR` filters, star favorites, and sort by default / total score / era.
  - Fast-reveal (`Skip Flip`) toggle for multi-pack ripping.
- **Bilingual Below-the-Fold Guide**: Wired `.seo-guide` to `state.lang` so Chinese users see 100% Chinese while static HTML retains English SEO by default.
- **Repository & Automation**: Initialized Git repository (`main` branch) and configured hourly self-iteration schedule.

## v2.1 — 2026-12-06 23:07 (Hourly Iteration #1)
- **Bug Fixes**:
  - Fixed D1 & PVUV `pack_open_complete` race condition (moved from flaky 480ms `setTimeout` directly into `finishTear` completion callback).
  - Fixed `dailyStreak` consecutive-day calculation using `getYesterdayStr()` so skipped days properly reset streak to 1.
- **Retention & Gameplay**:
  - Added **10-Pack SSR+ Pity System** (`pityCount` + visible `SSR+ 保底 X/10` stage badge that highlights in gold at 8+/10 and guarantees an SSR/UR/LR on pack #10).
- **3D Visual Craft**:
  - Enhanced native WebGL1 foil shader (`PACK_FS`) with subtle view-dependent iridescent metallic micro-sheen.
- **Funnel Analytics Coverage (PVUV.ai)**:
  - Added 6 missing funnel events: `redeem_code_success`, `shop_buy_pack`, `recycle_packs`, `view_switch`, `flip_all`, `lang_toggle`.
- **Competitor Gap Note**: Compared against `100bcards.com` & `WikiGacha` — next highest-ROI gaps are expanding the card pool beyond 10 cards (currently 2 cards lack real photos) and adding a lightweight offline Meme Tower / Battle sink for pulled stats.

## v2.2 — 2026-12-06 23:33 (Iteration #2)
- **Endgame Gameplay Loop — Meme Tower (纯单机模因爬塔)**:
  - Added infinite offline PvE climbing mode (`⚔️ 爬塔 / ⚔️ Tower`) where pulled cards battle rotating internet Bosses across all 4 cultural dimensions + Boss floors every 5 levels.
  - Combat power directly integrates every core system: standout dimension stat, **EX Break (+25)**, **3D Wax Seal (+18)**, and **Physical Coating Multipliers** (`Foil ×1.08`, `Holo ×1.15`, `Polychrome ×1.25`, `Negative ×1.35`).
  - Rewards +25 Shards per floor, +1 Basic Pack every 3 floors, and +1 Cultural Pack every 5 floors, with `tower_battle` PVUV telemetry.
- **Card Pool Expansion (10 → 14 Cards)**:
  - Added 4 iconic bilingual cards with full Balatro-style passive traits, origin lore & synergy: `Windows XP 蓝天草原` (SR, 102 EX Realism), `经典蓝屏死机 BSOD` (R, 1995 Veteran), `练习时长两年半` (SSR, 115 EX Remix), and `神烦狗 Doge 原版` (UR, dual EX 106 Pop / 103 Remix).
- **CI/CD Dual-Environment Auto-Deploy**:
  - Added `.github/workflows/deploy.yml`: pushes to `main` auto-deploy to Cloudflare Pages `staging` (`.icu`), while `v*` release tags or manual workflow dispatch deploy to `production` (`.com`).
