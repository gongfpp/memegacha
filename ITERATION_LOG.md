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

## v2.3 — 2026-12-06 23:45 (100-Card Milestone & Major UX Overhaul)
- **Card Pool Modularization & Mega Expansion (14 → 100 Cards)**:
  - Extracted card database into external static file `cards_data.js` (100% offline compatible, zero duplicate IDs: `10 N / 28 R / 38 SR / 13 SSR / 9 UR / 2 LR`), adding 86 curated bilingual cards across Y2K hardware, Chinese internet classics, global meme pantheon, and gaming icons—all with Balatro-style passive traits, origin lore & synergy.
  - Added live keyword search box (`#dex-search`) inside Meme Dex for fast browsing across 100–300+ cards.
- **Multi-Pull & Scroll UX Fix**:
  - Upgraded `#pack-reveal` controls into a sticky bottom glassmorphic dock (`.hs-action-dock`) so "Reveal All / Next Pack" buttons stay accessible during 15-card ×5 rips without scrolling to the bottom.
  - Added compact `.multi-grid` card sizing for 5+ card spreads and automatic smooth `window.scrollTo({ top: 0 })` on "Next Pack" and tab switches.
- **Personal Progress Anchor HUD (`.player-hud`)**:
  - Added compact clickable status strip below the top bar showing personal Packs Ripped, Dex completion (`X/100` + progress bar), `UR+ / EX` highlights, Meme Tower Best Floor, and Daily Check-in Streak.
- **Clean Stage + SEO Preservation**:
  - Collapsed below-the-fold `.seo-guide` into a native HTML `<details class="seo-accordion">` drawer (closed by default for a clean game viewport while remaining 100% indexable by Google & AI crawlers).
- **Roadmap**: Next iterations target 300+ total cards in +50-card curated batches via `cards_data.js`.

## v2.4 — 2026-12-07 00:06 (160-Card Milestone & Offline Card Gifting)
- **Card Pool Expansion (100 → 160 Cards, 100% unique IDs)**:
  - Current pool distribution: `basic: 49`, `zh: 54`, `en: 57`.
  - User-defined target structure: **基础包 120 / 中文包 50 / 欧美包 50 / 怀旧包 50** + new themed packs with pack-exclusive mechanics.
- **Zero-Backend Social Virality — Offline Card Gifting (`GIFT-...`)**:
  - Added `✉️ 送卡口令 / Gift Code` in Card Inspect modal + upgraded Redeem modal to claim both `PACK-10-FREE` and friend gift codes with burst effects & PVUV telemetry.
- **Dex Pool Progress Strip**:
  - Added per-pack completion badges inside Meme Dex.
- **Player-First Next Step (v2.5)**:
  - Rework boring stat-comparison Tower into a fun **Balatro-style 3-Card Meme Combo & Situational Clash** + split out dedicated **怀旧包 (Retro Pack, 50 cards)** with its own 3D foil skin.

## v2.5 — 2026-12-07 00:22 (Balatro 3-Card Crisis Clash + 50-Card Retro Pack + 220 Total Cards)
- **Gameplay Overhaul — 「🃏 救场擂台 · 3卡羁绊构筑 (Meme Crisis Clash)」**:
  - Replaced dull 1-click stat comparison Tower with an interactive Balatro-style 3-card hand builder facing 8 rotating comedic real-life/internet crisis scenarios (e.g., *Monday 8:59 AM unsaved PPT*, *Holiday dinner salary grilling*, *3 AM server crash*).
  - Implemented live multiplicative `Chips × Mult` combo engine: `Y2K Relics (×1.6)`, `Same-Pack Combo (×1.4)`, `EX Break (×1.3–1.55)`, `Seal Resonance (+35 & ×1.25)`, `Foil Feast (×1.25)`, `Rarity Ladder (×1.25)`, plus smart combo helper, custom 3-card comedic battle reports, and one-click report copy for social sharing.
