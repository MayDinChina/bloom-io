const test = require('node:test');
const assert = require('node:assert/strict');
const B = require('../shared/constants');

test('level thresholds increase smoothly through the saved level cap', () => {
  let previous = 0;
  for (let level = 1; level <= B.PROGRESSION.MAX_LEVEL; level++) {
    const required = B.xpForLevel(level);
    assert.ok(Number.isSafeInteger(required));
    assert.ok(required > previous, `XP for level ${level} should exceed the previous level`);
    previous = required;
  }
  assert.ok(B.xpForLevel(5) > Math.floor(42 * Math.pow(1.32, 4)));
  assert.ok(B.xpForLevel(20) > Math.floor(42 * Math.pow(1.32, 19)));
});

test('squad eligibility is symmetric and includes exactly five levels', () => {
  assert.equal(B.isSquadLevelCompatible(50, 45), true);
  assert.equal(B.isSquadLevelCompatible(50, 55), true);
  assert.equal(B.isSquadLevelCompatible(50, 44), false);
  assert.equal(B.isSquadLevelCompatible(50, 56), false);
  assert.equal(B.isSquadLevelCompatible(1, 100), false);
  assert.equal(B.isSquadLevelCompatible(45, 50), B.isSquadLevelCompatible(50, 45));
});

test('mob challenge scales with biome, tier, and rarity', () => {
  const mob = { biome: 'garden', tier: 1 };
  const common = B.mobCombatLevel(mob, 'garden', 0);
  assert.ok(B.mobCombatLevel(mob, 'garden', 5) > common);
  assert.ok(B.mobCombatLevel(mob, 'ocean', 0) > common);
  assert.ok(B.mobCombatLevel({ biome: 'garden', tier: 4 }, 'garden', 0) > common);
});

test('overlevel farming is reduced while harder content receives a bounded bonus', () => {
  const target = 20;
  assert.equal(B.xpRewardMultiplier(target, target), 1);
  assert.equal(B.xpRewardMultiplier(target + B.PROGRESSION.XP_OVERLEVEL_GRACE, target), 1);
  assert.ok(B.xpRewardMultiplier(target + 10, target) < 0.5);
  assert.ok(B.xpRewardMultiplier(1, target) > 1);
  assert.ok(B.xpRewardMultiplier(1, target) <= 1 + B.PROGRESSION.XP_MAX_UNDERLEVEL_BONUS);
  assert.equal(B.xpRewardMultiplier(100, 1), 0.05);
});

test('XP is divided by contribution before applying level fairness', () => {
  const a = B.contributionXp(1000, 20, 20, 75, 100);
  const b = B.contributionXp(1000, 20, 20, 25, 100);
  assert.equal(a, 750);
  assert.equal(b, 250);
  assert.ok(B.contributionXp(1000, 40, 20, 100, 100) < 500);
  assert.equal(B.contributionXp(1000, 20, 20, 0, 0), 1000);
});

test('swept projectile geometry detects crossings and rejects out-of-range grazes', () => {
  assert.equal(B.distanceSqToSegment(5, 1, 0, 0, 10, 0), 1);
  assert.equal(B.distanceSqToSegment(13, 0, 0, 0, 10, 0), 9);
  assert.equal(B.distanceSqToSegment(3, 4, 0, 0, 0, 0), 25);
  const radius = 4;
  assert.ok(B.distanceSqToSegment(5, 3, 0, 0, 10, 0) <= radius * radius);
  assert.ok(B.distanceSqToSegment(5, 5, 0, 0, 10, 0) > radius * radius);
});

test('crafting stack keys group matching petal copies but keep rarities separate', () => {
  const inventory = [
    { petalId: 'basic', rarityIndex: 0 },
    { petalId: 'basic', rarityIndex: 0 },
    { petalId: 'basic', rarityIndex: 1 },
    { petalId: 'rock', rarityIndex: 0 }
  ];
  const counts = new Map();
  for (const petal of inventory) {
    const key = B.petalStackKey(petal.petalId, petal.rarityIndex);
    counts.set(key, (counts.get(key) || 0) + 1);
  }
  assert.equal(counts.get(B.petalStackKey('basic', 0)), 2);
  assert.equal(counts.get(B.petalStackKey('basic', 1)), 1);
  assert.equal(counts.get(B.petalStackKey('rock', 0)), 1);
  assert.notEqual(B.petalStackKey('basic', 0), B.petalStackKey('basic', 1));
});

