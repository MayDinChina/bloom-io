# bloom.io

A 2D top-down MMO flower arena built with HTML5 Canvas (64x64 pixel-art sprites), vanilla JavaScript, Express and Socket.io.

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
- Accounts save to `data/accounts.json` (or `BLOOM_DATA_FILE`) during signup/login, every 15 seconds, and on disconnect. Render's free service uses an ephemeral filesystem, so saves may be lost when that service restarts or redeploys; durable online saves need persistent storage.

## Controls

- **WASD / Arrow Keys** or **Mouse Follow** - move
- **Left Click / Space** - attack ring
- **Right Click / Shift** - defense ring
- **1-0** - swap an active ring slot with the reserve bag
- **R** - quick-swap the hovered or selected slot
- **I** - inventory: click a backpack petal, then a ring slot to equip it (double-click to quick-equip)
- **C** - crafting
- **X** - squad (join nearby squads or invite nearby flower bots)
- **Enter** - chat

## World

- **64,000 x 64,000** giant world with **10 portal-connected biomes**: Garden, Meadow, Desert, Jungle, Tundra, Ocean, Volcano, Sewers, Void and Crystal.
- Zone difficulty rules the loot: Garden spawns Commons, Crystal spawns Mythic, Ultra and Super creatures. Portals around the Garden hub (plus ring portals between biomes) connect everything.
- **250 petals** (50 originals + 200 elemental variants) and **150 mobs** (50 originals + 100 new biome creatures). Every kill drops walk-over petal loot into your unlimited backpack.
- **40 AI flower bots** live in every biome: three form a ready squad and a fourth loner can be invited, so you can always find a squadmate — even in the Void.
- **Super boss events** fire regularly: strong bots race through portals to the spawn. Anyone who deals **10% or more of a boss's health** gets guaranteed boss-rarity loot.
- Art is pre-rendered into chunky **64x64 pixel sprites** and blitted big with nearest-neighbour scaling.

## Architecture

- `shared/constants.js` - shared rarities, 10 biomes with difficulty/rarity ranges, portal network, all 250 petals, all 150 mobs, stat scaling and deterministic world generation.
- `server.js` - authoritative 30 Hz simulation, spatial-grid viewport snapshots, collisions, mob AI, bot AI, loot/contribution tracking, squads, chat, crafting and equip validation.
- `public/index.html` / `public/style.css` - title/login, HUD, inventory/crafting/squad panels.
- `public/game.js` - interpolation, cached ground-tile and pixel-sprite rendering, particles, damage numbers, synthesized audio and controls.
