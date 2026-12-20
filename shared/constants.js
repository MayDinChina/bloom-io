/*
 * bloom.io shared game data.
 * This file is loaded by Node on the server and by the browser client so that
 * every stat, rarity, biome and world-generation rule is identical on both sides.
 */
(function (root, factory) {
  const data = factory();
  if (typeof module === 'object' && module.exports) module.exports = data;
  if (root) root.BLOOM = data;
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  'use strict';

  const WORLD = Object.freeze({
    SIZE: 64000,
    CENTER: 32000,
    SPAWN_X: 32000,
    SPAWN_Y: 32000,
    SAFE_RADIUS: 920,
    TICK_RATE: 20,
    TILE: 64
  });

  const RARITIES = Object.freeze([
    { id: 'common', name: 'Common', color: '#7eef6d', multiplier: 1, craftChance: 0.64 },
    { id: 'unusual', name: 'Unusual', color: '#ffe65d', multiplier: 2.5, craftChance: 0.32 },
    { id: 'rare', name: 'Rare', color: '#4d52e3', multiplier: 6.25, craftChance: 0.16 },
    { id: 'epic', name: 'Epic', color: '#861fde', multiplier: 15.625, craftChance: 0.08 },
    { id: 'legendary', name: 'Legendary', color: '#de1f1f', multiplier: 39.0625, craftChance: 0.04 },
    { id: 'mythic', name: 'Mythic', color: '#1fdbde', multiplier: 97.65625, craftChance: 0.02 },
    { id: 'ultra', name: 'Ultra', color: '#ff2b75', multiplier: 244.140625, craftChance: 0.01 },
    { id: 'super', name: 'Super', color: '#2bffa3', multiplier: 610.3515625, craftChance: 0 }
  ]);

  const RARITY_INDEX = Object.freeze(RARITIES.reduce((out, rarity, index) => {
    out[rarity.id] = index;
    return out;
  }, {}));

  const BIOMES = Object.freeze({
    garden: {
      id: 'garden', name: 'Garden', color: '#5aa94b', dark: '#397336', light: '#8ed477',
      center: { x: 32000, y: 32000 }, speed: 1, pvp: false, difficulty: 0, minRarity: 0, maxRarity: 1,
      description: 'EASY ZONE: a lush, safe meadow of Common and Unusual creatures around the portal hub.'
    },
    meadow: {
      id: 'meadow', name: 'Meadow', color: '#8fbf5a', dark: '#4d7a35', light: '#c7e79a',
      center: { x: 12000, y: 12000 }, speed: 0.98, pvp: false, difficulty: 1, minRarity: 0, maxRarity: 2,
      description: 'EASY ZONE: breezy flower fields with gentle Rare creatures.'
    },
    desert: {
      id: 'desert', name: 'Desert', color: '#d8b663', dark: '#a9823f', light: '#f4de9c',
      center: { x: 8000, y: 32000 }, speed: 0.92, pvp: false, difficulty: 2, minRarity: 1, maxRarity: 3,
      description: 'MEDIUM ZONE: golden dunes, cactus groves and gusting winds under Epic skies.'
    },
    jungle: {
      id: 'jungle', name: 'Jungle', color: '#247a45', dark: '#124a2d', light: '#4cae64',
      center: { x: 12000, y: 52000 }, speed: 0.86, pvp: false, difficulty: 3, minRarity: 1, maxRarity: 4,
      description: 'MEDIUM ZONE: dense emerald foliage, sticky mud and Legendary predators.'
    },
    tundra: {
      id: 'tundra', name: 'Tundra', color: '#b8d4dd', dark: '#6e93a3', light: '#e8f6fa',
      center: { x: 32000, y: 8000 }, speed: 0.9, pvp: true, difficulty: 4, minRarity: 2, maxRarity: 4,
      description: 'HARD ZONE: slippery ice fields where Rare and Epic beasts freeze hunters in place.'
    },
    ocean: {
      id: 'ocean', name: 'Ocean', color: '#337ca8', dark: '#1e4e75', light: '#66b9d6',
      center: { x: 32000, y: 56000 }, speed: 0.8, pvp: true, difficulty: 5, minRarity: 2, maxRarity: 5,
      description: 'HARD ZONE: tidal currents and Mythic deep-water fauna.'
    },
    volcano: {
      id: 'volcano', name: 'Volcano', color: '#8a3b2e', dark: '#4a1e16', light: '#e07a4a',
      center: { x: 52000, y: 12000 }, speed: 0.88, pvp: true, difficulty: 6, minRarity: 3, maxRarity: 5,
      description: 'EXTREME ZONE: lava flows and Epic-to-Mythic ember beasts guard Ultra drops.'
    },
    sewers: {
      id: 'sewers', name: 'Sewers', color: '#4a5055', dark: '#292e33', light: '#727b82',
      center: { x: 56000, y: 32000 }, speed: 0.9, pvp: true, difficulty: 7, minRarity: 3, maxRarity: 6,
      description: 'EXTREME ZONE: dark brick tunnels and acid pools crawling with Ultra horrors.'
    },
    void: {
      id: 'void', name: 'Void', color: '#3b2a5e', dark: '#1d1433', light: '#8a6fd6',
      center: { x: 52000, y: 52000 }, speed: 0.84, pvp: true, difficulty: 8, minRarity: 4, maxRarity: 6,
      description: 'NIGHTMARE ZONE: gravity-warped darkness where Legendary and Ultra creatures drift.'
    },
    crystal: {
      id: 'crystal', name: 'Crystal', color: '#2b8a7a', dark: '#14524a', light: '#7ff2d8',
      center: { x: 60000, y: 60000 }, speed: 0.86, pvp: true, difficulty: 9, minRarity: 5, maxRarity: 7,
      description: 'SUPER ZONE: a glowing crystal cavern where Mythic, Ultra and Super creatures rule.'
    },
    sky: {
      id: 'sky', name: 'Sky Isles', color: '#8fcbe8', dark: '#4a86ad', light: '#e3f6ff',
      center: { x: 5000, y: 5000 }, speed: 0.96, pvp: true, difficulty: 7, minRarity: 4, maxRarity: 6,
      description: 'EXTREME ZONE: cloud islands in the sky with howling wind gusts and Ultra flyers.'
    },
    nether: {
      id: 'nether', name: 'Nether', color: '#5e1f1a', dark: '#2b0d0b', light: '#e07a4a',
      center: { x: 60000, y: 5000 }, speed: 0.9, pvp: true, difficulty: 8, minRarity: 4, maxRarity: 7,
      description: 'NIGHTMARE ZONE: a burning underworld of lava rivers where Super creatures bask.'
    }
  });

  const BIOME_LIST = Object.freeze(Object.values(BIOMES));

  const PLAYER = Object.freeze({
    BASE_HP: 100,
    HP_PER_LEVEL: 14,
    BASE_SPEED: 235,
    RADIUS: 20,
    ACCELERATION: 13,
    FRICTION: 9,
    ORBIT_RADIUS: 54,
    ATTACK_RADIUS: 108,
    DEFENSE_RADIUS: 27,
    ORBIT_SPEED: 2.15,
    INVENTORY_ACTIVE: 10,
    HOTBAR_RESERVE: 10,
    INVULN_TIME: 0.45,
    RESPAWN_TIME: 5,
    XP_SHARE_RANGE: 900,
    PETAL_ATTRACTION_RANGE: 175,
    PETAL_ATTRACTION_STRENGTH: 0.10,
    PETAL_ATTRACTION_MAX_PULL: 15,
    PETAL_COLLISION_RATE: 0.36,
    START_LEVEL: 1
  });

  const SLOT_UNLOCK_LEVELS = Object.freeze([1, 1, 1, 2, 4, 6, 8, 10, 12, 15]);

  const CRAFTING = Object.freeze({
    INPUT_COUNT: 5,
    FAILURE_MIN_DESTROYED: 1,
    FAILURE_MAX_DESTROYED: 4,
    LUCK_PER_FAILURE: 0.018,
    MAX_LUCK: 0.25
  });

  const CHAT = Object.freeze({
    LOCAL_RANGE: 1500,
    MAX_LENGTH: 160,
    RATE_MS: 650
  });

  const VIEW = Object.freeze({
    BUFFER: 280,
    MAX_HALF_WIDTH: 1500,
    MAX_HALF_HEIGHT: 1000,
    INTERPOLATION_DELAY: 90
  });

  const SPAWNING = Object.freeze({
    MAX_MOBS: 900,
    PER_BIOME_TARGET: 90,
    MIN_PLAYER_DISTANCE: 360,
    MAX_PLAYER_DISTANCE: 1500,
    DESPAWN_DISTANCE: 3600,
    BOSS_INTERVAL: 45000,
    SUPER_INTERVAL: 95000,
    MAX_BOSSES: 6,
    MAX_PROJECTILES: 900,
    MAX_EFFECTS: 800,
    MAX_PICKUPS: 8000,
    BOT_COUNT_PER_BIOME: 10,
    BOT_FAR_UPDATE_TICKS: 40,
    BOT_NEAR_UPDATE_TICKS: 4,
    MOB_BOT_ZONE_UPDATE_TICKS: 12,
    BOT_SPAWN_BATCH: 4,
    BOT_LOCAL_MOB_CAP: 4
  });

  const SUPER_LOOT = Object.freeze({
    CONTRIBUTION_SHARE: 0.10
  });

  function clamp(value, min, max) { return Math.max(min, Math.min(max, value)); }
  function lerp(a, b, t) { return a + (b - a) * t; }
  function distanceSq(ax, ay, bx, by) { const dx = ax - bx; const dy = ay - by; return dx * dx + dy * dy; }
  function distanceSqToSegment(px, py, ax, ay, bx, by) {
    const dx = bx - ax, dy = by - ay;
    const lengthSq = dx * dx + dy * dy;
    const t = lengthSq > 0 ? clamp(((px - ax) * dx + (py - ay) * dy) / lengthSq, 0, 1) : 0;
    return distanceSq(px, py, ax + dx * t, ay + dy * t);
  }
  function distance(ax, ay, bx, by) { return Math.sqrt(distanceSq(ax, ay, bx, by)); }
  function normalize(x, y) {
    const length = Math.hypot(x, y);
    return length > 0.00001 ? { x: x / length, y: y / length, length } : { x: 0, y: 0, length: 0 };
  }

  function getBiomeAt(x, y) {
    let best = BIOME_LIST[0];
    let bestDistance = Infinity;
    for (const biome of BIOME_LIST) {
      const d = distanceSq(x, y, biome.center.x, biome.center.y);
      if (d < bestDistance) { bestDistance = d; best = biome; }
    }
    return best.id;
  }

  function getBiomeInfo(x, y) { return BIOMES[getBiomeAt(x, y)]; }

  function getBiomeRarityRange(biomeId) {
    const biome = BIOMES[biomeId] || BIOME_LIST[0];
    return [biome.minRarity || 0, biome.maxRarity === undefined ? 7 : biome.maxRarity];
  }

  function rollBiomeRarity(biomeId, random) {
    const range = getBiomeRarityRange(biomeId);
    const min = range[0];
    const max = range[1];
    if (max <= min) return min;
    // Biased strongly toward the low end of the zone, with a long tail to the cap.
    const t = Math.pow(random(), 1.7);
    return clamp(min + Math.floor(t * (max - min + 1)), min, max);
  }

  // ---------------------------------------------------------------------------
  // Rarity zones are a deterministic cartographic field around each biome's
  // portal: warped boundaries form irregular ridges and coves, plus a curved
  // route into one unique special enclave. Portal arrivals stay in starter.
  // ---------------------------------------------------------------------------

  // Farthest distance from the biome center that is still inside the biome's
  // Voronoi cell (sampled over 72 directions against neighbor boundaries
  // and the world edge).
  const BIOME_TERRITORY_RADIUS = Object.freeze((() => {
    const radii = {};
    for (const biome of BIOME_LIST) {
      let best = 0;
      for (let i = 0; i < 72; i++) {
        const angle = (i / 72) * Math.PI * 2;
        const ux = Math.cos(angle), uy = Math.sin(angle);
        let tMax = Infinity;
        for (const other of BIOME_LIST) {
          if (other === biome) continue;
          const vx = other.center.x - biome.center.x;
          const vy = other.center.y - biome.center.y;
          const denom = 2 * (ux * vx + uy * vy);
          if (denom <= 0) continue;
          const t = (vx * vx + vy * vy) / denom;
          if (t < tMax) tMax = t;
        }
        if (ux > 0.001) tMax = Math.min(tMax, (WORLD.SIZE - 400 - biome.center.x) / ux);
        if (ux < -0.001) tMax = Math.min(tMax, (400 - biome.center.x) / ux);
        if (uy > 0.001) tMax = Math.min(tMax, (WORLD.SIZE - 400 - biome.center.y) / uy);
        if (uy < -0.001) tMax = Math.min(tMax, (400 - biome.center.y) / uy);
        if (tMax > best) best = tMax;
      }
      radii[biome.id] = Math.max(6000, Math.floor(best));
    }
    return radii;
  })());

  const ZONE_BAND_FRACTIONS = Object.freeze({
    starter: [0, 0.30],
    medium: [0.30, 0.55],
    mythic: [0.55, 0.80],
    ultra: [0.80, 0.99]
  });

  // Consistent progression colors used by the map renderer in every biome.
  const ZONE_BORDER_COLORS = Object.freeze({
    starter: '#7eef6d', medium: '#ffe65d', mythic: '#42d9e8', ultra: '#ff4f91', special: '#c98cff'
  });

  // Every biome has a distinct cartographic silhouette. These parameters warp
  // the radial progression field into ridges, coves and winding boundaries;
  // the same field drives both spawning and ground-map outlines.
  const BIOME_MAP_PROFILES = Object.freeze({
    // [bearing, radius fraction, push, bearing width, radial width] sculpts
    // hand-authored peninsulas, coves and branch points into the zone fronts.
    garden:  { phase: 0.30, stretchX: 1.06, stretchY: 0.95, warp: 0.050, features: [[-1.85, 0.30, -0.12, 0.34, 0.12], [-0.75, 0.31, -0.08, 0.22, 0.11], [0.65, 0.55, 0.12, 0.33, 0.13], [2.2, 0.80, -0.12, 0.30, 0.16]] },
    meadow:  { phase: 1.50, stretchX: 0.92, stretchY: 1.08, warp: 0.060, features: [[0.10, 0.30, 0.12, 0.35, 0.12], [1.0, 0.55, -0.12, 0.34, 0.14], [2.9, 0.55, 0.08, 0.28, 0.12], [-2.0, 0.80, -0.10, 0.31, 0.14]] },
    desert:  { phase: 2.70, stretchX: 1.14, stretchY: 0.88, warp: 0.075, features: [[-2.5, 0.30, -0.10, 0.30, 0.11], [-0.25, 0.55, 0.13, 0.31, 0.13], [0.55, 0.56, 0.08, 0.23, 0.10], [2.4, 0.80, -0.13, 0.32, 0.15]] },
    jungle:  { phase: 4.10, stretchX: 0.86, stretchY: 1.12, warp: 0.085, features: [[-1.4, 0.30, 0.12, 0.30, 0.12], [0.15, 0.55, -0.13, 0.36, 0.15], [1.05, 0.56, -0.08, 0.24, 0.10], [2.8, 0.80, 0.12, 0.29, 0.14]] },
    tundra:  { phase: 5.20, stretchX: 1.08, stretchY: 0.92, warp: 0.070, features: [[-2.9, 0.30, -0.12, 0.34, 0.13], [-0.8, 0.55, 0.11, 0.30, 0.12], [0.6, 0.56, -0.09, 0.24, 0.11], [2.0, 0.80, 0.13, 0.32, 0.15]] },
    ocean:   { phase: 0.90, stretchX: 0.90, stretchY: 1.10, warp: 0.090, features: [[-1.7, 0.30, 0.12, 0.38, 0.13], [-0.2, 0.55, -0.12, 0.32, 0.14], [0.8, 0.56, -0.08, 0.24, 0.10], [2.6, 0.80, 0.13, 0.35, 0.15]] },
    volcano: { phase: 2.10, stretchX: 1.12, stretchY: 0.90, warp: 0.080, features: [[-2.2, 0.30, -0.12, 0.32, 0.12], [-0.4, 0.55, 0.13, 0.34, 0.13], [1.0, 0.56, -0.08, 0.23, 0.11], [2.5, 0.80, -0.12, 0.31, 0.15]] },
    sewers:  { phase: 3.40, stretchX: 0.94, stretchY: 1.06, warp: 0.095, features: [[-2.8, 0.30, 0.12, 0.31, 0.12], [-1.4, 0.31, -0.08, 0.22, 0.10], [0.4, 0.55, -0.13, 0.35, 0.14], [2.1, 0.80, 0.12, 0.30, 0.14]] },
    void:    { phase: 4.80, stretchX: 1.10, stretchY: 0.90, warp: 0.085, features: [[-2.0, 0.30, -0.10, 0.31, 0.12], [-0.6, 0.55, 0.13, 0.34, 0.13], [0.8, 0.56, 0.08, 0.23, 0.10], [2.7, 0.80, -0.13, 0.33, 0.15]] },
    crystal: { phase: 5.70, stretchX: 0.90, stretchY: 1.10, warp: 0.070, features: [[-2.7, 0.30, 0.12, 0.32, 0.12], [-0.9, 0.55, -0.12, 0.33, 0.13], [0.55, 0.56, 0.09, 0.24, 0.10], [2.3, 0.80, 0.13, 0.31, 0.15]] },
    sky:     { phase: 1.90, stretchX: 1.12, stretchY: 0.88, warp: 0.090, features: [[-1.9, 0.30, -0.12, 0.31, 0.12], [-0.25, 0.55, 0.12, 0.33, 0.13], [1.0, 0.56, -0.09, 0.24, 0.11], [2.8, 0.80, 0.12, 0.31, 0.15]] },
    nether:  { phase: 3.00, stretchX: 0.88, stretchY: 1.12, warp: 0.080, features: [[-2.4, 0.30, 0.11, 0.33, 0.12], [-0.8, 0.55, -0.13, 0.34, 0.14], [0.4, 0.56, -0.08, 0.23, 0.10], [2.0, 0.80, 0.12, 0.30, 0.15]] }
  });

  const ZONE_RARITY_WEIGHTS = Object.freeze({
    starter: Object.freeze([[0, 62], [1, 30], [2, 8]]),
    medium: Object.freeze([[3, 58], [4, 42]]),
    mythic: Object.freeze([[5, 86], [6, 14]]),
    ultra: Object.freeze([[5, 8], [6, 92]])
  });

  // How many non-boss mobs may surround a player before the spawner pauses,
  // per zone. Ultra/special areas are packed; starter areas stay sparse.
  const ZONE_DENSITY_CAP = Object.freeze({
    starter: 38,
    medium: 72,
    mythic: 112,
    ultra: 150,
    special: 128
  });

  const SPECIAL_ZONE_DEFS = [
    { id: 'garden-thornwood', biome: 'garden', name: 'Thornwood', theme: 'thorn', color: '#3d6b34', light: '#b5e58e', dark: '#22401f', mobIds: ['queenAnt', 'gardenCentipede', 'soldierAnt', 'hornet', 'bumblebee', 'workerAnt'] },
    { id: 'meadow-pollen-sanctum', biome: 'meadow', name: 'Pollen Sanctum', theme: 'pollen', color: '#c9a83c', light: '#ffe98a', dark: '#8a6d1f', mobIds: ['meadowpollensprite', 'meadowbutterbug', 'meadowhoneymouse', 'meadowpetalgoblin', 'meadowgrasshopper', 'cloverShell', 'meadowwildflowerdrifter'] },
    { id: 'desert-glass-dunes', biome: 'desert', name: 'Glass Dunes', theme: 'glass', color: '#9fd3c0', light: '#e8fff5', dark: '#4d7a6a', mobIds: ['glasswingScarab', 'scarab', 'desertCentipede', 'scorpion', 'beetle', 'shinyLadybug'] },
    { id: 'jungle-spore-hollow', biome: 'jungle', name: 'Spore Hollow', theme: 'spore', color: '#5e2a63', light: '#d98cff', dark: '#2c1430', mobIds: ['jungleBush', 'termite', 'jungleSpider', 'orchidMantis', 'goliathBeetle', 'firefly', 'mosquito'] },
    { id: 'tundra-glacier-tomb', biome: 'tundra', name: 'Glacier Tomb', theme: 'glacier', color: '#7fb6c9', light: '#e8fbff', dark: '#33566b', mobIds: ['tundraglaciercrab', 'tundraancienticefather', 'tundrafrostbitequeen', 'tundrablizzardmoth', 'tundrafrozenladybug', 'tundrasnowbeetle'] },
    { id: 'ocean-shell-zone', biome: 'ocean', name: 'Shell Zone', theme: 'shell', color: '#c98a7d', light: '#ffd9c9', dark: '#7d5248', mobIds: ['clam', 'crab', 'starfishMob', 'seaSponge', 'pufferfish', 'seaUrchin', 'leviathan', 'reefGuardian', 'jellyfish', 'electricEel'] },
    { id: 'volcano-caldera-heart', biome: 'volcano', name: 'Caldera Heart', theme: 'caldera', color: '#6e1f14', light: '#ffb03a', dark: '#2b0a06', mobIds: ['volcanocalderatyrant', 'volcanocinderqueen', 'volcanomagmacentipede', 'volcanopitfiendfly', 'volcanoobsidianscorpion', 'volcanobasaltboulder'] },
    { id: 'sewers-toxic-vault', biome: 'sewers', name: 'Toxic Vault', theme: 'toxic', color: '#3f6b1f', light: '#b6ff5e', dark: '#1c2b0d', mobIds: ['toxicSlime', 'sporeBarrel', 'sewerRat', 'helBeetle', 'catacombCentipede', 'silverfish', 'cockroach'] },
    { id: 'void-event-horizon', biome: 'void', name: 'Event Horizon', theme: 'void', color: '#12081f', light: '#c76dff', dark: '#000000', mobIds: ['voidleviathanofthevoid', 'voidumbralqueen', 'voidnullbeetle', 'voidvoidcrab', 'voiddarkcentipede', 'voidnebulajellyfish', 'starlessSpider'] },
    { id: 'crystal-prism-core', biome: 'crystal', name: 'Prism Core', theme: 'prism', color: '#7a4dd6', light: '#a8ffe8', dark: '#2b1452', mobIds: ['crystalheartofthecrystal', 'crystalcrystalqueen', 'crystallivinggeode', 'crystalprismcentipede', 'crystaldiamondscarab', 'crystalquartzgolem'] },
    { id: 'sky-storm-throne', biome: 'sky', name: 'Storm Throne', theme: 'storm', color: '#3a4a8a', light: '#cfe8ff', dark: '#1c2447', mobIds: ['skyemperoroftheclouds', 'skywindqueen', 'skynimbusbeetle', 'skygalewasp', 'skyskylocust', 'cloudMoth'] },
    { id: 'nether-avatar-forge', biome: 'nether', name: 'Avatar Forge', theme: 'forge', color: '#8a2a12', light: '#ffd23a', dark: '#33100a', mobIds: ['netheravatarofthenether', 'nethernetherqueen', 'nethermagmahound', 'netherobsidiangolem', 'netherflamemantis', 'emberScarab'] }
  ];

  const SPECIAL_EXCLUSIVE_MOB_IDS = Object.freeze({
    garden: Object.freeze(['gardenCentipede']),
    meadow: Object.freeze(['meadowpollensprite', 'meadowpetalgoblin', 'meadowwildflowerdrifter']),
    desert: Object.freeze(['glasswingScarab', 'desertCentipede']),
    jungle: Object.freeze(['jungleBush', 'orchidMantis']),
    tundra: Object.freeze(['tundraglaciercrab', 'tundraancienticefather', 'tundrafrostbitequeen', 'tundrablizzardmoth', 'tundrafrozenladybug', 'tundrasnowbeetle']),
    ocean: Object.freeze(['electricEel', 'reefGuardian']),
    volcano: Object.freeze(['volcanocalderatyrant', 'volcanocinderqueen', 'volcanomagmacentipede', 'volcanopitfiendfly', 'volcanoobsidianscorpion', 'volcanobasaltboulder']),
    sewers: Object.freeze(['toxicSlime', 'sporeBarrel', 'sewerRat', 'catacombCentipede']),
    void: Object.freeze(['voidleviathanofthevoid', 'voidumbralqueen', 'voidnullbeetle', 'voidvoidcrab', 'voiddarkcentipede', 'voidnebulajellyfish', 'starlessSpider']),
    crystal: Object.freeze(['crystalheartofthecrystal', 'crystalcrystalqueen', 'crystallivinggeode', 'crystalprismcentipede', 'crystaldiamondscarab', 'crystalquartzgolem']),
    sky: Object.freeze(['skyemperoroftheclouds', 'skywindqueen', 'skynimbusbeetle', 'skygalewasp', 'skyskylocust', 'cloudMoth']),
    nether: Object.freeze(['netheravatarofthenether', 'nethernetherqueen', 'nethermagmahound', 'netherobsidiangolem', 'netherflamemantis', 'emberScarab'])
  });

  const SPECIAL_ZONES = Object.freeze(SPECIAL_ZONE_DEFS.map(def => {
    const biome = BIOMES[def.biome];
    const radius = BIOME_TERRITORY_RADIUS[def.biome];
    const toGarden = Math.atan2(WORLD.CENTER - biome.center.y, WORLD.CENTER - biome.center.x);
    let cx = biome.center.x, cy = biome.center.y;
    for (const side of [1, -1]) {
      const angle = toGarden + side * 1.75;
      const dist = radius * 0.62;
      const px = clamp(biome.center.x + Math.cos(angle) * dist, 3000, WORLD.SIZE - 3000);
      const py = clamp(biome.center.y + Math.sin(angle) * dist, 3000, WORLD.SIZE - 3000);
      if (getBiomeAt(px, py) === def.biome) { cx = px; cy = py; break; }
    }
    return Object.freeze({
      ...def,
      cx: Math.round(cx), cy: Math.round(cy),
      r: Math.round(clamp(radius * 0.17, 1800, 2900)),
      weights: Object.freeze([[5, 48], [6, 38], [7, 14]])
    });
  }));

  const SPECIAL_BY_BIOME = Object.freeze(SPECIAL_ZONES.reduce((out, zone) => { out[zone.biome] = zone; return out; }, {}));
  const SPECIAL_BY_ID = Object.freeze(SPECIAL_ZONES.reduce((out, zone) => { out[zone.id] = zone; return out; }, {}));

  function pointSegmentDistanceSq(px, py, ax, ay, bx, by) {
    const dx = bx - ax, dy = by - ay;
    const lengthSq = dx * dx + dy * dy;
    const t = lengthSq > 0 ? clamp(((px - ax) * dx + (py - ay) * dy) / lengthSq, 0, 1) : 0;
    return distanceSq(px, py, ax + dx * t, ay + dy * t);
  }

  function getSpecialZoneAt(x, y, biomeId) {
    const biome = biomeId || getBiomeAt(x, y);
    const special = SPECIAL_BY_BIOME[biome];
    if (!special) return null;
    const dx = x - special.cx, dy = y - special.cy;
    const angle = Math.atan2(dy, dx);
    const edge = special.r * (1 + 0.13 * Math.sin(angle * 3 + special.cx * 0.0007) +
      0.075 * Math.cos(angle * 5 - special.cy * 0.0005) + 0.035 * Math.sin(angle * 9 + 1.2));
    if (dx * dx + dy * dy <= edge * edge) return special;

    // A narrow, curved approach makes each enclave part of the world route
    // rather than an isolated circular arena. The endpoint remains the
    // biome-specific landmark, so it is still a destination, not a corridor.
    const center = BIOMES[biome].center;
    const vx = special.cx - center.x, vy = special.cy - center.y;
    const length = Math.max(1, Math.hypot(vx, vy));
    const startX = center.x + vx / length * Math.min(length * 0.52, BIOME_TERRITORY_RADIUS[biome] * 0.42);
    const startY = center.y + vy / length * Math.min(length * 0.52, BIOME_TERRITORY_RADIUS[biome] * 0.42);
    const bend = BIOME_TERRITORY_RADIUS[biome] * 0.11;
    const controlX = (startX + special.cx) * 0.5 - vy / length * bend;
    const controlY = (startY + special.cy) * 0.5 + vx / length * bend;
    const pathWidth = Math.max(390, special.r * 0.19);
    if (pointSegmentDistanceSq(x, y, startX, startY, controlX, controlY) <= pathWidth * pathWidth ||
        pointSegmentDistanceSq(x, y, controlX, controlY, special.cx, special.cy) <= pathWidth * pathWidth) return special;
    return null;
  }

  function biomeZoneProgress(x, y, biomeId) {
    const biome = BIOMES[biomeId] || BIOME_LIST[0];
    const profile = BIOME_MAP_PROFILES[biome.id] || BIOME_MAP_PROFILES.garden;
    const radius = BIOME_TERRITORY_RADIUS[biome.id] || 12000;
    let dx = x - biome.center.x, dy = y - biome.center.y;
    const warp = radius * profile.warp;
    dx += Math.sin(dy / (radius * 0.23) + profile.phase) * warp;
    dy += Math.sin(dx / (radius * 0.19) - profile.phase * 1.3) * warp * 0.72;
    const angle = Math.atan2(dy, dx);
    const coast = 1 + 0.105 * Math.sin(angle * 3 + profile.phase) +
      0.062 * Math.cos(angle * 5 - profile.phase * 1.7) +
      0.033 * Math.sin(angle * 9 + profile.phase * 2.2);
    const baseFraction = Math.hypot(dx * profile.stretchX, dy * profile.stretchY) / coast / radius;
    let sculpt = 0;
    for (const feature of profile.features) {
      let bearingDelta = angle - feature[0];
      if (bearingDelta > Math.PI) bearingDelta -= Math.PI * 2;
      else if (bearingDelta < -Math.PI) bearingDelta += Math.PI * 2;
      const a = bearingDelta / feature[3];
      const r = (baseFraction - feature[1]) / feature[4];
      sculpt += feature[2] * Math.exp(-0.5 * (a * a + r * r));
    }
    return baseFraction + sculpt;
  }

  function getZoneId(x, y, biomeId) {
    const biome = biomeId || getBiomeAt(x, y);
    if (getSpecialZoneAt(x, y, biome)) return 'special';
    const frac = biomeZoneProgress(x, y, biome);
    if (frac < 0.30) return 'starter';
    if (frac < 0.55) return 'medium';
    if (frac < 0.80) return 'mythic';
    return 'ultra';
  }

  function zoneWeights(zoneId, specialId) {
    if (zoneId === 'special' && specialId && SPECIAL_BY_ID[specialId]) return SPECIAL_BY_ID[specialId].weights;
    return ZONE_RARITY_WEIGHTS[zoneId] || ZONE_RARITY_WEIGHTS.starter;
  }

  function rollZoneRarity(zoneId, random, specialId) {
    const weights = zoneWeights(zoneId, specialId);
    let total = 0;
    for (const [, w] of weights) total += w;
    let roll = random() * total;
    for (const [rarity, w] of weights) {
      roll -= w;
      if (roll < 0) return rarity;
    }
    return weights[weights.length - 1][0];
  }

  function zoneRarityRange(zoneId, specialId) {
    const weights = zoneWeights(zoneId, specialId);
    return [weights[0][0], weights[weights.length - 1][0]];
  }

  function randomZonePoint(biomeId, zoneId, random) {
    const biome = BIOMES[biomeId] || BIOME_LIST[0];
    const rng = random || Math.random;
    if (zoneId === 'special') {
      const special = SPECIAL_BY_BIOME[biomeId];
      if (special) {
        for (let attempt = 0; attempt < 64; attempt++) {
          const angle = rng() * Math.PI * 2;
          const dist = special.r * 1.18 * Math.sqrt(rng());
          const x = special.cx + Math.cos(angle) * dist;
          const y = special.cy + Math.sin(angle) * dist;
          if (getBiomeAt(x, y) === biomeId && getZoneId(x, y, biomeId) === 'special') return { x, y };
        }
        return { x: special.cx, y: special.cy };
      }
    }
    const band = ZONE_BAND_FRACTIONS[zoneId] || ZONE_BAND_FRACTIONS.starter;
    const radius = BIOME_TERRITORY_RADIUS[biomeId] || 12000;
    for (let attempt = 0; attempt < 64; attempt++) {
      const angle = rng() * Math.PI * 2;
      const frac = band[0] + (band[1] - band[0]) * rng();
      const x = clamp(biome.center.x + Math.cos(angle) * frac * radius, 300, WORLD.SIZE - 300);
      const y = clamp(biome.center.y + Math.sin(angle) * frac * radius, 300, WORLD.SIZE - 300);
      if (getBiomeAt(x, y) === biomeId && getZoneId(x, y, biomeId) === zoneId) return { x, y };
    }
    // Deterministic fallback guarantees a point in the requested region even
    // for skinny Voronoi cells near world edges.
    const step = radius / 20;
    for (let ring = 0; ring <= 20; ring++) {
      for (let sample = 0; sample < 48; sample++) {
        const angle = sample / 48 * Math.PI * 2;
        const x = clamp(biome.center.x + Math.cos(angle) * ring * step, 300, WORLD.SIZE - 300);
        const y = clamp(biome.center.y + Math.sin(angle) * ring * step, 300, WORLD.SIZE - 300);
        if (getBiomeAt(x, y) === biomeId && getZoneId(x, y, biomeId) === zoneId) return { x, y };
      }
    }
    return { x: biome.center.x, y: biome.center.y };
  }

  // Bot home assignment: 10 bots per biome spread across its zones.
  const BOT_ZONE_CYCLE = Object.freeze(['starter', 'starter', 'starter', 'medium', 'medium', 'medium', 'mythic', 'mythic', 'ultra', 'special']);
  const BOT_ZONE_LEVEL_BONUS = Object.freeze({ starter: 0, medium: 1, mythic: 2, ultra: 3, special: 2 });
  const BOT_ZONE_RARITY_BASE = Object.freeze({ starter: 0, medium: 3, mythic: 5, ultra: 6, special: 5 });

  function generatePortals() {
    const portals = [];
    const garden = BIOMES.garden.center;
    const others = BIOME_LIST.filter(biome => biome.id !== 'garden');
    others.forEach((biome, index) => {
      const angle = (index / others.length) * Math.PI * 2 - Math.PI / 2;
      const hubX = Math.round(garden.x + Math.cos(angle) * 560);
      const hubY = Math.round(garden.y + Math.sin(angle) * 560);
      const toGarden = normalize(garden.x - biome.center.x, garden.y - biome.center.y);
      const exitX = Math.round(biome.center.x + toGarden.x * 460);
      const exitY = Math.round(biome.center.y + toGarden.y * 460);
      portals.push({
        id: 'hub-' + biome.id, x: hubX, y: hubY, r: 130,
        destBiome: biome.id, destX: Math.round(biome.center.x + toGarden.x * 250),
        destY: Math.round(biome.center.y + toGarden.y * 250),
        label: biome.name, color: biome.light
      });
      portals.push({
        id: 'return-' + biome.id, x: exitX, y: exitY, r: 130,
        destBiome: 'garden', destX: Math.round(garden.x + (harbourOffset(angle).x)),
        destY: Math.round(garden.y + (harbourOffset(angle).y)),
        label: 'Garden', color: BIOMES.garden.light
      });
    });
    function harbourOffset(angle) {
      return { x: Math.cos(angle) * 340, y: Math.sin(angle) * 340 };
    }
    BIOME_LIST.forEach((biome, index) => {
      const next = BIOME_LIST[(index + 1) % BIOME_LIST.length];
      const angle = index * 2.4;
      const x = Math.round(biome.center.x + Math.cos(angle) * 680);
      const y = Math.round(biome.center.y + Math.sin(angle) * 680);
      const toward = normalize(next.center.x - biome.center.x, next.center.y - biome.center.y);
      portals.push({
        id: 'ring-' + biome.id + '-' + next.id, x, y, r: 120,
        destBiome: next.id,
        destX: Math.round(next.center.x + toward.x * -250),
        destY: Math.round(next.center.y + toward.y * -250),
        label: next.name, color: next.light
      });
    });
    return Object.freeze(portals);
  }

  const PORTALS = generatePortals();

  function getRarity(index) { return RARITIES[clamp(index | 0, 0, RARITIES.length - 1)]; }

  function mulberry32(seed) {
    let a = seed >>> 0;
    return function () {
      a |= 0; a = (a + 0x6D2B79F5) | 0;
      let t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  const PETALS = Object.freeze([
    {
      id: 'basic', name: 'Basic', category: 'melee', description: 'A balanced starter petal with reliable damage, durability and reload.',
      stats: { damage: 10, durability: 24, reload: 1.2, knockback: 14, radius: 13 },
      visual: { shape: 'orb', color: '#fff2c7', accent: '#7eef6d', size: 1 }
    },
    {
      id: 'rock', name: 'Rock', category: 'melee', description: 'A heavy stone petal with huge durability and knockback, balanced by a slow reload.',
      stats: { damage: 9, durability: 90, reload: 3.2, knockback: 50, radius: 18 },
      visual: { shape: 'rock', color: '#9a9183', accent: '#5b544b', size: 1.1 }
    },
    {
      id: 'heavy', name: 'Heavy', category: 'melee', description: 'Massive knockback and damage. Its weight slightly reduces movement speed.',
      stats: { damage: 22, durability: 46, reload: 2.6, knockback: 72, radius: 17, moveSpeedPenalty: 0.08 },
      visual: { shape: 'weight', color: '#68617a', accent: '#d9cff2', size: 1.08 }
    },
    {
      id: 'stinger', name: 'Stinger', category: 'melee', description: 'Extreme single-hit burst damage. It shatters in one hit and takes a long time to reload.',
      stats: { damage: 52, durability: 1, reload: 5, knockback: 24, radius: 11 },
      visual: { shape: 'stinger', color: '#f2c94c', accent: '#2d2510', size: 0.9 }
    },
    {
      id: 'pincer', name: 'Pincer', category: 'melee', description: 'Heavy contact damage that slows struck enemies by 30% for two seconds.',
      stats: { damage: 17, durability: 22, reload: 1.8, knockback: 18, radius: 14, slow: 0.3, slowDuration: 2 },
      visual: { shape: 'pincer', color: '#d9673d', accent: '#542012', size: 1 }
    },
    {
      id: 'bone', name: 'Bone', category: 'melee', description: 'Armor-piercing melee petal that ignores half of the target armor rating.',
      stats: { damage: 15, durability: 26, reload: 1.6, knockback: 16, radius: 13, armorPierce: 0.5 },
      visual: { shape: 'bone', color: '#efe7cf', accent: '#a89b7d', size: 0.95 }
    },
    {
      id: 'claw', name: 'Claw', category: 'melee', description: 'Deals 60% bonus critical damage to enemies above 80% health.',
      stats: { damage: 13, durability: 17, reload: 1.2, knockback: 12, radius: 13, critBonus: 0.6, critHpThreshold: 0.8 },
      visual: { shape: 'claw', color: '#e6d7bd', accent: '#77331e', size: 1 }
    },
    {
      id: 'fang', name: 'Fang', category: 'melee', description: 'Lifesteal melee petal that heals you for 15% of damage dealt.',
      stats: { damage: 13, durability: 15, reload: 1.4, knockback: 10, radius: 12, lifesteal: 0.15 },
      visual: { shape: 'fang', color: '#f4e9d4', accent: '#b3282d', size: 0.95 }
    },
    {
      id: 'sawblade', name: 'Sawblade', category: 'melee', description: 'A rapidly spinning blade that shreds enemies with fast micro-ticks.',
      stats: { damage: 4, durability: 26, reload: 2, knockback: 4, radius: 15, hitInterval: 0.11 },
      visual: { shape: 'saw', color: '#c6d0d7', accent: '#59636b', size: 1 }
    },
    {
      id: 'cactus', name: 'Cactus', category: 'defense', description: 'Increases maximum health while equipped and deals thorn contact damage.',
      stats: { damage: 8, durability: 34, reload: 2.2, knockback: 8, radius: 15, maxHp: 16, thorns: 6 },
      visual: { shape: 'cactus', color: '#4e9b52', accent: '#dceb91', size: 1 }
    },
    {
      id: 'pea', name: 'Pea', category: 'ranged', description: 'Splits into four fast projectiles launched outward when attacking.',
      stats: { damage: 7, durability: 13, reload: 1, knockback: 8, radius: 11, projectileCount: 4, projectileSpeed: 510, projectileLife: 0.75 },
      visual: { shape: 'pea', color: '#76d65b', accent: '#2c6e2f', size: 0.9 }
    },
    {
      id: 'pollen', name: 'Pollen', category: 'control', description: 'Leaves floating spore clouds behind you that damage enemies on touch.',
      stats: { damage: 4, durability: 15, reload: 2, knockback: 2, radius: 11, cloudRadius: 42, cloudLife: 4, cloudInterval: 0.25 },
      visual: { shape: 'pollen', color: '#f6df69', accent: '#ba8f1f', size: 0.9 }
    },
    {
      id: 'dandelion', name: 'Dandelion', category: 'ranged', description: 'Fires piercing wind seeds that cut enemy health regeneration in half.',
      stats: { damage: 8, durability: 17, reload: 2.2, knockback: 10, radius: 12, projectileSpeed: 380, projectileLife: 1.6, regenReduction: 0.5, pierce: 2 },
      visual: { shape: 'dandelion', color: '#f5f0d2', accent: '#9ead6a', size: 1 }
    },
    {
      id: 'missile', name: 'Missile', category: 'ranged', description: 'Launches like a straight rocket when attacking, exploding on contact.',
      stats: { damage: 30, durability: 15, reload: 3, knockback: 22, radius: 12, projectileSpeed: 440, projectileLife: 1.4, explosionRadius: 64, explosionDamage: 18 },
      visual: { shape: 'missile', color: '#d9dde2', accent: '#de4a32', size: 1 }
    },
    {
      id: 'web', name: 'Web', category: 'control', description: 'Shoots sticky silk traps onto the ground that heavily slow enemies walking over them.',
      stats: { damage: 2, durability: 11, reload: 2.6, knockback: 0, radius: 10, trapRadius: 55, trapLife: 6, trapSlow: 0.62 },
      visual: { shape: 'web', color: '#e9eef0', accent: '#7e8a8f', size: 0.95 }
    },
    {
      id: 'bubble', name: 'Bubble', category: 'utility', description: 'Pops when entering Defense Mode, propelling you forward in a quick dash.',
      stats: { damage: 0, durability: 13, reload: 3, knockback: 0, radius: 12, dashSpeed: 680, dashTime: 0.16 },
      visual: { shape: 'bubble', color: '#b8f4ff', accent: '#5dc5dd', size: 1 }
    },
    {
      id: 'wing', name: 'Wing', category: 'ranged', description: 'Swoops outward in a wide boomerang arc far beyond the normal attack radius.',
      stats: { damage: 15, durability: 20, reload: 2.2, knockback: 14, radius: 14, projectileSpeed: 360, projectileLife: 1.35, boomerang: true, arcRadius: 210 },
      visual: { shape: 'wing', color: '#f2f5ff', accent: '#b98adf', size: 1.1 }
    },
    {
      id: 'lightning', name: 'Lightning', category: 'elemental', description: 'Discharges chain lightning on hit, jumping to up to four nearby enemies.',
      stats: { damage: 13, durability: 17, reload: 2, knockback: 8, radius: 12, chainCount: 4, chainRange: 150, chainFalloff: 0.72 },
      visual: { shape: 'lightning', color: '#fff58a', accent: '#6d6aff', size: 1 }
    },
    {
      id: 'laser', name: 'Laser', category: 'ranged', description: 'Fires a continuous short-range energy beam toward the closest enemy in range.',
      stats: { damage: 6, durability: 19, reload: 0.8, knockback: 1, radius: 12, beamRange: 280, beamInterval: 0.16 },
      visual: { shape: 'laser', color: '#ff5d8f', accent: '#6ff7ff', size: 1 }
    },
    {
      id: 'sand', name: 'Sand', category: 'melee', description: 'Four tiny, fast-orbiting grains that shred unarmored targets.',
      stats: { damage: 3, durability: 22, reload: 1.4, knockback: 2, radius: 7, count: 4, unarmoredBonus: 0.75, orbitSpeedBonus: 0.9 },
      visual: { shape: 'sand', color: '#d7b871', accent: '#8d6b36', size: 0.7 }
    },
    {
      id: 'rose', name: 'Rose', category: 'support', description: 'Absorbs into you after a short delay to restore a burst of health, then reloads.',
      stats: { damage: 0, durability: 16, reload: 6, knockback: 0, radius: 13, heal: 30, absorbDelay: 1.1 },
      visual: { shape: 'rose', color: '#e9405d', accent: '#6b1728', size: 1 }
    },
    {
      id: 'leaf', name: 'Leaf', category: 'support', description: 'Passively regenerates health every second while orbiting intact.',
      stats: { damage: 1, durability: 19, reload: 2, knockback: 1, radius: 12, regen: 2 },
      visual: { shape: 'leaf', color: '#69c95d', accent: '#286d2e', size: 1 }
    },
    {
      id: 'dahlia', name: 'Dahlia', category: 'support', description: 'Emits a healing pulse that restores health to you and nearby squadmates.',
      stats: { damage: 0, durability: 21, reload: 5, knockback: 0, radius: 14, heal: 12, pulseRadius: 240, pulseInterval: 4 },
      visual: { shape: 'dahlia', color: '#d768b4', accent: '#f4df86', size: 1.05 }
    },
    {
      id: 'shell', name: 'Shell', category: 'defense', description: 'Generates a rechargeable temporary overshield above your health bar.',
      stats: { damage: 2, durability: 27, reload: 3, knockback: 6, radius: 15, shield: 25, shieldRecharge: 6 },
      visual: { shape: 'shell', color: '#f0d7ac', accent: '#a8754a', size: 1.05 }
    },
    {
      id: 'sponge', name: 'Sponge', category: 'defense', description: 'Absorbs 30% of incoming damage and releases it gradually over five seconds.',
      stats: { damage: 2, durability: 24, reload: 2.4, knockback: 4, radius: 15, damageAbsorb: 0.3, releaseTime: 5 },
      visual: { shape: 'sponge', color: '#e8c95c', accent: '#8b7020', size: 1.05 }
    },
    {
      id: 'yucca', name: 'Yucca', category: 'support', description: 'Rapidly heals you while you hold Defense Mode.',
      stats: { damage: 2, durability: 17, reload: 2, knockback: 2, radius: 13, regen: 6, defenseOnly: true },
      visual: { shape: 'yucca', color: '#d4e8c0', accent: '#61834c', size: 1 }
    },
    {
      id: 'basil', name: 'Basil', category: 'support', description: 'Passively increases all healing received from other petals by 25%.',
      stats: { damage: 1, durability: 18, reload: 2, knockback: 1, radius: 12, healingMultiplier: 0.25 },
      visual: { shape: 'basil', color: '#5abf72', accent: '#215c35', size: 1 }
    },
    {
      id: 'lotus', name: 'Lotus', category: 'support', description: 'Absorbs incoming poison and acid damage, cleansing status effects.',
      stats: { damage: 0, durability: 22, reload: 2.5, knockback: 0, radius: 14, cleanseInterval: 1.2, acidResist: 0.85 },
      visual: { shape: 'lotus', color: '#f0ccec', accent: '#d88aaf', size: 1.05 }
    },
    {
      id: 'honey', name: 'Honey', category: 'control', description: 'Emits a sweet aura that slows chasing mobs and pulls nearby XP orbs inward.',
      stats: { damage: 2, durability: 20, reload: 2.2, knockback: 2, radius: 14, auraRadius: 180, mobSlow: 0.25, xpPull: 220 },
      visual: { shape: 'honey', color: '#f3b528', accent: '#9a5c08', size: 1 }
    },
    {
      id: 'root', name: 'Root', category: 'defense', description: 'Grants 40% armor and knockback immunity while you stand still.',
      stats: { damage: 3, durability: 29, reload: 2, knockback: 10, radius: 16, armor: 0.4, stationary: true },
      visual: { shape: 'root', color: '#9d7245', accent: '#493117', size: 1.05 }
    },
    {
      id: 'iris', name: 'Iris', category: 'elemental', description: 'Inflicts stacking poison damage-over-time on any enemy touched.',
      stats: { damage: 4, durability: 18, reload: 1.7, knockback: 3, radius: 13, poison: 6, poisonDuration: 3, poisonStacks: 3 },
      visual: { shape: 'iris', color: '#7c5fe3', accent: '#f0cf58', size: 1 }
    },
    {
      id: 'bur', name: 'Bur', category: 'debuff', description: 'Reduces the target armor rating for four seconds on hit. It does not stack with itself.',
      stats: { damage: 6, durability: 20, reload: 1.8, knockback: 6, radius: 13, armorShred: 0.3, shredDuration: 4 },
      visual: { shape: 'bur', color: '#b28d55', accent: '#5b4222', size: 0.95 }
    },
    {
      id: 'salt', name: 'Salt', category: 'defense', description: 'Reflects 35% of contact damage taken back to the attacker.',
      stats: { damage: 4, durability: 25, reload: 2.1, knockback: 5, radius: 14, reflect: 0.35 },
      visual: { shape: 'salt', color: '#f3f5f7', accent: '#9faab4', size: 1 }
    },
    {
      id: 'powder', name: 'Powder', category: 'elemental', description: 'Detonates in a fiery area explosion when its durability breaks.',
      stats: { damage: 10, durability: 14, reload: 2.5, knockback: 9, radius: 13, explosionRadius: 110, explosionDamage: 55, explodeOnBreak: true },
      visual: { shape: 'powder', color: '#5c4b43', accent: '#ff8a36', size: 0.95 }
    },
    {
      id: 'uranium', name: 'Uranium', category: 'elemental', description: 'Emits a constant green radiation aura that damages nearby mobs and players.',
      stats: { damage: 2, durability: 21, reload: 2.4, knockback: 0, radius: 15, auraRadius: 120, radiation: 9 },
      visual: { shape: 'uranium', color: '#87f04f', accent: '#2d5d1e', size: 1 }
    },
    {
      id: 'coral', name: 'Coral', category: 'melee', description: 'Gains up to 100% damage and size as your health drops lower.',
      stats: { damage: 9, durability: 24, reload: 1.9, knockback: 8, radius: 14, coralScale: 1 },
      visual: { shape: 'coral', color: '#f17a86', accent: '#ffc77d', size: 1 }
    },
    {
      id: 'jelly', name: 'Jelly', category: 'control', description: 'Releases an electric shockwave on impact that knocks surrounding mobs backward.',
      stats: { damage: 7, durability: 19, reload: 2, knockback: 18, radius: 14, shockRadius: 82, shockKnockback: 44 },
      visual: { shape: 'jelly', color: '#e49cf5', accent: '#7c35b8', size: 1 }
    },
    {
      id: 'frost', name: 'Frost', category: 'elemental', description: 'Chills enemies on hit, reducing movement and projectile fire rate by 35%.',
      stats: { damage: 8, durability: 20, reload: 1.8, knockback: 7, radius: 13, chill: 0.35, chillDuration: 3 },
      visual: { shape: 'frost', color: '#bdefff', accent: '#4d88c7', size: 1 }
    },
    {
      id: 'ember', name: 'Ember', category: 'elemental', description: 'Ignites struck foes with burning damage that spreads to adjacent enemies.',
      stats: { damage: 7, durability: 18, reload: 1.7, knockback: 6, radius: 13, burn: 5, burnDuration: 3, burnSpread: 110 },
      visual: { shape: 'ember', color: '#ff9d3d', accent: '#c92f1d', size: 1 }
    },
    {
      id: 'void', name: 'Void', category: 'control', description: 'Creates a mini gravity well on impact that pulls nearby small mobs inward.',
      stats: { damage: 5, durability: 20, reload: 2.4, knockback: 0, radius: 14, gravityRadius: 100, gravityForce: 260, gravityDuration: 1.6 },
      visual: { shape: 'void', color: '#2d174b', accent: '#c76dff', size: 1.05 }
    },
    {
      id: 'faster', name: 'Faster', category: 'utility', description: 'Passively increases the orbital rotation speed of all equipped petals.',
      stats: { damage: 0, durability: 16, reload: 2, knockback: 0, radius: 12, orbitSpeedMultiplier: 0.35 },
      visual: { shape: 'faster', color: '#71e7ff', accent: '#2c5fba', size: 0.95 }
    },
    {
      id: 'yinyang', name: 'Yin Yang', category: 'utility', description: 'Reverses orbital rotation, enabling counter-rotating petal rings when combined.',
      stats: { damage: 1, durability: 18, reload: 2, knockback: 1, radius: 12, reverseOrbit: true },
      visual: { shape: 'yinyang', color: '#f3f3f3', accent: '#171717', size: 1 }
    },
    {
      id: 'magnet', name: 'Magnet', category: 'utility', description: 'Massively increases pickup radius for dropped petals and XP gems.',
      stats: { damage: 0, durability: 18, reload: 2, knockback: 0, radius: 12, pickupMultiplier: 2.5 },
      visual: { shape: 'magnet', color: '#e54f4f', accent: '#e6e6f2', size: 1 }
    },
    {
      id: 'antennae', name: 'Antennae', category: 'utility', description: 'Zooms out your camera field of view for greater map awareness.',
      stats: { damage: 0, durability: 17, reload: 2, knockback: 0, radius: 11, fovMultiplier: 1.25 },
      visual: { shape: 'antennae', color: '#d9c2f2', accent: '#7856a4', size: 1 }
    },
    {
      id: 'beetleEgg', name: 'Beetle Egg', category: 'summon', description: 'Hatches a friendly AI Beetle minion that chases and attacks nearby mobs.',
      stats: { damage: 9, durability: 20, reload: 2.5, knockback: 12, radius: 13, summon: 'beetle', summonCount: 1, summonDamage: 12, summonHp: 55 },
      visual: { shape: 'egg', color: '#f1e3bd', accent: '#7d6b44', size: 1 }
    },
    {
      id: 'antEgg', name: 'Ant Egg', category: 'summon', description: 'Hatches up to three friendly AI Soldier Ants that swarm enemies around you.',
      stats: { damage: 5, durability: 18, reload: 2.2, knockback: 6, radius: 12, summon: 'ant', summonCount: 3, summonDamage: 7, summonHp: 32 },
      visual: { shape: 'antEgg', color: '#f4f0d9', accent: '#9b7446', size: 1 }
    },
    {
      id: 'stick', name: 'Stick', category: 'summon', description: 'Summons wandering friendly Sandstorm tornadoes that sweep through enemies.',
      stats: { damage: 4, durability: 19, reload: 3, knockback: 18, radius: 13, summon: 'tornado', summonCount: 1, summonDamage: 6, summonHp: 45 },
      visual: { shape: 'stick', color: '#b89563', accent: '#5f4426', size: 1 }
    },
    {
      id: 'card', name: 'Card', category: 'utility', description: 'Increases loot luck, improving the odds of higher-rarity petal drops.',
      stats: { damage: 0, durability: 15, reload: 2, knockback: 0, radius: 11, luck: 0.35 },
      visual: { shape: 'card', color: '#f6f4ed', accent: '#d33c4e', size: 1 }
    },
    {
      id: 'compass', name: 'Compass', category: 'utility', description: 'Displays directional arrows pointing toward active Ultra and Super bosses.',
      stats: { damage: 0, durability: 16, reload: 2, knockback: 0, radius: 11, bossCompass: true },
      visual: { shape: 'compass', color: '#e9c85e', accent: '#314f68', size: 0.95 }
    },
    {
      id: 'starfish', name: 'Starfish', category: 'support', description: 'Rapidly regenerates health whenever you are below 75% maximum health.',
      stats: { damage: 1, durability: 21, reload: 2, knockback: 1, radius: 13, regen: 5, regenThreshold: 0.75 },
      visual: { shape: 'starfish', color: '#ff9a76', accent: '#dc4e48', size: 1.05 }
    },
    {
      id: 'lentil', name: 'Lentil', category: 'utility', description: 'A magnetic lens-petal: all your petals curve much harder toward nearby creatures, so hits connect far more often. Stacks with every Lentil equipped.',
      stats: { damage: 2, durability: 18, reload: 1.8, knockback: 2, radius: 11, attraction: 0.55 },
      visual: { shape: 'lentil', color: '#d97b4f', accent: '#ffe9b8', size: 0.95 }
    }
  ]);

  // --- Biome-variant petal families -----------------------------------------
  // Twenty mechanic families, each with ten elemental variants. Every variant is a
  // distinct data definition: unique id/name, its own damage, durability, reload,
  // colors, biome affinity and the effect statistics understood by the server and
  // by the generic mechanics in getPetalStats / updatePlayerPetals.
  const EXTRA_PETAL_ARCHETYPES = [
    { noun: 'Blade', category: 'melee', shape: 'claw', description: 'A razor elemental blade for clean melee strikes.', stats: { damage: 15, durability: 22, reload: 1.4, knockback: 12, radius: 13 } },
    { noun: 'Venomfang', category: 'melee', shape: 'fang', description: 'Its bite injects stacking poison into struck creatures.', stats: { damage: 11, durability: 20, reload: 1.6, knockback: 8, radius: 13, poison: 6, poisonDuration: 3, poisonStacks: 3 } },
    { noun: 'Frostbite', category: 'melee', shape: 'frost', description: 'A freezing claw that chills movement and attack speed.', stats: { damage: 11, durability: 21, reload: 1.7, knockback: 8, radius: 13, chill: 0.35, chillDuration: 3 } },
    { noun: 'Pyroclaw', category: 'melee', shape: 'ember', description: 'Burning talons that ignite foes and spread the fire.', stats: { damage: 11, durability: 21, reload: 1.7, knockback: 8, radius: 13, burn: 6, burnDuration: 3, burnSpread: 110 } },
    { noun: 'Stormshot', category: 'ranged', shape: 'lightning', description: 'Fires crackling bolts with a chance to chain between enemies.', stats: { damage: 10, durability: 18, reload: 1.5, knockback: 6, radius: 12, projectileSpeed: 540, projectileLife: 1.1, chainCount: 4, chainRange: 150, chainFalloff: 0.72 } },
    { noun: 'Starshot', category: 'ranged', shape: 'pea', description: 'Splits into a fan of three piercing star-pea projectiles.', stats: { damage: 8, durability: 17, reload: 1.3, knockback: 5, radius: 11, projectileSpeed: 520, projectileLife: 0.9, projectileCount: 3, pierce: 1 } },
    { noun: 'Mortar', category: 'ranged', shape: 'missile', description: 'Lobs an explosive shell that bursts over a wide area.', stats: { damage: 18, durability: 20, reload: 2.6, knockback: 10, radius: 13, projectileSpeed: 390, projectileLife: 1.5, explosionRadius: 78, explosionDamage: 20 } },
    { noun: 'Seedsower', category: 'ranged', shape: 'dandelion', description: 'Scatters fast wind seeds that pierce through packs.', stats: { damage: 9, durability: 17, reload: 1.8, knockback: 7, radius: 12, projectileSpeed: 480, projectileLife: 1.3, pierce: 2 } },
    { noun: 'Silkroot', category: 'control', shape: 'web', description: 'Shoots sticky silk traps that heavily slow anything crossing them.', stats: { damage: 2, durability: 16, reload: 2.2, knockback: 2, radius: 12, trapRadius: 62, trapLife: 6, trapSlow: 0.62 } },
    { noun: 'Sporebomb', category: 'control', shape: 'pollen', description: 'Drops lingering spore clouds behind you that damage on touch.', stats: { damage: 5, durability: 18, reload: 1.9, knockback: 2, radius: 12, cloudRadius: 46, cloudLife: 4.5, cloudInterval: 0.3 } },
    { noun: 'Aegisbloom', category: 'defense', shape: 'shell', description: 'Grows a rechargeable overshield shell around your flower.', stats: { damage: 3, durability: 28, reload: 1.8, knockback: 6, radius: 15, shield: 22, shieldRecharge: 5 } },
    { noun: 'Mendingrose', category: 'support', shape: 'rose', description: 'Absorbs after a short delay and restores a burst of health.', stats: { damage: 0, durability: 18, reload: 5.5, knockback: 0, radius: 13, heal: 28, absorbDelay: 1.1 } },
    { noun: 'Lifebloom', category: 'support', shape: 'leaf', description: 'Passively regenerates health and strengthens other healing.', stats: { damage: 1, durability: 20, reload: 1.6, knockback: 1, radius: 13, regen: 2.2, healingMultiplier: 0.15 } },
    { noun: 'Radiantcore', category: 'elemental', shape: 'uranium', description: 'A humming core that radiates damage to everything nearby.', stats: { damage: 2, durability: 22, reload: 2.2, knockback: 0, radius: 15, auraRadius: 125, radiation: 10 } },
    { noun: 'Honeytrap', category: 'control', shape: 'honey', description: 'A sweet aura slows chasers and draws XP gems to you.', stats: { damage: 2, durability: 21, reload: 2, knockback: 2, radius: 14, auraRadius: 190, mobSlow: 0.28, xpPull: 230 } },
    { noun: 'Nestegg', category: 'summon', shape: 'egg', description: 'Hatches a loyal minion that hunts creatures beside you.', stats: { damage: 6, durability: 20, reload: 2.4, knockback: 8, radius: 13, summon: 'beetle', summonCount: 1, summonDamage: 13, summonHp: 58 } },
    { noun: 'Wispjar', category: 'summon', shape: 'antEgg', description: 'Releases three soldier wisps that swarm your targets.', stats: { damage: 4, durability: 19, reload: 2.2, knockback: 5, radius: 12, summon: 'ant', summonCount: 3, summonDamage: 7, summonHp: 34 } },
    { noun: 'Dashpetal', category: 'utility', shape: 'bubble', description: 'Pops on Defense to dash you forward in a burst of speed.', stats: { damage: 0, durability: 15, reload: 2.8, knockback: 0, radius: 12, dashSpeed: 660, dashTime: 0.16 } },
    { noun: 'Gravorb', category: 'control', shape: 'void', description: 'On impact it opens a gravity well that drags small mobs together.', stats: { damage: 6, durability: 21, reload: 2.3, knockback: 4, radius: 14, gravityRadius: 100, gravityForce: 260, gravityDuration: 1.6 } },
    { noun: 'Twinring', category: 'utility', shape: 'yinyang', description: 'Spins your whole ring faster and widens your loot magnet.', stats: { damage: 1, durability: 18, reload: 1.6, knockback: 1, radius: 12, orbitSpeedMultiplier: 0.3, pickupMultiplier: 0.8, fovMultiplier: 0.08 } },
    { noun: 'Caltrop', category: 'melee', shape: 'saw', description: 'A spiked star that punches through armor on every hit.', stats: { damage: 12, durability: 19, reload: 1.5, knockback: 6, radius: 13, armorPierce: 0.35 } },
    { noun: 'Venomspitter', category: 'ranged', shape: 'stinger', description: 'Spits fast venom darts that poison whatever they pierce.', stats: { damage: 9, durability: 17, reload: 1.4, knockback: 5, radius: 12, projectileSpeed: 470, projectileLife: 1.15, pierce: 1, poison: 6, poisonDuration: 3 } },
    { noun: 'Frostnova', category: 'control', shape: 'frost', description: 'Bursts a chilling shockwave on impact that shoves packs back.', stats: { damage: 7, durability: 21, reload: 2.1, knockback: 10, radius: 14, chill: 0.3, chillDuration: 2.5, shockRadius: 92, shockKnockback: 46 } },
    { noun: 'Soulleech', category: 'melee', shape: 'fang', description: 'A hungry fang that drains life from everything it touches.', stats: { damage: 10, durability: 17, reload: 1.5, knockback: 7, radius: 13, lifesteal: 0.22 } },
    { noun: 'Thornspray', category: 'ranged', shape: 'cactus', description: 'Sprays five thorn needles in a fan with every attack.', stats: { damage: 5, durability: 18, reload: 1.2, knockback: 3, radius: 12, projectileSpeed: 510, projectileLife: 0.85, projectileCount: 5, thorns: 4 } },
    { noun: 'Thornstar', category: 'melee', shape: 'saw', description: 'A finely serrated bloom that bites through armor.', stats: { damage: 15, durability: 20, reload: 1.55, knockback: 9, radius: 14, armorPierce: 0.25 } },
    { noun: 'Sporeveil', category: 'control', shape: 'pollen', description: 'Sheds a drifting spore cloud that lingers around the fight.', stats: { damage: 4, durability: 18, reload: 1.8, knockback: 2, radius: 12, cloudRadius: 52, cloudLife: 4.2, cloudInterval: 0.35 } },
    { noun: 'Bloomshield', category: 'defense', shape: 'shell', description: 'A layered petal that steadily rebuilds your overshield.', stats: { damage: 4, durability: 30, reload: 2, knockback: 5, radius: 15, shield: 18, shieldRecharge: 4 } },
    { noun: 'Cometseed', category: 'ranged', shape: 'missile', description: 'Launches a bright seed that bursts on impact.', stats: { damage: 10, durability: 18, reload: 1.9, knockback: 6, radius: 12, projectileSpeed: 500, projectileLife: 1.2, explosionRadius: 52, explosionDamage: 12 } },
    { noun: 'Sunbell', category: 'support', shape: 'dahlia', description: 'A warm, sunlit bloom that restores a little health over time.', stats: { damage: 1, durability: 20, reload: 2, knockback: 1, radius: 13, regen: 2.5, healingMultiplier: 0.1 } }
  ];

  // Preserve the original biome-tint families for existing saves, but retire
  // them from new discoveries and drops. Their IDs remain resolvable so no
  // account loses a petal during the collection redesign.
  const LEGACY_EXTRA_PETAL_PREFIXES = [
    { name: 'Ember', color: '#ff9d3d', accent: '#c92f1d', biome: 'volcano' },
    { name: 'Frost', color: '#bdefff', accent: '#4d88c7', biome: 'tundra' },
    { name: 'Void', color: '#5b3a99', accent: '#c76dff', biome: 'void' },
    { name: 'Solar', color: '#ffe65d', accent: '#d98a1f', biome: 'desert' },
    { name: 'Lunar', color: '#c9d4ff', accent: '#5a6fd6', biome: 'crystal' },
    { name: 'Thorn', color: '#69c95d', accent: '#2c6e2f', biome: 'jungle' },
    { name: 'Crystal', color: '#7ff2d8', accent: '#1f8a74', biome: 'crystal' },
    { name: 'Storm', color: '#fff58a', accent: '#3d4fd6', biome: 'ocean' },
    { name: 'Tide', color: '#6fd3e7', accent: '#1f6f9a', biome: 'ocean' },
    { name: 'Grove', color: '#a8d86b', accent: '#4a7a2e', biome: 'meadow' }
  ];

  const LEGACY_EXTRA_PETALS = Object.freeze(EXTRA_PETAL_ARCHETYPES.flatMap((archetype, archetypeIndex) =>
    LEGACY_EXTRA_PETAL_PREFIXES.map((prefix, variantIndex) => {
      const growth = 1 + variantIndex * 0.06 + archetypeIndex * 0.012;
      const stats = {};
      for (const [key, value] of Object.entries(archetype.stats)) {
        if (key === 'damage' || key === 'durability' || archetype.category === 'summon' && key.indexOf('summon') === 0) stats[key] = Math.round(value * growth * 10) / 10;
        else stats[key] = value;
      }
      if (archetype.noun === 'Nestegg' && variantIndex % 2 === 1) { stats.summon = 'tornado'; stats.summonDamage = 7; stats.summonHp = 48; }
      if (stats.damage === 0 && archetype.noun === 'Dashpetal') stats.dashSpeed = 620 + variantIndex * 18;
      return {
        id: (prefix.name + archetype.noun).toLowerCase().replace(/[^a-z0-9]/g, ''),
        name: prefix.name + ' ' + archetype.noun,
        category: archetype.category,
        biome: prefix.biome,
        description: prefix.name + ' legacy variant. ' + archetype.description,
        stats,
        visual: { shape: archetype.shape, color: prefix.color, accent: prefix.accent, size: 0.92 + (variantIndex % 4) * 0.06 },
        legacy: true
      };
    })
  ));

  // Thirty established mechanic families are recombined with ten gameplay
  // imprints. Each combination adds a combat/passive behavior and a matching
  // vector motif; these are not palette-only biome copies.
  const PETAL_IMPRINTS = Object.freeze([
    { id: 'cinder', title: 'Cinderbound', biome: 'volcano', color: '#ff9d3d', accent: '#792d1b', motif: 'flame', description: 'ignites targets with lingering burn.' , stats: { burn: 4, burnDuration: 2.8 }, effects: [{ type: 'burn' }] },
    { id: 'venom', title: 'Venommarked', biome: 'jungle', color: '#a4db58', accent: '#315b28', motif: 'venom', description: 'injects a stacking poison sting.', stats: { poison: 3.5, poisonDuration: 3 }, effects: [{ type: 'poison' }] },
    { id: 'rime', title: 'Rimeforged', biome: 'tundra', color: '#bdefff', accent: '#3978a7', motif: 'rime', description: 'chills targets and slows their advance.', stats: { chill: 0.22, chillDuration: 2.6 }, effects: [{ type: 'chill' }] },
    { id: 'sunder', title: 'Sundered', biome: 'desert', color: '#e8c879', accent: '#75502d', motif: 'sunder', description: 'splits armor with every clean strike.', stats: { armorPierce: 0.16, armorShred: 0.18, shredDuration: 2.7 }, effects: [{ type: 'shred' }] },
    { id: 'siphon', title: 'Soul-sipping', biome: 'void', color: '#ae83e8', accent: '#39255b', motif: 'siphon', description: 'returns a fraction of its damage as health.', stats: { lifesteal: 0.11 }, effects: [{ type: 'lifesteal' }] },
    { id: 'storm', title: 'Stormlinked', biome: 'ocean', color: '#75e9ef', accent: '#245b9a', motif: 'storm', description: 'arcs a short chain of electricity through nearby foes.', stats: { chainCount: 2, chainRange: 105, chainFalloff: 0.68 }, effects: [{ type: 'chain' }] },
    { id: 'rupture', title: 'Rupturing', biome: 'nether', color: '#ff7955', accent: '#68201a', motif: 'rupture', description: 'bursts on impact for compact area damage.', stats: { explosionRadius: 42, explosionDamage: 7, imprintRupture: true }, effects: [{ type: 'rupture' }] },
    { id: 'gravity', title: 'Gravitic', biome: 'void', color: '#7252a9', accent: '#d5a5ff', motif: 'gravity', description: 'briefly tugs nearby creatures toward its impact.', stats: { gravityRadius: 72, gravityForce: 115, gravityDuration: 0.85 }, effects: [{ type: 'gravity' }] },
    { id: 'aegis', title: 'Aegis-bound', biome: 'crystal', color: '#a8ffe8', accent: '#327d77', motif: 'aegis', description: 'replenishes a small amount of your shield on contact.', stats: { shield: 7, shieldRecharge: 1.4, shieldOnHit: 2.2 }, effects: [{ type: 'aegis' }] },
    { id: 'quickstep', title: 'Quickstep', biome: 'sky', color: '#fff0a1', accent: '#648ed3', motif: 'quickstep', description: 'adds a short directional surge after a successful hit.', stats: { moveSpeedBonus: 0.035, hitDash: 78 }, effects: [{ type: 'quickstep' }] }
  ]);

  const EXTRA_PETALS = Object.freeze(EXTRA_PETAL_ARCHETYPES.flatMap((archetype, archetypeIndex) =>
    PETAL_IMPRINTS.map((imprint, imprintIndex) => {
      const biome = BIOME_LIST[(archetypeIndex * 7 + imprintIndex * 5) % BIOME_LIST.length];
      const stats = { ...archetype.stats };
      if (stats.damage <= 0) stats.damage = 2;
      const effectScale = 0.9 + (archetypeIndex % 5) * 0.05;
      for (const [key, value] of Object.entries(imprint.stats)) {
        const scaled = typeof value === 'number' ? Math.round(value * effectScale * 100) / 100 : value;
        if (key === 'damage' || key === 'durability' || key === 'knockback') stats[key] = Math.round(((stats[key] || 0) + scaled) * 100) / 100;
        else stats[key] = typeof scaled === 'number' && typeof stats[key] === 'number' ? stats[key] + scaled : scaled;
      }
      const ability = stats.projectileSpeed ? 'projectile' : stats.trapRadius ? 'trap' : stats.cloudRadius ? 'cloud' : null;
      return {
        id: 'sigil-' + imprint.id + '-' + archetype.noun.toLowerCase().replace(/[^a-z0-9]/g, ''),
        name: imprint.title + ' ' + archetype.noun,
        category: archetype.category,
        biome: biome.id,
        description: archetype.description + ' ' + imprint.description,
        stats,
        effects: imprint.effects,
        ability,
        visual: {
          shape: archetype.shape,
          color: imprint.color,
          accent: imprint.accent,
          motif: imprint.motif,
          size: 0.94 + (archetypeIndex % 4) * 0.04 + (imprintIndex % 3) * 0.02
        }
      };
    })
  ));

  const ALL_PETALS = Object.freeze(PETALS.concat(EXTRA_PETALS));
  const ALL_PETAL_DEFS = Object.freeze(ALL_PETALS.concat(LEGACY_EXTRA_PETALS));
  const PETAL_BY_ID = Object.freeze(ALL_PETAL_DEFS.reduce((out, petal) => { out[petal.id] = petal; return out; }, {}));

  // Values that grow with rarity in addition to raw damage and durability.
  const SUPPORT_SCALE_KEYS = Object.freeze(new Set([
    'heal', 'shield', 'regen', 'maxHp', 'thorns', 'explosionDamage', 'chainDamage',
    'poison', 'burn', 'chill', 'radiation', 'summonDamage', 'summonHp', 'beamDamage'
  ]));

  // Include retired IDs in the cache so old saved equipment remains functional.
  const petalIndexById = new Map(ALL_PETAL_DEFS.map((petal, index) => [petal.id, index]));
  const petalStatsSlots = ALL_PETAL_DEFS.map(() => new Array(8).fill(null));

  function computePetalStats(petal, rarityIndex) {
    const rarity = getRarity(rarityIndex);
    const power = rarity.multiplier;
    const supportPower = Math.pow(1.72, rarityIndex);
    const stats = {};
    for (const [key, value] of Object.entries(petal.stats)) {
      if (key === 'damage' || key === 'durability') stats[key] = value * power;
      else if (SUPPORT_SCALE_KEYS.has(key)) stats[key] = value * supportPower;
      else stats[key] = value;
    }
    stats.reload = Math.max(0.25, petal.stats.reload / (1 + rarityIndex * 0.035));
    stats.radius = petal.stats.radius * (1 + rarityIndex * 0.018);
    return {
      petalId: petal.id,
      name: petal.name,
      category: petal.category,
      description: petal.description,
      effects: petal.effects || [],
      ability: petal.ability || null,
      rarityIndex,
      rarity,
      stats
    };
  }

  function getPetalStats(petalId, rarityIndex) {
    const index = petalIndexById.get(petalId);
    if (index === undefined) return null;
    const r = rarityIndex | 0;
    if (r < 0 || r > 7) return computePetalStats(PETAL_BY_ID[petalId], rarityIndex);
    const slots = petalStatsSlots[index];
    let result = slots[r];
    if (!result) {
      result = computePetalStats(PETAL_BY_ID[petalId], r);
      slots[r] = result;
    }
    return result;
  }

  const MOBS = Object.freeze([
    {
      id: 'ladybug', name: 'Ladybug', biome: 'garden', behavior: 'wander', tier: 1,
      stats: { hp: 34, damage: 6, speed: 66, radius: 16, xp: 8, armor: 0 },
      visual: { shape: 'ladybug', color: '#df3f3f', accent: '#171717', size: 1 },
      drops: ['rose', 'leaf', 'dahlia', 'lentil'], boss: false,
      description: 'A passive wanderer carrying healing petals.'
    },
    {
      id: 'bee', name: 'Bee', biome: 'garden', behavior: 'neutralFlyer', tier: 1,
      stats: { hp: 28, damage: 10, speed: 145, radius: 13, xp: 10, armor: 0 },
      visual: { shape: 'bee', color: '#f4c53d', accent: '#2c2517', size: 1 },
      drops: ['stinger', 'wing', 'honey', 'lentil'], boss: false,
      description: 'Fast and neutral until provoked, then chases with burst damage.'
    },
    {
      id: 'workerAnt', name: 'Worker Ant', biome: 'garden', behavior: 'antSwarm', tier: 1,
      stats: { hp: 22, damage: 5, speed: 88, radius: 12, xp: 6, armor: 0 },
      visual: { shape: 'ant', color: '#8a4a2f', accent: '#2d1b12', size: 0.88 },
      drops: ['antEgg', 'basic', 'root'], boss: false,
      description: 'A weak melee swarmer that travels in coordinated groups.'
    },
    {
      id: 'soldierAnt', name: 'Soldier Ant', biome: 'garden', behavior: 'soldierAnt', tier: 2,
      stats: { hp: 58, damage: 11, speed: 99, radius: 16, xp: 14, armor: 4 },
      visual: { shape: 'ant', color: '#d2a144', accent: '#3d2412', size: 1.05 },
      drops: ['pincer', 'antEgg', 'fang'], boss: false,
      description: 'Aggressive yellow-brown ant with higher health and bite damage.'
    },
    {
      id: 'queenAnt', name: 'Queen Ant', biome: 'garden', behavior: 'queenAnt', tier: 4,
      stats: { hp: 420, damage: 18, speed: 56, radius: 34, xp: 100, armor: 12 },
      visual: { shape: 'queenAnt', color: '#b56d3d', accent: '#f1cc68', size: 1.4 },
      drops: ['antEgg', 'shell', 'cactus', 'honey'], boss: true, spawnAdds: ['workerAnt', 'soldierAnt'],
      description: 'A large broodmother miniboss that periodically spawns ants.'
    },
    {
      id: 'bumblebee', name: 'Bumblebee', biome: 'garden', behavior: 'bumblebee', tier: 2,
      stats: { hp: 72, damage: 9, speed: 75, radius: 20, xp: 17, armor: 2 },
      visual: { shape: 'bee', color: '#e9b949', accent: '#3a2b13', size: 1.35 },
      drops: ['pollen', 'honey', 'wing'], boss: false, ranged: true,
      description: 'A bulky fuzzy bee that fires slow pollen clouds.'
    },
    {
      id: 'hornet', name: 'Hornet', biome: 'garden', behavior: 'hornet', tier: 2,
      stats: { hp: 48, damage: 14, speed: 170, radius: 15, xp: 18, armor: 1 },
      visual: { shape: 'hornet', color: '#d88326', accent: '#21170d', size: 1.05 },
      drops: ['stinger', 'missile', 'wing'], boss: false, ranged: true,
      description: 'A fast hostile predator that fires high-velocity stingers.'
    },
    {
      id: 'gardenCentipede', name: 'Garden Centipede', biome: 'garden', behavior: 'centipede', tier: 3,
      stats: { hp: 95, damage: 10, speed: 92, radius: 18, xp: 22, armor: 3 },
      visual: { shape: 'centipede', color: '#a15b32', accent: '#e3b25f', size: 1 },
      drops: ['bone', 'pincer', 'sawblade'], boss: true, segmented: true, segmentCount: 7, segmentSpacing: 22,
      description: 'A multi-segmented chain; every segment has its own health and a destroyed middle splits the chain.'
    },
    {
      id: 'boulder', name: 'Boulder', biome: 'garden', behavior: 'boulder', tier: 2,
      stats: { hp: 280, damage: 16, speed: 0, radius: 37, xp: 24, armor: 20 },
      visual: { shape: 'boulder', color: '#77776d', accent: '#393a35', size: 1.3 },
      drops: ['rock', 'salt', 'bur'], boss: false,
      description: 'A stationary rock obstacle with massive health and contact damage.'
    },
    {
      id: 'dandelionPlant', name: 'Dandelion Plant', biome: 'garden', behavior: 'plantShooter', tier: 1,
      stats: { hp: 46, damage: 7, speed: 0, radius: 17, xp: 11, armor: 0 },
      visual: { shape: 'plant', color: '#7fbd52', accent: '#f0e39a', size: 1 },
      drops: ['dandelion', 'leaf', 'pollen'], boss: false, ranged: true,
      description: 'A stationary flower that launches floating wind seeds when players approach.'
    },
    {
      id: 'beetle', name: 'Beetle', biome: 'desert', behavior: 'charger', tier: 2,
      stats: { hp: 92, damage: 13, speed: 94, radius: 20, xp: 18, armor: 14 },
      visual: { shape: 'beetle', color: '#4d305f', accent: '#17111d', size: 1.15 },
      drops: ['rock', 'bur', 'shell'], boss: false,
      description: 'A heavily armored insect that charges directly at nearby players.'
    },
    {
      id: 'scorpion', name: 'Scorpion', biome: 'desert', behavior: 'scorpion', tier: 2,
      stats: { hp: 76, damage: 12, speed: 80, radius: 19, xp: 19, armor: 7 },
      visual: { shape: 'scorpion', color: '#a66e35', accent: '#4b2b12', size: 1.1 },
      drops: ['stinger', 'iris', 'pincer'], boss: false, ranged: true,
      description: 'An aggressive desert predator that fires poison-tipped stingers.'
    },
    {
      id: 'cactusMob', name: 'Cactus', biome: 'desert', behavior: 'cactusMob', tier: 2,
      stats: { hp: 190, damage: 20, speed: 0, radius: 24, xp: 20, armor: 12 },
      visual: { shape: 'cactus', color: '#4b924e', accent: '#d8e58e', size: 1.2 },
      drops: ['cactus', 'bur', 'sponge'], boss: false,
      description: 'A stationary, spiky desert hazard with high contact damage.'
    },
    {
      id: 'sandstorm', name: 'Sandstorm', biome: 'desert', behavior: 'sandstorm', tier: 3,
      stats: { hp: 110, damage: 8, speed: 125, radius: 27, xp: 24, armor: 2 },
      visual: { shape: 'tornado', color: '#d8ba72', accent: '#8f6f3a', size: 1.3 },
      drops: ['sand', 'stick', 'web'], boss: false,
      description: 'An erratic whirlwind that pulls players inward and hits repeatedly.'
    },
    {
      id: 'fireAnt', name: 'Fire Ant', biome: 'desert', behavior: 'fireAnt', tier: 2,
      stats: { hp: 44, damage: 10, speed: 137, radius: 13, xp: 14, armor: 1 },
      visual: { shape: 'ant', color: '#ce2f22', accent: '#3a0b08', size: 0.95 },
      drops: ['ember', 'fang', 'antEgg'], boss: false,
      description: 'A fast crimson ant whose bites inflict burning damage.'
    },
    {
      id: 'shinyLadybug', name: 'Shiny Ladybug', biome: 'desert', behavior: 'shinyLadybug', tier: 3,
      stats: { hp: 160, damage: 15, speed: 78, radius: 23, xp: 42, armor: 10 },
      visual: { shape: 'ladybug', color: '#e9bd35', accent: '#5c4717', size: 1.35, glow: true },
      drops: ['card', 'compass', 'starfish'], boss: false, lucky: true,
      description: 'A rare golden-spotted ladybug with high health and boosted rare drops.'
    },
    {
      id: 'desertCentipede', name: 'Desert Centipede', biome: 'desert', behavior: 'centipedeFast', tier: 4,
      stats: { hp: 125, damage: 14, speed: 150, radius: 18, xp: 35, armor: 5 },
      visual: { shape: 'centipede', color: '#c49b51', accent: '#6d4b21', size: 1.1 },
      drops: ['sand', 'bone', 'missile'], boss: true, segmented: true, segmentCount: 9, segmentSpacing: 23,
      description: 'A high-speed, multi-segmented boss that weaves unpredictably across the dunes.'
    },
    {
      id: 'tumbleweed', name: 'Tumbleweed', biome: 'desert', behavior: 'tumbleweed', tier: 2,
      stats: { hp: 55, damage: 9, speed: 150, radius: 18, xp: 13, armor: 0 },
      visual: { shape: 'tumbleweed', color: '#b09055', accent: '#594526', size: 1.1 },
      drops: ['stick', 'root', 'bur'], boss: false,
      description: 'Bounces along the wind, knocking players back on collision.'
    },
    {
      id: 'locust', name: 'Locust', biome: 'desert', behavior: 'locust', tier: 2,
      stats: { hp: 50, damage: 12, speed: 88, radius: 15, xp: 14, armor: 2 },
      visual: { shape: 'locust', color: '#8a8b3b', accent: '#303016', size: 1 },
      drops: ['wing', 'pea', 'faster'], boss: false,
      description: 'An erratic insect that pauses before lunging in high-speed dashes.'
    },
    {
      id: 'scarab', name: 'Scarab', biome: 'desert', behavior: 'scarab', tier: 3,
      stats: { hp: 145, damage: 15, speed: 72, radius: 22, xp: 32, armor: 25 },
      visual: { shape: 'scarab', color: '#d4a633', accent: '#40525e', size: 1.2 },
      drops: ['bone', 'shell', 'cactus'], boss: false,
      description: 'A golden-armored beetle that deflects frontal projectiles.'
    },
    {
      id: 'wasp', name: 'Wasp', biome: 'jungle', behavior: 'wasp', tier: 2,
      stats: { hp: 62, damage: 11, speed: 155, radius: 15, xp: 19, armor: 2 },
      visual: { shape: 'wasp', color: '#d7a62e', accent: '#20150a', size: 1.05 },
      drops: ['stinger', 'web', 'wing'], boss: false, ranged: true,
      description: 'A hostile flyer that fires rapid three-shot needle bursts.'
    },
    {
      id: 'mantis', name: 'Mantis', biome: 'jungle', behavior: 'mantis', tier: 3,
      stats: { hp: 105, damage: 21, speed: 82, radius: 24, xp: 28, armor: 6 },
      visual: { shape: 'mantis', color: '#5f9b46', accent: '#b8d270', size: 1.25 },
      drops: ['claw', 'sawblade', 'fang'], boss: false,
      description: 'A camouflaged ambush predator that slashes rapidly once a player nears.'
    },
    {
      id: 'leafbug', name: 'Leafbug', biome: 'jungle', behavior: 'leafbug', tier: 2,
      stats: { hp: 86, damage: 8, speed: 60, radius: 18, xp: 18, armor: 30 },
      visual: { shape: 'leafbug', color: '#6ba84e', accent: '#9bc86b', size: 1.1 },
      drops: ['leaf', 'basil', 'root'], boss: false,
      description: 'An armored green insect with high flat armor against rapid low-damage petals.'
    },
    {
      id: 'jungleBush', name: 'Jungle Bush', biome: 'jungle', behavior: 'bush', tier: 2,
      stats: { hp: 150, damage: 13, speed: 0, radius: 28, xp: 20, armor: 8 },
      visual: { shape: 'bush', color: '#285c35', accent: '#5a9a4d', size: 1.2 },
      drops: ['leaf', 'honey', 'bur'], boss: false, conceals: ['fly', 'mosquito'],
      description: 'A dense shrub concealng smaller ambush bugs inside.'
    },
    {
      id: 'firefly', name: 'Firefly', biome: 'jungle', behavior: 'firefly', tier: 2,
      stats: { hp: 46, damage: 9, speed: 104, radius: 14, xp: 17, armor: 1 },
      visual: { shape: 'firefly', color: '#d9f26a', accent: '#63d6df', size: 1, glow: true },
      drops: ['lightning', 'laser', 'antennae'], boss: false,
      description: 'A glowing night-bug that releases radial electric pulses when damaged.'
    },
    {
      id: 'termite', name: 'Termite', biome: 'jungle', behavior: 'termite', tier: 2,
      stats: { hp: 54, damage: 8, speed: 95, radius: 13, xp: 14, armor: 2 },
      visual: { shape: 'termite', color: '#caa77a', accent: '#4a2f1b', size: 0.95 },
      drops: ['sawblade', 'bur', 'rock'], boss: false, petalDamageMultiplier: 2,
      description: 'A swarming pest that deals double durability damage to your petals.'
    },
    {
      id: 'jungleSpider', name: 'Jungle Spider', biome: 'jungle', behavior: 'spider', tier: 3,
      stats: { hp: 88, damage: 13, speed: 88, radius: 21, xp: 23, armor: 4 },
      visual: { shape: 'spider', color: '#3c3a31', accent: '#d8c26c', size: 1.15 },
      drops: ['web', 'fang', 'iris'], boss: false, ranged: true,
      description: 'A web-spinning arachnid that lays slowing silk traps around players.'
    },
    {
      id: 'mosquito', name: 'Mosquito', biome: 'jungle', behavior: 'mosquito', tier: 2,
      stats: { hp: 37, damage: 9, speed: 182, radius: 12, xp: 15, armor: 0 },
      visual: { shape: 'mosquito', color: '#7b665c', accent: '#c13b4d', size: 0.9 },
      drops: ['fang', 'sponge', 'wing'], boss: false, lifesteal: 0.5,
      description: 'An agile bloodsucker that heals for half the damage it deals.'
    },
    {
      id: 'vineWhip', name: 'Vine Whip', biome: 'jungle', behavior: 'vineWhip', tier: 3,
      stats: { hp: 170, damage: 17, speed: 0, radius: 23, xp: 26, armor: 8 },
      visual: { shape: 'vine', color: '#3f7f3c', accent: '#8fc45d', size: 1.2 },
      drops: ['root', 'stick', 'pincer'], boss: false,
      description: 'A rooted jungle plant swinging a long, rotating thorny vine arm.'
    },
    {
      id: 'goliathBeetle', name: 'Goliath Beetle', biome: 'jungle', behavior: 'goliath', tier: 4,
      stats: { hp: 520, damage: 28, speed: 66, radius: 42, xp: 120, armor: 24 },
      visual: { shape: 'goliath', color: '#3f3326', accent: '#d5b66c', size: 1.6 },
      drops: ['heavy', 'shell', 'rock', 'bone'], boss: true,
      description: 'A massive horned jungle tank with enormous health and heavy knockback.'
    },
    {
      id: 'crab', name: 'Crab', biome: 'ocean', behavior: 'crab', tier: 2,
      stats: { hp: 82, damage: 12, speed: 112, radius: 20, xp: 19, armor: 16 },
      visual: { shape: 'crab', color: '#d65c42', accent: '#5e2018', size: 1.1 },
      drops: ['pincer', 'shell', 'salt'], boss: false,
      description: 'An armored red crustacean that strafes sideways at high speed to ram players.'
    },
    {
      id: 'jellyfish', name: 'Jellyfish', biome: 'ocean', behavior: 'jellyfish', tier: 2,
      stats: { hp: 58, damage: 11, speed: 52, radius: 19, xp: 18, armor: 0 },
      visual: { shape: 'jellyfish', color: '#c79cf2', accent: '#6f46a1', size: 1.1, glow: true },
      drops: ['jelly', 'lotus', 'lightning'], boss: false, ranged: true,
      description: 'A translucent drifter that periodically emits an electric shock ring.'
    },
    {
      id: 'electricEel', name: 'Rift Eel', biome: 'ocean', behavior: 'jellyfish', tier: 4,
      stats: { hp: 188, damage: 22, speed: 126, radius: 24, xp: 68, armor: 7 },
      visual: { shape: 'leech', color: '#347f9b', accent: '#a8fff3', size: 1.3, glow: true },
      drops: ['lightning', 'shell', 'jelly', 'salt'], boss: false, ranged: true,
      description: 'A shell-zone eel that coils through the reefs and releases a charged shock ring.'
    },
    {
      id: 'starfishMob', name: 'Starfish', biome: 'ocean', behavior: 'starfishMob', tier: 2,
      stats: { hp: 90, damage: 9, speed: 42, radius: 18, xp: 18, armor: 4, regen: 12 },
      visual: { shape: 'starfish', color: '#e77b68', accent: '#ffbe7f', size: 1.05 },
      drops: ['starfish', 'shell', 'coral'], boss: false,
      description: 'A spiky sea creature that regenerates rapidly unless burst down.'
    },
    {
      id: 'bubbleMob', name: 'Bubble', biome: 'ocean', behavior: 'bubbleMob', tier: 1,
      stats: { hp: 18, damage: 0, speed: 34, radius: 13, xp: 5, armor: 0 },
      visual: { shape: 'bubble', color: '#b3efff', accent: '#82d4ec', size: 0.9 },
      drops: ['bubble', 'antennae', 'wing'], boss: false,
      description: 'A passive floating air pocket that pops easily for XP and Bubble petals.'
    },
    {
      id: 'seaSponge', name: 'Sea Sponge', biome: 'ocean', behavior: 'spongeMob', tier: 2,
      stats: { hp: 140, damage: 7, speed: 0, radius: 24, xp: 21, armor: 6 },
      visual: { shape: 'sponge', color: '#e4c757', accent: '#6d5c1b', size: 1.15 },
      drops: ['sponge', 'lotus', 'basil'], boss: false,
      description: 'A stationary porous organism that absorbs projectile hits.'
    },
    {
      id: 'clam', name: 'Clam', biome: 'ocean', behavior: 'clam', tier: 2,
      stats: { hp: 120, damage: 14, speed: 0, radius: 23, xp: 20, armor: 18 },
      visual: { shape: 'clam', color: '#d6c9bc', accent: '#827b80', size: 1.1 },
      drops: ['shell', 'lotus', 'salt'], boss: false,
      description: 'Alternates between open and closed states, invulnerable while shut.'
    },
    {
      id: 'leech', name: 'Leech', biome: 'ocean', behavior: 'leech', tier: 2,
      stats: { hp: 49, damage: 6, speed: 132, radius: 13, xp: 14, armor: 0 },
      visual: { shape: 'leech', color: '#5f7b46', accent: '#2b3b21', size: 0.95 },
      drops: ['fang', 'sponge', 'root'], boss: false,
      description: 'A fast swimmer that latches onto players for continuous drain damage.'
    },
    {
      id: 'pufferfish', name: 'Pufferfish', biome: 'ocean', behavior: 'pufferfish', tier: 3,
      stats: { hp: 85, damage: 15, speed: 66, radius: 18, xp: 25, armor: 3 },
      visual: { shape: 'pufferfish', color: '#d9b64f', accent: '#4c3518', size: 1.05 },
      drops: ['cactus', 'jelly', 'salt'], boss: false,
      description: 'Expands to 2.5x radius with lethal spikes for four seconds after taking damage.'
    },
    {
      id: 'seaUrchin', name: 'Sea Urchin', biome: 'ocean', behavior: 'urchin', tier: 3,
      stats: { hp: 130, damage: 11, speed: 0, radius: 21, xp: 24, armor: 10 },
      visual: { shape: 'urchin', color: '#4a345f', accent: '#c273e0', size: 1.1 },
      drops: ['stinger', 'salt', 'jelly'], boss: false, ranged: true,
      description: 'A stationary spiked sphere that fires spines in eight directions when struck.'
    },
    {
      id: 'leviathan', name: 'Leviathan', biome: 'ocean', behavior: 'leviathan', tier: 5,
      stats: { hp: 950, damage: 34, speed: 54, radius: 55, xp: 260, armor: 28 },
      visual: { shape: 'leviathan', color: '#2f6478', accent: '#7bd2cf', size: 1.9 },
      drops: ['shell', 'lotus', 'bubble', 'starfish'], boss: true,
      description: 'A colossal ocean boss with sweeping tentacles that slam the water.'
    },
    {
      id: 'cockroach', name: 'Cockroach', biome: 'sewers', behavior: 'cockroach', tier: 2,
      stats: { hp: 54, damage: 8, speed: 135, radius: 14, xp: 14, armor: 4 },
      visual: { shape: 'roach', color: '#76513c', accent: '#2c1c14', size: 1 },
      drops: ['basic', 'root', 'bur'], boss: false,
      description: 'A hyper-fast, erratic bug that flees at double speed below 30% health.'
    },
    {
      id: 'fly', name: 'Fly', biome: 'sewers', behavior: 'fly', tier: 1,
      stats: { hp: 17, damage: 4, speed: 190, radius: 10, xp: 5, armor: 0 },
      visual: { shape: 'fly', color: '#42464a', accent: '#b93d3d', size: 0.8 },
      drops: ['wing', 'antennae', 'faster'], boss: false,
      description: 'A tiny buzzing pest with erratic movement, difficult to hit.'
    },
    {
      id: 'sewerSpider', name: 'Sewer Spider', biome: 'sewers', behavior: 'sewerSpider', tier: 3,
      stats: { hp: 96, damage: 14, speed: 92, radius: 22, xp: 24, armor: 5 },
      visual: { shape: 'spider', color: '#332c33', accent: '#9e6a3d', size: 1.1 },
      drops: ['web', 'fang', 'iris'], boss: false, spawnOnDeath: 'spiderling', spawnOnDeathCount: 4,
      description: 'A large venomous spider that bursts into four tiny spiderlings when slain.'
    },
    {
      id: 'moth', name: 'Moth', biome: 'sewers', behavior: 'moth', tier: 2,
      stats: { hp: 44, damage: 5, speed: 92, radius: 17, xp: 15, armor: 0 },
      visual: { shape: 'moth', color: '#c9b9a6', accent: '#786658', size: 1.05 },
      drops: ['wing', 'antennae', 'card'], boss: false,
      description: 'Flutters toward glowing petals and drops Wing and Antennae petals.'
    },
    {
      id: 'silverfish', name: 'Silverfish', biome: 'sewers', behavior: 'silverfish', tier: 2,
      stats: { hp: 41, damage: 7, speed: 168, radius: 12, xp: 12, armor: 0 },
      visual: { shape: 'silverfish', color: '#b8c2c8', accent: '#5c676d', size: 0.9 },
      drops: ['faster', 'yinyang', 'sawblade'], boss: false,
      description: 'A fast, slender tunnel insect that weaves smoothly between orbiting petals.'
    },
    {
      id: 'toxicSlime', name: 'Toxic Slime', biome: 'sewers', behavior: 'slime', tier: 2,
      stats: { hp: 74, damage: 9, speed: 48, radius: 21, xp: 15, armor: 0 },
      visual: { shape: 'slime', color: '#72c94a', accent: '#315c20', size: 1.1 },
      drops: ['lotus', 'iris', 'sponge'], boss: false, splits: true,
      description: 'A gelatinous blob that splits into two medium slimes, then four minis, when killed.'
    },
    {
      id: 'sewerRat', name: 'Sewer Rat', biome: 'sewers', behavior: 'rat', tier: 2,
      stats: { hp: 62, damage: 12, speed: 113, radius: 17, xp: 15, armor: 2 },
      visual: { shape: 'rat', color: '#6b5a4d', accent: '#d0a3a0', size: 1.05 },
      drops: ['fang', 'claw', 'root'], boss: false,
      description: 'An aggressive pack hunter that telegraphs and executes fast straight-line lunges.'
    },
    {
      id: 'sporeBarrel', name: 'Spore Barrel', biome: 'sewers', behavior: 'sporeBarrel', tier: 2,
      stats: { hp: 85, damage: 18, speed: 0, radius: 24, xp: 20, armor: 6 },
      visual: { shape: 'barrel', color: '#8b6b47', accent: '#a8cc58', size: 1.15 },
      drops: ['powder', 'lotus', 'basil'], boss: false, explodeOnDeath: true,
      description: 'A bloated fungus that detonates in a wide poison cloud when destroyed.'
    },
    {
      id: 'catacombCentipede', name: 'Catacomb Centipede', biome: 'sewers', behavior: 'centipedeArmored', tier: 4,
      stats: { hp: 180, damage: 19, speed: 108, radius: 21, xp: 48, armor: 18 },
      visual: { shape: 'centipede', color: '#4d3d3f', accent: '#a88659', size: 1.25 },
      drops: ['bone', 'void', 'uranium'], boss: true, segmented: true, segmentCount: 11, segmentSpacing: 25,
      description: 'A dark-armored, high-damage multi-segmented boss patrolling the inner sewers.'
    },
    {
      id: 'helBeetle', name: 'Hel Beetle', biome: 'sewers', behavior: 'helBeetle', tier: 5,
      stats: { hp: 1250, damage: 38, speed: 72, radius: 52, xp: 340, armor: 38 },
      visual: { shape: 'helBeetle', color: '#2b252b', accent: '#c14a37', size: 1.8 },
      drops: ['void', 'uranium', 'heavy', 'card'], boss: true,
      description: 'The endgame Catacomb Overlord with heavy armor, charge attacks and summoned waves.'
    }
  ]);

  // --- Additional biome creatures -------------------------------------------
  // Every entry is a complete definition with a behavior, visual, stats and drops.
  const EXTRA_MOB_NAMES = {
    meadow: ['Daisy Runner', 'Clover Grazer', 'Butterbug', 'Pollen Sprite', 'Meadow Moth', 'Dandelion Darter', 'Sunpetal Beetle', 'Grasshopper', 'Breeze Wisp', 'Honeymouse', 'Petal Goblin', 'Wildflower Drifter', 'Clover Centipede', 'Dewdrop Beetle', 'Meadow Mantid', 'Pasture Rat', 'Bloomshade Spider', 'Songbird Wasp', 'Queen of the Meadow', 'Great Bloomwhale'],
    tundra: ['Frost Wolf', 'Ice Hare', 'Snow Beetle', 'Glacier Crab', 'Blizzard Moth', 'Ice Spider', 'Chill Penguin', 'Frost Wisp', 'Horned Hare', 'Frostbite Queen', 'Snow Fox', 'Ice Mantis', 'Frozen Ladybug', 'Aurora Moth', 'Tundra Ox', 'Snow Locust', 'Glacier Leech', 'Whiteout Wasp', 'Yeti Cub', 'Ancient Icefather'],
    volcano: ['Magma Slug', 'Ember Bat', 'Obsidian Beetle', 'Lava Crab', 'Ash Wasp', 'Cinder Ant', 'Firefly Golem', 'Basalt Boulder', 'Smoke Spider', 'Cinder Queen', 'Molten Mantis', 'Volcanic Rat', 'Ashen Moth', 'Magma Leech', 'Fire Drake Whelp', 'Obsidian Scorpion', 'Pit Fiend Fly', 'Ember Locust', 'Magma Centipede', 'Caldera Tyrant'],
    void: ['Umbra Wisp', 'Void Jelly', 'Shadow Moth', 'Null Beetle', 'Eclipse Spider', 'Dark Leech', 'Void Crab', 'Phantom Rat', 'Abyss Fly', 'Umbral Queen', 'Shade Mantid', 'Void Urchin', 'Nebula Jellyfish', 'Gravity Snail', 'Void Locust', 'Null Pufferfish', 'Eclipse Wasp', 'Shadow Vine', 'Dark Centipede', 'Leviathan of the Void'],
    crystal: ['Prism Beetle', 'Shard Crab', 'Crystal Spider', 'Gem Ant', 'Quartz Golem', 'Prism Moth', 'Crystal Jelly', 'Diamond Scarab', 'Shard Wasp', 'Crystal Queen', 'Prism Leech', 'Topaz Boulder', 'Crystal Mantid', 'Gem Locust', 'Prism Pufferfish', 'Shard Rat', 'Crystal Fly', 'Living Geode', 'Prism Centipede', 'Heart of the Crystal'],
    sky: ['Cloud Sprite', 'Sky Jelly', 'Gale Wasp', 'Nimbus Beetle', 'Zephyr Moth', 'Cloud Crab', 'Stratus Spider', 'Sky Locust', 'Wind Queen', 'Emperor of the Clouds'],
    nether: ['Nether Imp', 'Lava Bat', 'Cinder Spider', 'Magma Hound', 'Ash Wraith', 'Hellfire Beetle', 'Obsidian Golem', 'Flame Mantis', 'Nether Queen', 'Avatar of the Nether']
  };

  const EXTRA_MOB_STYLES = [
    { behavior: 'wander', shape: 'ladybug' }, { behavior: 'charger', shape: 'beetle' },
    { behavior: 'wasp', shape: 'wasp' }, { behavior: 'scorpion', shape: 'scorpion' },
    { behavior: 'mantis', shape: 'mantis' }, { behavior: 'crab', shape: 'crab' },
    { behavior: 'slime', shape: 'slime' }, { behavior: 'rat', shape: 'rat' },
    { behavior: 'spider', shape: 'spider' }, { behavior: 'goliath', shape: 'goliath' },
    { behavior: 'mosquito', shape: 'mosquito' }, { behavior: 'plantShooter', shape: 'plant' },
    { behavior: 'cockroach', shape: 'roach' }, { behavior: 'sandstorm', shape: 'tornado' },
    { behavior: 'firefly', shape: 'firefly' }, { behavior: 'locust', shape: 'locust' },
    { behavior: 'termite', shape: 'termite' }, { behavior: 'antSwarm', shape: 'ant' },
    { behavior: 'centipedeFast', shape: 'centipede' }, { behavior: 'helBeetle', shape: 'helBeetle' }
  ];

  const EXTRA_MOB_PALETTES = {
    meadow: { color: '#a8d86b', accent: '#4a7a2e' },
    tundra: { color: '#b8d4dd', accent: '#4a7a94' },
    volcano: { color: '#c95a3d', accent: '#5a2418' },
    void: { color: '#5b3a99', accent: '#c76dff' },
    crystal: { color: '#7ff2d8', accent: '#14524a' },
    sky: { color: '#bfe8ff', accent: '#4a86ad' },
    nether: { color: '#c95a3d', accent: '#2b0d0b' }
  };

  const EXTRA_MOBS = Object.freeze(Object.entries(EXTRA_MOB_NAMES).flatMap(([biomeId, names]) => {
    const biome = BIOMES[biomeId];
    const palette = EXTRA_MOB_PALETTES[biomeId];
    const pool = EXTRA_PETALS.filter(petal => petal.biome === biomeId);
    const fallbackPool = ALL_PETALS;
    return names.map((name, index) => {
      const boss = index === 9 || index === 19;
      const tier = boss ? 5 : 1 + (index % 4);
      const style = EXTRA_MOB_STYLES[index % EXTRA_MOB_STYLES.length];
      const segmented = name.indexOf('Centipede') >= 0;
      const dropPool = pool.length ? pool : fallbackPool;
      const drops = [0, 1, 2].map(k => dropPool[(index * 3 + k * 7) % dropPool.length].id);
      return {
        id: (biomeId + name).toLowerCase().replace(/[^a-z0-9]/g, ''),
        name,
        biome: biomeId,
        behavior: style.behavior,
        tier,
        stats: {
          hp: Math.round((30 + tier * 24 + biome.difficulty * 9) * (boss ? 7 : segmented ? 1.4 : 1)),
          damage: Math.round(6 + tier * 3 + biome.difficulty),
          speed: style.behavior === 'wander' ? 70 : 85 + (index % 5) * 14,
          radius: boss ? 44 : 13 + (index % 4) * 3,
          xp: Math.round((7 + tier * 6 + biome.difficulty * 2) * (boss ? 12 : 1)),
          armor: tier * 4 + biome.difficulty * 2
        },
        visual: { shape: style.shape, color: palette.color, accent: palette.accent, size: boss ? 1.55 : 0.95 },
        drops,
        boss,
        segmented: segmented || undefined,
        segmentCount: segmented ? 8 : undefined,
        segmentSpacing: segmented ? 23 : undefined,
        description: name + ' of the ' + biome.name + '. Difficulty ' + biome.difficulty + ' creature dropping ' + biome.name + ' petals.'
      };
    });
  }));

  const ADDITIONAL_MOB_ARCHETYPES = Object.freeze([
    { id: 'dewwingMoth', name: 'Dewwing Moth', biome: 'garden', behavior: 'wander', shape: 'moth', tier: 1, color: '#f5d9ae', accent: '#925d74' },
    { id: 'cloverShell', name: 'Cloverback Beetle', biome: 'meadow', behavior: 'charger', shape: 'beetle', tier: 2, color: '#75a85b', accent: '#e6c876' },
    { id: 'glasswingScarab', name: 'Glasswing Scarab', biome: 'desert', behavior: 'charger', shape: 'scarab', tier: 2, color: '#b67b50', accent: '#f2d594' },
    { id: 'orchidMantis', name: 'Orchid Mantis', biome: 'jungle', behavior: 'mantis', shape: 'mantis', tier: 3, color: '#a6c85c', accent: '#bb72b2' },
    { id: 'snowflakeMoth', name: 'Snowflake Moth', biome: 'tundra', behavior: 'wander', shape: 'moth', tier: 2, color: '#c4e7f2', accent: '#729cc5' },
    { id: 'reefGuardian', name: 'Reef Guardian', biome: 'ocean', behavior: 'crab', shape: 'crab', tier: 3, color: '#e68e79', accent: '#79d9cc' },
    { id: 'cinderWasp', name: 'Cinder Wasp', biome: 'volcano', behavior: 'wasp', shape: 'wasp', tier: 2, color: '#ed8245', accent: '#53251f' },
    { id: 'lanternMoth', name: 'Lantern Moth', biome: 'sewers', behavior: 'moth', shape: 'moth', tier: 2, color: '#a8bd65', accent: '#d8d68b' },
    { id: 'starlessSpider', name: 'Starless Spider', biome: 'void', behavior: 'spider', shape: 'spider', tier: 3, color: '#55447d', accent: '#e08bff' },
    { id: 'prismHopper', name: 'Prism Hopper', biome: 'crystal', behavior: 'locust', shape: 'locust', tier: 2, color: '#68c9b6', accent: '#f2a4f5' },
    { id: 'cloudMoth', name: 'Cloud Moth', biome: 'sky', behavior: 'wander', shape: 'moth', tier: 2, color: '#d8efff', accent: '#8f9ee4' },
    { id: 'emberScarab', name: 'Ember Scarab', biome: 'nether', behavior: 'charger', shape: 'helBeetle', tier: 3, color: '#8e403a', accent: '#ff9a4f' }
  ]);

  const ADDITIONAL_MOBS = Object.freeze(ADDITIONAL_MOB_ARCHETYPES.map((archetype, index) => {
    const biome = BIOMES[archetype.biome];
    const dropPool = ALL_PETALS.filter(petal => petal.biome === archetype.biome);
    const pool = dropPool.length ? dropPool : ALL_PETALS;
    return {
      id: archetype.id,
      name: archetype.name,
      biome: archetype.biome,
      behavior: archetype.behavior,
      tier: archetype.tier,
      stats: {
        hp: 34 + biome.difficulty * 10 + archetype.tier * 22,
        damage: 6 + biome.difficulty + archetype.tier * 3,
        speed: 76 + (index % 4) * 13,
        radius: 15 + archetype.tier * 2,
        xp: 10 + biome.difficulty * 2 + archetype.tier * 6,
        armor: biome.difficulty * 2 + archetype.tier * 3
      },
      visual: { shape: archetype.shape, color: archetype.color, accent: archetype.accent, size: 1 + archetype.tier * 0.08 },
      drops: [0, 1, 2].map(offset => pool[(index + offset * 3) % pool.length].id),
      boss: false,
      description: archetype.name + ' roams the ' + biome.name + ', bringing a new silhouette and a fresh petal drop pool.'
    };
  }));

  const FRONTIER_MOB_ARCHETYPES = Object.freeze([
    { name: 'Glasswing Roc', behavior: 'wasp', shape: 'wasp', speed: 128, radius: 18 },
    { name: 'Rootback Brute', behavior: 'goliath', shape: 'goliath', speed: 62, radius: 27 },
    { name: 'Mire Lantern', behavior: 'firefly', shape: 'firefly', speed: 88, radius: 16 },
    { name: 'Cinder Skater', behavior: 'charger', shape: 'scarab', speed: 112, radius: 17 },
    { name: 'Thorn Dancer', behavior: 'mantis', shape: 'mantis', speed: 94, radius: 17 },
    { name: 'Rift Weaver', behavior: 'spider', shape: 'spider', speed: 82, radius: 19 },
    { name: 'Silt Glider', behavior: 'sandstorm', shape: 'tornado', speed: 76, radius: 20 },
    { name: 'Moss Bell', behavior: 'plantShooter', shape: 'plant', speed: 44, radius: 22 },
    { name: 'Prism Hopper', behavior: 'locust', shape: 'locust', speed: 122, radius: 15 },
    { name: 'Tide Prowler', behavior: 'crab', shape: 'crab', speed: 92, radius: 19 },
    { name: 'Hollow Moth', behavior: 'moth', shape: 'moth', speed: 105, radius: 17 },
    { name: 'Ash Roller', behavior: 'tumbleweed', shape: 'tumbleweed', speed: 108, radius: 18 },
    { name: 'Vault Scarab', behavior: 'scarab', shape: 'scarab', speed: 72, radius: 21 },
    { name: 'Dew Stalker', behavior: 'rat', shape: 'rat', speed: 116, radius: 14 },
    { name: 'Cloud Needle', behavior: 'neutralFlyer', shape: 'needle', speed: 98, radius: 15 },
    { name: 'Gloom Leaper', behavior: 'spider', shape: 'spider', speed: 102, radius: 17 },
    { name: 'Basalt Shambler', behavior: 'wander', shape: 'rock', speed: 48, radius: 24 },
    { name: 'Reef Slicer', behavior: 'crab', shape: 'pincer', speed: 86, radius: 18 },
    { name: 'Starroot Warden', behavior: 'plantShooter', shape: 'dahlia', speed: 52, radius: 23 },
    { name: 'Frost Coil', behavior: 'centipedeFast', shape: 'centipede', speed: 90, radius: 17 }
  ]);

  const MOB_TACTICS = Object.freeze([
    { id: 'swift', title: 'Fleet', marking: 'scout', speed: 1.28, damage: 0.9 },
    { id: 'bastion', title: 'Bastion', marking: 'aegis', speed: 0.78, armor: 14, hp: 1.35 },
    { id: 'venom', title: 'Venom', marking: 'venom', contact: { poisonDps: 2.8, duration: 2.2 } },
    { id: 'ember', title: 'Cinder', marking: 'flame', contact: { burnDps: 2.6, duration: 2.1 } },
    { id: 'mender', title: 'Mender', marking: 'mender', speed: 0.88, regen: 4 },
    { id: 'volatile', title: 'Volatile', marking: 'rupture', explodeOnDeath: true, hp: 0.88 },
    { id: 'splitter', title: 'Splinter', marking: 'split', splitOnDeath: true, hp: 0.82 },
    { id: 'ranger', title: 'Needlecast', marking: 'ranged', rangedAttack: true, speed: 0.92 },
    { id: 'caller', title: 'Caller', marking: 'summon', summoner: true, hp: 1.12 },
    { id: 'phase', title: 'Phase', marking: 'phase', phaseStep: true, speed: 1.05 }
  ]);

  const FRONTIER_MOBS = Object.freeze(FRONTIER_MOB_ARCHETYPES.flatMap((archetype, archetypeIndex) =>
    MOB_TACTICS.map((tactic, tacticIndex) => {
      const biome = BIOME_LIST[(archetypeIndex * 7 + tacticIndex * 5) % BIOME_LIST.length];
      const tier = 1 + ((archetypeIndex * 2 + tacticIndex) % 4);
      const petalPool = ALL_PETALS.filter(petal => (petal.biome || 'garden') === biome.id);
      const drops = [0, 1, 2].map(offset => petalPool[(archetypeIndex * 3 + tacticIndex + offset * 5) % petalPool.length].id);
      const id = 'frontier-' + archetype.name.toLowerCase().replace(/[^a-z0-9]/g, '-') + '-' + tactic.id;
      return {
        id, name: archetype.name + ' ' + tactic.title, biome: biome.id,
        behavior: archetype.behavior, tier,
        stats: {
          hp: Math.round((28 + tier * 24 + biome.difficulty * 5 + (archetypeIndex % 4) * 5) * (tactic.hp || 1)),
          damage: Math.max(3, Math.round((5 + tier * 2 + biome.difficulty * 0.55) * (tactic.damage || 1))),
          speed: Math.max(28, Math.round(archetype.speed * (tactic.speed || 1))),
          radius: archetype.radius + (tactic.id === 'bastion' ? 2 : 0),
          xp: 8 + tier * 6 + biome.difficulty * 2,
          armor: tier * 3 + biome.difficulty + (tactic.armor || 0),
          regen: tactic.regen || 0
        },
        visual: { shape: archetype.shape, color: biome.color, accent: tactic.marking === 'flame' ? '#ffb03a' : biome.light, marking: tactic.marking, size: 0.9 + (archetypeIndex % 4) * 0.08 },
        drops, boss: false, contactEffect: tactic.contact || null,
        explodeOnDeath: !!tactic.explodeOnDeath, splitOnDeath: !!tactic.splitOnDeath,
        rangedAttack: !!tactic.rangedAttack, summoner: !!tactic.summoner, phaseStep: !!tactic.phaseStep,
        mender: tactic.id === 'mender', description: `${archetype.name}, a ${tactic.title.toLowerCase()} ${biome.name} hunter with a distinct attack role.`
      };
    })
  ));

  const ALL_PRIMARY_MOBS_FOR_EXPORT = Object.freeze(MOBS.concat(EXTRA_MOBS, ADDITIONAL_MOBS, FRONTIER_MOBS));

  // Complete supporting definitions used by splitting mobs and boss summons.
  // They live outside the 50-entry spawn roster but are fully implemented creatures.
  const AUXILIARY_MOBS = Object.freeze([
    {
      id: 'spiderling', name: 'Spiderling', biome: 'sewers', behavior: 'spider', tier: 1, hidden: true,
      stats: { hp: 18, damage: 5, speed: 150, radius: 9, xp: 4, armor: 0 },
      visual: { shape: 'spider', color: '#4b3c45', accent: '#b17c4f', size: 0.6 },
      drops: ['web'], boss: false, description: 'A tiny, fast spider spawned by a fallen Sewer Spider.'
    },
    {
      id: 'slimeMedium', name: 'Toxic Slime', biome: 'sewers', behavior: 'slime', tier: 1, hidden: true,
      stats: { hp: 32, damage: 6, speed: 62, radius: 14, xp: 6, armor: 0 },
      visual: { shape: 'slime', color: '#87d95a', accent: '#315c20', size: 0.75 },
      drops: ['lotus'], boss: false, splits: true, description: 'A smaller slime split from a Toxic Slime.'
    },
    {
      id: 'slimeMini', name: 'Toxic Slime', biome: 'sewers', behavior: 'slime', tier: 1, hidden: true,
      stats: { hp: 13, damage: 3, speed: 80, radius: 9, xp: 3, armor: 0 },
      visual: { shape: 'slime', color: '#9de36a', accent: '#315c20', size: 0.5 },
      drops: ['lotus'], boss: false, splits: false, description: 'The smallest fragment of a Toxic Slime.'
    },
    {
      id: 'gardenCentipedeSegment', name: 'Centipede Segment', biome: 'garden', behavior: 'segmentOnly', tier: 1, hidden: true,
      stats: { hp: 35, damage: 7, speed: 80, radius: 11, xp: 3, armor: 1 },
      visual: { shape: 'centipede', color: '#a15b32', accent: '#e3b25f', size: 0.65 },
      drops: [], boss: false, description: 'A detached centipede segment.'
    }
  ]);

  const ALL_MOBS = Object.freeze(ALL_PRIMARY_MOBS_FOR_EXPORT.concat(AUXILIARY_MOBS));
  const MOB_BY_ID = Object.freeze(ALL_MOBS.reduce((out, mob) => { out[mob.id] = mob; return out; }, {}));
  const SPAWNABLE_MOBS = Object.freeze(ALL_PRIMARY_MOBS_FOR_EXPORT.filter(mob => !mob.hidden));
  const BOSS_MOBS = Object.freeze(ALL_PRIMARY_MOBS_FOR_EXPORT.filter(mob => mob.boss));

  const mobIndexById = new Map(ALL_MOBS.map((mob, index) => [mob.id, index]));
  const mobStatsSlots = ALL_MOBS.map(() => new Array(8).fill(null));

  function getMobStats(mobId, rarityIndex) {
    const index = mobIndexById.get(mobId);
    if (index === undefined) return null;
    const r = rarityIndex | 0;
    if (r < 0 || r > 7) return computeMobStats(MOB_BY_ID[mobId], rarityIndex);
    const slots = mobStatsSlots[index];
    let result = slots[r];
    if (!result) {
      result = computeMobStats(MOB_BY_ID[mobId], r);
      slots[r] = result;
    }
    return result;
  }

  function computeMobStats(mob, rarityIndex) {
    const rarity = getRarity(rarityIndex);
    const power = rarity.multiplier;
    return {
      hp: mob.stats.hp * power,
      damage: mob.stats.damage * Math.pow(2.15, rarityIndex),
      speed: mob.stats.speed * (1 + rarityIndex * 0.035),
      radius: mob.stats.radius * (1 + rarityIndex * 0.075),
      xp: mob.stats.xp * power,
      armor: mob.stats.armor + rarityIndex * 7,
      regen: (mob.stats.regen || 0) * Math.pow(1.7, rarityIndex)
    };
  }

  // Zone mob pools: cached weighted def lists per biome+zone. Regular zones
  // pick biome creatures by tier band (boss defs stay event-only); special
  // zones use their themed roster, boss defs included as rare residents.
  const biomeSpawnableCache = new Map();
  function biomeSpawnables(biomeId) {
    let list = biomeSpawnableCache.get(biomeId);
    if (!list) {
      // Signature creatures stay exclusive to their themed enclave while the
      // familiar biome roster remains available throughout ordinary zones.
      const specialRoster = new Set(SPECIAL_EXCLUSIVE_MOB_IDS[biomeId] || []);
      list = SPAWNABLE_MOBS.filter(mob => mob.biome === biomeId && !mob.boss && !specialRoster.has(mob.id));
      biomeSpawnableCache.set(biomeId, list);
    }
    return list;
  }

  const zonePoolCache = new Map();
  function zoneMobPool(biomeId, zoneId, specialId) {
    const cacheKey = biomeId + '|' + zoneId + '|' + (specialId || '');
    let pool = zonePoolCache.get(cacheKey);
    if (pool) return pool;
    let defs;
    if (zoneId === 'special' && specialId && SPECIAL_BY_ID[specialId]) {
      defs = SPECIAL_BY_ID[specialId].mobIds.map(id => MOB_BY_ID[id]).filter(Boolean);
      if (!defs.length) defs = biomeSpawnables(biomeId);
    } else {
      const all = biomeSpawnables(biomeId);
      if (zoneId === 'starter') defs = all.filter(mob => (mob.tier || 1) <= 2);
      else if (zoneId === 'medium') defs = all.filter(mob => (mob.tier || 1) >= 2 && (mob.tier || 1) <= 4);
      else if (zoneId === 'mythic') defs = all.filter(mob => (mob.tier || 1) >= 3);
      else defs = all.filter(mob => (mob.tier || 1) >= 4);
      if (defs.length < 3 && all.length) {
        const sorted = [...all].sort((a, b) => (a.tier || 1) - (b.tier || 1));
        const half = Math.max(3, Math.ceil(sorted.length / 2));
        defs = (zoneId === 'starter' || zoneId === 'medium')
          ? sorted.slice(0, half)
          : sorted.slice(sorted.length - half);
      }
    }
    const weighted = [];
    for (const mob of defs) {
      const weight = Math.max(1, Math.round(10 / Math.pow(mob.tier || 1, 1.35)));
      for (let i = 0; i < weight; i++) weighted.push(mob);
    }
    pool = Object.freeze({ defs: Object.freeze(defs), weighted: Object.freeze(weighted) });
    zonePoolCache.set(cacheKey, pool);
    return pool;
  }

  // Single entry point used by the spawner: given a spawn position, choose
  // the mob def and rarity for the zone that position falls in.
  function pickZoneMob(x, y, random) {
    const rng = random || Math.random;
    const biomeId = getBiomeAt(x, y);
    const special = getSpecialZoneAt(x, y, biomeId);
    const zoneId = special ? 'special' : getZoneId(x, y, biomeId);
    const pool = zoneMobPool(biomeId, zoneId, special ? special.id : null);
    if (!pool.weighted.length) return null;
    const def = pool.weighted[Math.floor(rng() * pool.weighted.length)];
    return {
      defId: def.id,
      rarityIndex: rollZoneRarity(zoneId, rng, special ? special.id : null),
      zoneId,
      biome: biomeId,
      specialId: special ? special.id : null
    };
  }

  const RARITY_SPAWN_WEIGHTS = Object.freeze([56, 25, 10, 4.5, 2.1, 1.1, 0.28, 0.05]);
  const BOSS_RARITY_WEIGHTS = Object.freeze([0, 0, 0, 0, 8, 22, 48, 22]);

  function rollRarity(random, weights) {
    const table = weights || RARITY_SPAWN_WEIGHTS;
    const total = table.reduce((sum, n) => sum + n, 0);
    let value = random() * total;
    for (let i = 0; i < table.length; i++) {
      value -= table[i];
      if (value <= 0) return i;
    }
    return 0;
  }

  const PROGRESSION = Object.freeze({
    MAX_LEVEL: 100,
    SQUAD_LEVEL_RANGE: 5,
    XP_SHARE_FRACTION: 0.10,
    XP_SHARE_RANGE: 600,
    XP_OVERLEVEL_GRACE: 5,
    XP_OVERLEVEL_DECAY: 0.15,
    XP_MAX_UNDERLEVEL_BONUS: 0.25
  });

  function petalStackKey(petalId, rarityIndex) {
    return String(petalId || '') + '|' + clamp(Math.floor(Number(rarityIndex) || 0), 0, RARITIES.length - 1);
  }

  function xpForLevel(level) {
    const step = clamp(Math.floor(Number(level) || 1), 1, PROGRESSION.MAX_LEVEL) - 1;
    // The added convex term slows the early/mid game without replacing the
    // existing exponential endgame curve; existing saved levels are untouched.
    return Math.floor(52 * Math.pow(1.32, step) + 12 * Math.pow(step, 1.7));
  }

  function isSquadLevelCompatible(levelA, levelB) {
    return Math.abs((Number(levelA) || 1) - (Number(levelB) || 1)) <= PROGRESSION.SQUAD_LEVEL_RANGE;
  }

  function mobCombatLevel(def, biomeId, rarityIndex) {
    const difficulty = (BIOMES[biomeId || (def && def.biome)] || BIOME_LIST[0]).difficulty || 0;
    const tier = Math.max(1, Number(def && def.tier) || 1);
    return clamp(1 + difficulty * 3 + tier * 2 + Math.max(0, Number(rarityIndex) || 0) * 4, 1, PROGRESSION.MAX_LEVEL);
  }

  function xpRewardMultiplier(playerLevel, combatLevel) {
    const delta = (Number(playerLevel) || 1) - (Number(combatLevel) || 1);
    if (delta <= 0) return Math.min(1 + Math.abs(delta) * 0.015, 1 + PROGRESSION.XP_MAX_UNDERLEVEL_BONUS);
    const over = delta - PROGRESSION.XP_OVERLEVEL_GRACE;
    return over <= 0 ? 1 : Math.max(0.05, Math.pow(1 - PROGRESSION.XP_OVERLEVEL_DECAY, over));
  }

  function contributionXp(baseXp, playerLevel, combatLevel, contribution, totalContribution) {
    const total = Math.max(0, Number(totalContribution) || 0);
    const personal = Math.max(0, Number(contribution) || 0);
    const share = total > 0 ? clamp(personal / total, 0, 1) : 1;
    return Math.max(0, Math.round(Math.max(0, Number(baseXp) || 0) * share * xpRewardMultiplier(playerLevel, combatLevel)));
  }

  function getUnlockedSlots(level) {
    let count = 0;
    for (const unlock of SLOT_UNLOCK_LEVELS) if (level >= unlock) count++;
    return count;
  }

  // Deterministic static world. Both the server and every browser build exactly
  // the same walls, obstacles and environmental hazard fields from this data.
  function generateWorldStatics(seed) {
    const random = mulberry32(seed || 0xB1003);
    const walls = [];
    const circles = [];
    const hazards = [];
    const decorations = [];
    const margin = 300;
    const center = WORLD.CENTER;

    function nearClearPoint(x, y, radius) {
      for (const biomeInfo of BIOME_LIST) {
        if (distanceSq(x, y, biomeInfo.center.x, biomeInfo.center.y) < (760 + radius) ** 2) return true;
      }
      for (const portal of PORTALS) {
        if (distanceSq(x, y, portal.x, portal.y) < (portal.r + 90 + radius) ** 2) return true;
      }
      return false;
    }

    function candidate(biomeId, clearance) {
      const biome = BIOMES[biomeId];
      for (let attempt = 0; attempt < 500; attempt++) {
        const x = clamp(biome.center.x + (random() * 2 - 1) * 9800, margin, WORLD.SIZE - margin);
        const y = clamp(biome.center.y + (random() * 2 - 1) * 9800, margin, WORLD.SIZE - margin);
        if (getBiomeAt(x, y) !== biomeId) continue;
        if (distanceSq(x, y, center, center) < (clearance || WORLD.SAFE_RADIUS) ** 2 && biomeId === 'garden') continue;
        if (nearClearPoint(x, y, 0)) continue;
        return { x, y };
      }
      return null;
    }

    function collides(x, y, radius) {
      if (distanceSq(x, y, center, center) < (WORLD.SAFE_RADIUS + radius) ** 2) return true;
      if (nearClearPoint(x, y, radius)) return true;
      for (const wall of walls) {
        const nearestX = clamp(x, wall.x, wall.x + wall.w);
        const nearestY = clamp(y, wall.y, wall.y + wall.h);
        if (distanceSq(x, y, nearestX, nearestY) < radius * radius) return true;
      }
      for (const circle of circles) {
        if (distanceSq(x, y, circle.x, circle.y) < (radius + circle.r + 12) ** 2) return true;
      }
      return false;
    }

    const wallTypeByBiome = {
      garden: 'hedge', meadow: 'hedge', desert: 'ruin', jungle: 'thicket', tundra: 'iceWall',
      ocean: 'coralWall', volcano: 'lavaRock', sewers: 'brick', void: 'voidStone', crystal: 'crystalWall',
      sky: 'iceWall', nether: 'lavaRock'
    };
    const circleTypeByBiome = {
      garden: 'shrub', meadow: 'shrub', desert: 'cactus', jungle: 'tree', tundra: 'iceRock',
      ocean: 'rock', volcano: 'obsidian', sewers: 'rubble', void: 'voidRock', crystal: 'crystal',
      sky: 'iceRock', nether: 'obsidian'
    };

    for (const biomeInfo of BIOME_LIST) {
      const biome = biomeInfo.id;
      const wallCount = 84 + biomeInfo.difficulty * 9;
      const circleCount = 40 + biomeInfo.difficulty * 4;
      for (let i = 0; i < wallCount; i++) {
        const pos = candidate(biome, WORLD.SAFE_RADIUS + 80);
        if (!pos) break;
        let w, h;
        const type = wallTypeByBiome[biome];
        if (biome === 'sewers') { w = random() < 0.5 ? 180 + random() * 260 : 34 + random() * 26; h = w > 100 ? 36 + random() * 28 : 150 + random() * 250; }
        else if (biome === 'garden' || biome === 'meadow') { w = 70 + random() * 180; h = 32 + random() * 55; }
        else { w = 60 + random() * 170; h = 40 + random() * 80; }
        if (random() < 0.5) { const tmp = w; w = h; h = tmp; }
        if (!collides(pos.x, pos.y, Math.max(w, h) * 0.35)) {
          walls.push({ x: pos.x - w / 2, y: pos.y - h / 2, w, h, type, biome });
        }
      }
      for (let i = 0; i < circleCount; i++) {
        const pos = candidate(biome, WORLD.SAFE_RADIUS + 90);
        if (!pos) break;
        const r = 18 + random() * 30;
        const type = circleTypeByBiome[biome];
        if (!collides(pos.x, pos.y, r)) circles.push({ x: pos.x, y: pos.y, r, type, biome });
      }
    }

    for (const biomeInfo of BIOME_LIST) {
      const biome = biomeInfo.id;
      const hazardCount = 16 + biomeInfo.difficulty * 3;
      for (let i = 0; i < hazardCount; i++) {
        const pos = candidate(biome, WORLD.SAFE_RADIUS + 130);
        if (!pos) break;
        let type, radius, strength, dirX = 0, dirY = 0;
        if (biome === 'desert') {
          type = random() < 0.55 ? 'wind' : 'quicksand';
          radius = 75 + random() * 105;
          strength = type === 'wind' ? 90 + random() * 65 : 0.65;
          const dir = random() * Math.PI * 2; dirX = Math.cos(dir); dirY = Math.sin(dir);
        } else if (biome === 'jungle') {
          type = random() < 0.8 ? 'mud' : 'quicksand'; radius = 55 + random() * 95; strength = 0.55;
        } else if (biome === 'tundra') {
          type = 'ice'; radius = 65 + random() * 100; strength = 0.62;
        } else if (biome === 'ocean') {
          type = 'current'; radius = 90 + random() * 150; strength = 70 + random() * 80;
          const dir = random() * Math.PI * 2; dirX = Math.cos(dir); dirY = Math.sin(dir);
        } else if (biome === 'volcano') {
          type = 'lava'; radius = 45 + random() * 80; strength = 22;
        } else if (biome === 'void') {
          type = 'gravity'; radius = 80 + random() * 120; strength = 150;
        } else if (biome === 'crystal') {
          type = 'spikes'; radius = 50 + random() * 85; strength = 15;
        } else if (biome === 'sky') {
          type = 'wind'; radius = 80 + random() * 120; strength = 115 + random() * 60;
          const dir = random() * Math.PI * 2; dirX = Math.cos(dir); dirY = Math.sin(dir);
        } else if (biome === 'nether') {
          type = 'lava'; radius = 45 + random() * 85; strength = 24;
        } else if (biome === 'sewers') {
          type = 'acid'; radius = 40 + random() * 75; strength = 8;
        } else if (biome === 'meadow') {
          type = random() < 0.6 ? 'wind' : 'flowerPatch'; radius = 60 + random() * 90;
          strength = type === 'wind' ? 60 : 1;
          const dir = random() * Math.PI * 2; dirX = Math.cos(dir); dirY = Math.sin(dir);
        } else {
          type = 'flowerPatch'; radius = 50 + random() * 70; strength = 1;
        }
        hazards.push({ x: pos.x, y: pos.y, r: radius, type, biome, strength, dirX, dirY, phase: random() * Math.PI * 2 });
      }
    }

    // Decorative marks are cheap, deterministic and used by the client's ground renderer.
    for (let i = 0; i < 1600; i++) {
      const x = random() * WORLD.SIZE;
      const y = random() * WORLD.SIZE;
      decorations.push({ x, y, biome: getBiomeAt(x, y), variant: Math.floor(random() * 6), scale: 0.7 + random() * 1.2, phase: random() * Math.PI * 2 });
    }

    // Themed decorations inside every special zone enclave.
    for (const special of SPECIAL_ZONES) {
      for (let i = 0; i < 42; i++) {
        const angle = random() * Math.PI * 2;
        const dist = special.r * 0.92 * Math.sqrt(random());
        decorations.push({
          x: special.cx + Math.cos(angle) * dist,
          y: special.cy + Math.sin(angle) * dist,
          biome: special.biome,
          zone: special.id,
          variant: Math.floor(random() * 6),
          scale: 0.8 + random() * 1.3,
          phase: random() * Math.PI * 2
        });
      }
    }

    return { walls, circles, hazards, decorations, portals: PORTALS, seed: seed || 0xB1003 };
  }

  const STATIC_WORLD_SEED = 0xB1003;

  const CONTROLS = Object.freeze({
    move: ['WASD', 'Arrow Keys'],
    attack: ['Left Click', 'Space'],
    defense: ['Right Click', 'Shift'],
    swapSlot: ['1-0'],
    quickSwap: ['R'],
    inventory: ['I'],
    crafting: ['C'],
    squad: ['X'],
    chat: ['Enter'],
    close: ['Escape']
  });

  return {
    WORLD, RARITIES, RARITY_INDEX, RARITY_SPAWN_WEIGHTS, BOSS_RARITY_WEIGHTS,
    BIOMES, BIOME_LIST, PORTALS, PETALS: ALL_PETALS, EXTRA_PETALS, LEGACY_EXTRA_PETALS, PETAL_IMPRINTS, PETAL_BY_ID, MOBS: ALL_PRIMARY_MOBS_FOR_EXPORT, EXTRA_MOBS, FRONTIER_MOBS, MOB_TACTICS, MOB_BY_ID, SPAWNABLE_MOBS, BOSS_MOBS,
    PLAYER, SLOT_UNLOCK_LEVELS, CRAFTING, CHAT, VIEW, SPAWNING, SUPER_LOOT, CONTROLS,
    STATIC_WORLD_SEED,
    clamp, lerp, distance, distanceSq, distanceSqToSegment, normalize, getBiomeAt, getBiomeInfo, getBiomeRarityRange, rollBiomeRarity,
    getRarity, getPetalStats, getMobStats, rollRarity, petalStackKey, xpForLevel, isSquadLevelCompatible, mobCombatLevel, xpRewardMultiplier, contributionXp, getUnlockedSlots,
    PROGRESSION,
    BIOME_TERRITORY_RADIUS, BIOME_MAP_PROFILES, ZONE_BAND_FRACTIONS, ZONE_BORDER_COLORS, ZONE_RARITY_WEIGHTS, ZONE_DENSITY_CAP,
    SPECIAL_ZONES, SPECIAL_BY_BIOME, SPECIAL_BY_ID, SPECIAL_EXCLUSIVE_MOB_IDS,
    getSpecialZoneAt, biomeZoneProgress, getZoneId, rollZoneRarity, zoneRarityRange, randomZonePoint, zoneMobPool, pickZoneMob,
    BOT_ZONE_CYCLE, BOT_ZONE_LEVEL_BONUS, BOT_ZONE_RARITY_BASE,
    generateWorldStatics, mulberry32
  };
});
