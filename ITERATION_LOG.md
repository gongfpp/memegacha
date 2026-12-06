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