test('petal expansion retires palette-only discovery variants while preserving saved IDs', () => {
  assert.equal(B.EXTRA_PETALS.length, 300);
  assert.equal(B.LEGACY_EXTRA_PETALS.length, 300);
  assert.equal(B.PETALS.length, 351);
  assert.equal(new Set(B.EXTRA_PETALS.map(p => p.id)).size, 300);
  assert.ok(B.EXTRA_PETALS.every(p => p.id.startsWith('sigil-') && p.effects && p.effects.length));
  assert.equal(new Set(B.EXTRA_PETALS.map(p => p.effects[0].type)).size, 10);
  assert.equal(new Set(B.EXTRA_PETALS.map(p => p.visual.motif)).size, 10);
  assert.ok(B.LEGACY_EXTRA_PETALS.every(p => B.PETAL_BY_ID[p.id] === p));
  assert.ok(B.LEGACY_EXTRA_PETALS.every(p => B.getPetalStats(p.id, 0)));
  assert.equal(B.EXTRA_PETALS.filter(p => p.visual.motif).length, 300);
});

test('frontier roster adds 200 uniquely identified, biome-assigned mobs', () => {
  assert.equal(B.FRONTIER_MOBS.length, 200);
  assert.equal(B.MOB_TACTICS.length, 10);
  assert.equal(new Set(B.FRONTIER_MOBS.map(m => m.id)).size, 200);
  assert.ok(B.FRONTIER_MOBS.every(m => B.BIOMES[m.biome] && B.MOB_BY_ID[m.id] === m));
  const perBiome = new Map();
  for (const mob of B.FRONTIER_MOBS) perBiome.set(mob.biome, (perBiome.get(mob.biome) || 0) + 1);
  assert.equal(perBiome.size, 12);
  assert.ok([...perBiome.values()].every(count => count >= 16 && count <= 18));
  const activePetalIds = new Set(B.PETALS.map(p => p.id));
  for (const mob of B.FRONTIER_MOBS) {
    assert.ok(mob.tier >= 1 && mob.tier <= 4);
    assert.ok(mob.drops.every(id => activePetalIds.has(id)));
    const zonePoolHasMob = ['starter', 'medium', 'mythic', 'ultra'].some(zone =>
      B.zoneMobPool(mob.biome, zone).defs.some(def => def.id === mob.id));
    assert.ok(zonePoolHasMob, `${mob.id} must appear in an ordinary progression zone`);
  }
});

test('zone mob picks match biome, rarity band, and special roster', () => {
  const ranges = { starter: [0, 2], medium: [3, 4], mythic: [5, 6], ultra: [5, 6], special: [5, 7] };
  for (const biome of B.BIOME_LIST) {
    for (const zone of Object.keys(ranges)) {
      const point = B.randomZonePoint(biome.id, zone, Math.random);
      const pick = B.pickZoneMob(point.x, point.y, Math.random);
      assert.equal(pick.biome, biome.id);
      assert.equal(pick.zoneId, zone);
      assert.ok(pick.rarityIndex >= ranges[zone][0] && pick.rarityIndex <= ranges[zone][1]);
      if (zone === 'special') assert.ok(B.SPECIAL_BY_BIOME[biome.id].mobIds.includes(pick.defId));
    }
  }
});

test('all biome bot assignments retain exact-count zone coverage', () => {
  assert.equal(B.SPAWNING.BOT_COUNT_PER_BIOME, 10);
  assert.equal(B.SPAWNING.BOT_FAR_UPDATE_TICKS, 40);
  assert.equal(B.SPAWNING.BOT_NEAR_UPDATE_TICKS, 4);
  assert.equal(B.SPAWNING.MOB_BOT_ZONE_UPDATE_TICKS, 12);
  assert.equal(B.SPAWNING.BOT_SPAWN_BATCH, 2);
  assert.equal(B.SPAWNING.BOT_LOCAL_MOB_CAP, 2);
  assert.equal(B.SPAWNING.MAX_MOBS, 900);
  assert.deepEqual(new Set(B.BOT_ZONE_CYCLE), new Set(['starter', 'medium', 'mythic', 'ultra', 'special']));
  for (const biome of B.BIOME_LIST) {
    const base = 1 + biome.difficulty * 2;
    const starterMax = base + 2;
    const mythicMin = base + B.BOT_ZONE_LEVEL_BONUS.mythic;
    const mythicMax = mythicMin + 2;
    assert.ok(B.isSquadLevelCompatible(starterMax, mythicMin));
    assert.ok(B.isSquadLevelCompatible(base, mythicMax));
  }
});
