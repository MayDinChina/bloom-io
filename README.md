# bloom.io

A 2D top-down MMO flower arena built with smooth vector-style HTML5 Canvas art, vanilla JavaScript, Express and Socket.io.

## Run

```bash
npm install
npm start
```

Open `http://localhost:3000`.

## Launch from GitHub Pages

- GitHub Pages launcher: <https://maydinchina.github.io/bloom-io/>
- The launcher opens the live game server at <https://bloom-io.onrender.com/>.
- The free Render service may take a little time to wake after being idle.
- `.github/workflows/pages.yml` publishes the launcher to GitHub Pages when changes are pushed to `main`.
- Accounts (usernames, salted password hashes, saved progress) are stored in **Postgres** when the `DATABASE_URL` environment variable is set, so logins and progress persist across Render restarts/redeploys and work from any device. Without `DATABASE_URL` they fall back to `data/accounts.json` (or `BLOOM_DATA_FILE`), which is fine locally but Render's free ephemeral filesystem wipes it whenever the service restarts.

### Setting up persistent accounts on Render (one time, ~2 minutes)

1. Create a Postgres database, e.g. at [Neon](https://neon.tech), [Supabase](https://supabase.com), or Render. Render's free Postgres expires after 30 days and is deleted unless upgraded to a paid plan.
2. In the Render dashboard: open the `bloom-io` web service → **Environment** → add `DATABASE_URL` with the database connection string. For a Render database in the same region, use its internal database URL. Keep this value secret; don't commit it.
3. Save the environment variable to redeploy. The server creates the `bloom_accounts` table on boot and writes account changes to Postgres. Confirm `/health` reports `"accountStorage":"postgres"` and check the service logs for `Loaded N accounts from database.`.

Local development needs no database: just run `npm start` and accounts go to `data/accounts.json`. To test the database path locally, set `DATABASE_URL` to any local Postgres (e.g. `postgres://postgres@localhost:5432/bloom`) and run the server.

## Controls

- **WASD / Arrow Keys** or **Mouse Follow** - move
- **Left Click / Space** - attack ring
- **Right Click / Shift** - defense ring
- **Mobile:** left stick to move, right stick to aim and attack, hold **Shield** to defend
- **1-0** - swap an active ring slot with the reserve bag
- **R** - quick-swap the hovered or selected slot
- **I** - inventory: click a backpack petal, then a ring slot to equip it (double-click to quick-equip)
- **C** - crafting
- **X** - squad (join nearby squads or invite nearby flower bots)
- **Enter** - chat

## World

- **64,000 x 64,000** giant world with **12 portal-connected biomes**: Garden, Meadow, Desert, Jungle, Tundra, Ocean, Volcano, Sewers, Void, Crystal, Sky Isles and Nether.
- Zone difficulty rules the loot: Garden spawns Commons, Crystal spawns Mythic, Ultra and Super creatures. Portals around the Garden hub (plus ring portals between biomes) connect everything.
- **351 active petals** (51 core designs + 300 mechanic imprints) and **383 mobs** across 12 biome rosters, including 200 new tactical frontier creatures. Retired palette-only petals remain resolvable in existing saves but are no longer in new loot pools.
- **120 AI flower bots** live across the 12 biomes: ten in every biome, distributed among their progression zones.
- **Super boss events** fire regularly: strong bots race through portals to the spawn. Anyone who deals **10% or more of a boss's health** gets guaranteed boss-rarity loot.
- Creatures, petals, plants, and terrain use smooth shaded vector-style canvas art with preserved movement and wing animations.

## Architecture

- `shared/constants.js` - shared rarities, 12 biomes with difficulty/rarity ranges, portal network, all 351 petals, all 182 mobs, stat scaling and deterministic world generation.
- `server.js` - authoritative 30 Hz simulation with staggered 10 Hz bot updates, spatial-grid viewport snapshots, collisions, mob AI, loot/contribution tracking, squads, chat, crafting and equip validation.
- `public/index.html` / `public/style.css` - title/login, HUD, inventory/crafting/squad panels.
- `public/game.js` - interpolation, cached ground-chunk and high-resolution vector-sprite rendering, particles, damage numbers, synthesized audio and controls.