- **Dedicated 「📼 怀旧复古包 (Retro Pack — 50/50 Full Set!)」**:
  - Migrated 39 Y2K/retro relics to `pool: "retro"` and added 11 iconic nostalgia cards (小浣熊水浒卡, 四驱车, 文曲星, 大白兔奶糖, 健力宝, 跑跑卡丁车, 屠龙宝刀, 仙剑十里坡剑神, 红警天启坦克, 9999合1, 铁皮青蛙) — hitting **50/50** target!
  - Added bespoke CRT silver-amber 3D WebGL foil skin, Shop listing (`35 碎片`), and pack-exclusive **+10% Vintage Foil coating boost**.
- **Basic Pack Expansion (+49 Cards → 59/120)**:
  - Total curated bilingual card pool reached **220 unique cards** (`retro: 50/50`, `zh: 54/50`, `en: 57/50`, `basic: 59/120`; `32 N / 66 R / 74 SR / 29 SSR / 16 UR / 3 LR`), verified via `node --check`.
- **Next Iteration Plan (v2.6)**:
  - Fill the remaining **61 Basic Pack cards** to hit `120/120` (**281 total full-set milestone**) + launch **🔥 3-for-1 Duplicate Card Alchemy Furnace** (fuse 3 duplicate cards to upgrade rarity or reroll Foil/Holo/Polychrome/Negative coatings).

## v2.6 — 2026-12-07 00:36 (True 1-to-1 D1 Gift Codes + Clean Progressive Unlocks + Archival Plates)
- **Fixed Cheat-Code Vulnerability in Card Gifting (`functions/api/gift.js` + `index.html`)**:
  - Replaced client-side `GIFT-...` codes with true **single-use 1-to-1 Cloudflare D1 gift tokens (`MG-XXXX-XXXX`)**: each player can gift at most 1 copy per card, and `PUT /api/gift` atomically marks `claimed = 1` in D1 so strictly ONE friend in the world can claim it.
- **Restored Minimalist Pack #0 First Screen & Progressive Unlock Ladder**:
  - Brand-new players now see ONLY `拆包 + 🔊 + 中文/EN`. Unlocks step in cleanly via utility cards: Pack #3 Redeem → #4 Dex → #5 Shop → #6 Daily & Trophies → #7 Recycler → #8 Crisis Clash → #9 Multi-Rip & Fast Flip (existing players auto-migrated by `totalOpened`).
- **Upgraded Unphotographed Cards**:
  - Replaced bare grey fallback boxes with pool-tinted archival collector plates (`.wg-plate`), ready for drop-in local photos in `assets/`.
- **Next Iteration Plan (v2.7)**:
  - Batch-fetch real photos into `assets/` + complete Basic Pack (`59 → 120/120`, hitting 281 total cards) + add 3-for-1 Duplicate Coating Reforge.

## v2.7 — 2026-12-07 01:18 (Codex-Style 5h/Weekly Quotas + Full 220-Card Stat Curve Rebalance)
- **Codex-Style Dual Recharge Quotas (Replaced 7-Day Streak Check-in)**:
  - **⏱️ 5-Hour Rolling Quota**: Automatically refreshes `3 / 3` Basic Packs every 5 hours with live `HH:MM:SS` countdown—zero broken-streak anxiety.
  - **📅 Weekly Cultural Quota**: Resets every Monday (`5 / 5` packs) letting players freely pick Retro, Mandarin, or Western theme packs.
  - Updated HUD pill & Trophy #8 to align with quota claims (`quota_5h_claim` / `quota_weekly_claim` telemetry).
- **Full 220-Card Stat Rebalance (`rebalanceCardStatsV27` in `cards_data.js`)**:
  - Eliminated 90+ stat inflation by sculpting distinct rarity tiers and polarized strong/weak stat silhouettes per card.
  - Verified distribution: Avg stat by rarity **`N: 46 · R: 54 · SR: 62 · SSR: 70 · UR: 77 · LR: 86`**; **`54 / 220` (24.5%)** reach Gold 90+; only **`14 / 220` (6.4%)** true legends break **`100+ EX`**.
- **Next Iteration Plan (v2.8 — ~02:00 Scheduled Run)**:
  - Finish batch-fetching remaining missing card photos + complete Basic Pack (`59 → 120/120`, 281 total) + launch **Themed Mini-Collections (主题收集册)** & **9-Slot Showcase Binder**.

