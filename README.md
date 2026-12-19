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
- Accounts save to `data/accounts.json` (or `BLOOM_DATA_FILE`) during signup/login, every 15 seconds, and on disconnect. Render's free service uses an ephemeral filesystem, so saves may be lost when that service restarts or redeploys; durable online saves need persistent storage.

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
- **351 petals** (51 core petals + 300 biome variants) and **182 mobs** (50 original, 120 biome creatures, and 12 new species). Every kill drops walk-over petal loot into your unlimited backpack.
- **72 AI flower bots** live across the 12 biomes: six in every biome, ready to form squads or invite.
- **Super boss events** fire regularly: strong bots race through portals to the spawn. Anyone who deals **10% or more of a boss's health** gets guaranteed boss-rarity loot.
- Creatures, petals, plants, and terrain use smooth shaded vector-style canvas art with preserved movement and wing animations.

## Architecture

- `shared/constants.js` - shared rarities, 12 biomes with difficulty/rarity ranges, portal network, all 351 petals, all 182 mobs, stat scaling and deterministic world generation.
- `server.js` - authoritative 30 Hz simulation with staggered 10 Hz bot updates, spatial-grid viewport snapshots, collisions, mob AI, loot/contribution tracking, squads, chat, crafting and equip validation.
- `public/index.html` / `public/style.css` - title/login, HUD, inventory/crafting/squad panels.
- `public/game.js` - interpolation, cached ground-chunk and high-resolution vector-sprite rendering, particles, damage numbers, synthesized audio and controls.