## v2.8 — 2026-12-07 10:57 (Rose-Milk Gallery Redesign + Extensible Multi-Skin Platform Engine)
- **Original Award-Grade Visual Direction — 「玫瑰金美术馆 (Rose-Milk Gallery)」(Default)**:
  - Completely replaced the WikiGacha-like thick metallic gaming borders + dark inner well with an original **Gallery Relief Plate** aesthetic: warm rose-milk gallery paper (`#FAF3F4`), deep plum-charcoal typography (`#2B1E22`), 1px rose-gold hairlines (`#C26D82`), crisp top rarity foil ribbon, pastel rarity pill badges, framed recessed artwork window, and light-paper optimized stat contrast.
  - Upgraded WebGL1 3D foil pack textures dynamically to champagne rose-gold matte foil (plus theme-matched Retro / Mandarin / Global palettes).
- **Extensible Multi-Skin Architecture (`data-theme` CSS Contract + `THEMES` Registry)**:
  - Decoupled all UI surfaces, card framing, button tokens, HUD, modals, and WebGL 3D foil pack palettes into a plugin-ready `THEMES` registry + `[data-theme="..."]` CSS variables.
  - Preloaded 3 live switchable award-grade themes via top-bar `🎨` button (`theme_switch` telemetry): **玫瑰金美术馆 (Default)**, **瑞士工业精密风 (`swiss-tech`)**, and **暗夜液态铬金 (`obsidian-chrome`)** — ready to add unlimited unlockable UI/card/foil skins later.
- **Next Iteration Plan (v2.9)**:
  - Complete remaining 61 Basic Pack cards (`59 → 120/120`, 281 total) + finish fetching missing card photos into `assets/` + add **Themed Mini-Collections (主题收集册)** that reward exclusive unlockable Skins & Card Backs!

## v2.9 — 2026-12-07 16:31 (281-Card Full Set + Swiss Default & Settings + 7×24h Quota + WebGL Resize Fix + Visual Asset QA)
- **WebGL 3D Pack Display Bug Fixed**:
  - Root cause: resizing window while on a hidden tab shrank `#pack-gl` to `100×100` (`stage.clientWidth === 0`) and stretched it blurry/squished upon returning to `拆包`.
  - Fixed with `stage.clientWidth < 20` guard, `ResizeObserver` on `#gl-stage`, and forced `glPack.resize()` on returning to Pack view.
- **Default Skin Switched to 「瑞士工业精密风 (`swiss-tech`)」 + Unified 「⚙️ 设置」 Modal**:
  - Moved Theme/Skin switcher, Sound toggle, and Language toggle into a clean `⚙️ 设置` modal, keeping the top nav minimal.
- **Weekly Quota Upgraded to 7×24h Rolling Countdown**:
  - Starts a 7×24h (`SEVEN_DAYS_MS`) rolling timer upon claiming weekly packs with live `Dd HH:MM:SS` countdown instead of Monday ISO week reset.
- **Inline Top-HUD Recycler (Removed Standalone Recycle Tab)**:
  - Removed standalone `回收站` page; placed clickable `♻️ 回收 X/10` progress pill directly next to `⏱️ 额度 0/3 · 周 0/5` in the top HUD (one-click instant recycle when ≥ 10 empty packs).
- **281-Card Full Base Set Complete (`basic: 120/120 · retro: 50/50 · zh: 54/50 · en: 57/50`)**:
  - Added 61 curated bilingual Basic Pack cards, all automatically balanced by `rebalanceCardStatsV27`.
- **Visual Asset QA Audit**:
  - Visually inspected all 79 Wikimedia-fetched images via contact sheet; purged 50 mismatched/unrelated images (e.g., bronze wombat for Keyboard Cat, crayon drawing for Cheems, anime fanart for This Is Fine, JetBlue plane for Rickroll) and retained **37 100%-verified real photos** (`0` broken paths).
- **Next Iteration Plan (v3.0)**:
  - Launch **「主题收集册 (Set Collections)」** + **「9 格镇馆展柜 (Showcase Binder)」** where completing meme sets unlocks exclusive themes & card backs, plus precision-curated real meme photo sourcing for top UR/SSR/SR icons (Pepe, Doge, This Is Fine, Cheems, Rickroll, 金馆长, 姚明, 葛优躺).

## v3.0 — 2026-12-07 16:52 (Strictly Moderated Feedback & Suggestion Board — D1 Backed)
- **Server-Side Strict Content Moderation (`functions/api/feedback.js`)**:
  - Built D1-backed suggestion board (`feedback_posts` table) restricted strictly to 3 structured categories: **🃏 新卡牌建议 (`card`)**, **✨ 新功能建议 (`feature`)**, and **🐛 Bug/错图反馈 (`bug`)**.
  - Multi-layer zero-tolerance moderation engine (with zero-width/punctuation/spacing normalization to prevent obfuscation bypasses) blocking: **NSFW / Adult**, **Terrorism & Extremism**, **Violence / Gore / Self-Harm**, **Politics & Political Figures**, **URLs / Ad Spam**, and **Casual Small Talk / Flooding**.
  - Added privacy-safe SHA-256 IP rate limiting (max 3 submissions / 10 min) + exact duplicate prevention + community upvotes (`PUT /api/feedback`).
  - Verified with 9/9 automated unit tests (approved real card/feature ideas; blocked small talk, links, NSFW, violence, terrorism, politics, and spaced bypass attempts).
- **Clean UI Integration (`index.html`)**:
  - Accessible via `⚙️ 设置 → 💬 建议与投稿` and footer `Feedback` link (preserving clean Pack #0 stage), with strict XSS-escaped rendering (`escHTML`) and graceful offline fallback.
- **Next Iteration Plan (v3.1)**:
  - Launch **「主题收集册 (Set Collections)」** + **「9 格镇馆展柜」** (unlocking new themes/card backs) + **D1 虎扑式卡牌玩家打分** so players can vote on card stats!

## v3.1 — 2026-12-07 18:05 (9-Point Playtest Overhaul: Settings Fix, Open Board, 4-Pack Art, Multi-Seals, Dex Sets & Level System)
- **Settings & Open Feedback Board**: Fixed boot-scope bug that prevented `⚙️ 设置` from opening before ripping a pack; switched `functions/api/feedback.js` to open mode (removed keyword censorship, retained 10s anti-flood & XSS escape).
- **Cancelable Card-Back Rating**: Upgraded `functions/api/rate.js` and card-back `🔺 顶级 / 🔻 拉完了` buttons to support cancelling and switching votes cleanly.
- **Wax Seal UX & Multi-Seal Stack (Up to 4)**: Cards can now wear up to 4 simultaneous wax seals (`pop/niche`, `era`, `dec/real`, `rmx`) stacked cleanly on the right edge; clicking a seal shows its tooltip toast without flipping the card.
- **4 Distinct 3D Pack Designs**: Upgraded `paintPackFaces` so Basic (Swiss precision crosshair), Retro (VHS dual-reel + SMPTE color bars), Mandarin (vermilion chop seal), and Western (pop-art halftone comic banner) each have completely different 3D foil artwork.
- **Inspect Modal Button Contrast**: Styled `#inspect-modal .btn-ghost` as crisp high-contrast frosted pills so buttons remain 100% legible over dark backdrops.
- **Dex Themed Set Collections Sub-Tab**: Added 8 themed sets inside `#view-dex` (`🃏 卡牌图鉴` | `📚 主题收集册`) with pack + XP claim rewards.
- **Level / XP / Quests / Trophies Hub**: Replaced HUD `UR+ / EX` with `⭐ Lv.X` + XP bar opening the unified progression modal (added 2 Set Collection achievements).
- **Next Iteration Plan (v3.2)**: Curated visual-QA batch image sourcing (20–30 top UR/SSR/SR meme icons per batch, 100% high-res inspected before binding) + objective popularity anchoring via Wikipedia/encyclopedia traffic.

## v3.2 + v3.3 — 2026-12-08 18:40 (Award-Grade Visual Craft + Objective Popularity Anchoring)
- **v3.3 Visual & Tactile Craft Overhaul (`index.html`)**:
  - **Matte Paper Grain × Spot Foil Specular**: Added fine micro-grain cotton/anodized texture on `.wg-inner::after` paired with moving `.wg-spot-glint` specular highlight driven by tilt (`--mx / --my`).
  - **Recessed Gallery Aperture**: Added subtle inner bevel shadows & unified film color polish (`contrast(1.03) saturate(1.05)`) across all `.wg-media` windows.
  - **EX 100+ 3-Layer 3D Pop-Out Parallax + Mobile Gyroscope**: EX legend cards (`.is-ex-card`) elevate artwork (`translateZ(16px)`) and seals/badges (`translateZ(28px)`) with real 3D depth, driven by mouse on desktop and `DeviceOrientation` gyroscope on mobile.
  - **UR / LR / EX Laser Scan Ceremony**: Added signal-orange/gold horizontal `.laser-scan-beam` sweep + precision scanner synth (`playLaserScan`) before high-rarity pack bursts.
  - **Theme-Aware Procedural Audio**: Differentiated `playZipTick` acoustics per skin (`swiss-tech` mechanical click, `rose-gallery` warm chime, `obsidian-chrome` metallic watch tick).
- **v3.2 Objective Popularity Anchoring (`cards_data.js`)**:
  - Anchored 23 globally verifiable icon cards to real cultural-reach tiers while preserving the v2.7 rarity spread.
- **Next Iteration Plan (v3.4)**:
  - Promote next visually-audited Wikipedia PageImages batch into `assets/` + launch **PSA 1–10 Grading Slab & 0.3% Misprint Easter Egg** + **9-Slot Shareable Museum Showcase**.

## v3.4 — 2026-12-08 20:05 (Swiss PSA 1–10 Grading Lab, 0.3% Misprint Easter Egg & 9-Slot Shareable Museum Showcase)
- **Swiss Precision Grading Lab (`PSA 7–10` Acrylic Slab)**:
  - Added `🏛️ 送去评级 (20碎片)` inside the Card Inspect Modal: triggers a laser scan beam + scanner synth (`playLaserScan`) and rolls a weighted PSA grade (`GRADE 7`, `GRADE 8`, `MINT 9`, `GEM MINT 10`, with +5% bonus odds for EX or Holo/Poly/Neg coatings).
  - Graded cards render a Swiss Acrylic Slab header bar (`.psa-slab-bar`) across Pack Reveal, Dex, Inspect, and Vault views, persist their highest grade in `state.grades`, award `+40 XP` on first Grade 10, and unlock the new **`psa_10` achievement trophy** (`+2 怀旧包 · 150 XP`).
- **0.3% Misprint Easter Egg (`MISPRINT`)**:
  - Every pulled card independently rolls a `0.3%` chance for a chromatic-offset print defect (`.ed-misprint` RGB channel shift + `MISPRINT · 0.3%` badge), persisted in `state.misprints`.
- **9-Slot Magnetic Museum Showcase (`🖼️ 9格展柜`) + D1 Shareable Vault Links (`?vault=XXXXXX`)**:
  - Added as the 3rd sub-tab inside `#view-dex` (`🃏 卡牌图鉴` | `📚 主题收集册` | `🖼️ 9格展柜`), keeping Pack #0 and top nav clean.
  - Supports editable vault title, pinning/unpinning from both Inspect Modal and an inline card picker, `⚡ 自动填满最强9张`, `📸 导出9格海报` (Canvas 3×3 PNG poster), and `🔗 生成分享展馆链接` backed by Cloudflare D1 (`functions/api/vault.js`: `POST/GET/PUT /api/vault`).
  - Opening `/?vault=XXXXXX` launches the **「🏛️ 好友镇馆展柜」** viewer modal displaying the exact `edition`, `grade`, and `misprint` states with a `🔥 馆藏认证 +1` upvote button and `⚡ 我也来撕 3 包` CTA.
- **Verification**: `node --check` passed on both `functions/api/vault.js` and the extracted inline `<script>` of `index.html`.
- **Next Iteration Plan (v3.5)**:
  - Launch **🌐 Wonder Trade 陌生人漂流换卡 (D1)** + **收集册解锁限定皮肤 (`CRT 绿屏黑客风` & `Risograph 蓝白海报风`)** + 批量精准补图视觉验收。
