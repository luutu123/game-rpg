// PROTOTYPE - NOT FOR PRODUCTION
// Question: Bản dựng đầu tiên có mang lại cảm giác sức mạnh tăng dần sau mỗi nâng cấp không?
// Date: 2027-01-01
// Every tuning value lives here, each with value, min, max and step. The game reads them live
// through tune.<name> (index.html); the tweak panel, an add-on, writes them back here.
window.CONFIG = {
  seed: 1, // every gameplay random call reads rng(), seeded from this (or ?seed= in the address)
  volume: { value: 0.5, min: 0, max: 1, step: 0.05 },

  // Player
  playerSpeed: { value: 160, min: 60, max: 400, step: 20 }, // pixels per second
  playerHp: { value: 100, min: 20, max: 500, step: 10 },
  playerDamage: { value: 12, min: 2, max: 100, step: 2 },
  playerAttackCooldown: { value: 0.8, min: 0.2, max: 3, step: 0.1 }, // seconds between attacks
  playerAttackRange: { value: 140, min: 60, max: 300, step: 20 },
  playerCritChance: { value: 0.1, min: 0, max: 0.9, step: 0.05 },
  playerCritMult: { value: 2.0, min: 1.0, max: 5.0, step: 0.25 },
  playerExpPerLevelBase: { value: 50, min: 10, max: 500, step: 10 },
  playerExpPerLevelMult: { value: 1.5, min: 1.0, max: 3.0, step: 0.25 },
  playerHpPerLevel: { value: 25, min: 5, max: 100, step: 5 },
  playerDamagePerLevel: { value: 4, min: 1, max: 50, step: 1 },

  // Enemy
  enemySpawnInterval: { value: 1.5, min: 0.3, max: 8, step: 0.2 }, // seconds
  enemyBaseHp: { value: 30, min: 5, max: 200, step: 5 },
  enemyBaseDamage: { value: 8, min: 1, max: 50, step: 1 },
  enemyBaseSpeed: { value: 70, min: 20, max: 200, step: 10 },
  enemyHpPerChapter: { value: 1.25, min: 1.0, max: 3.0, step: 0.1 }, // multiplier per chapter
  enemyDamagePerChapter: { value: 1.2, min: 1.0, max: 3.0, step: 0.1 },
  enemySpeedPerChapter: { value: 1.1, min: 1.0, max: 2.0, step: 0.1 },
  enemyExpValue: { value: 15, min: 2, max: 100, step: 1 },
  enemyGoldValue: { value: 5, min: 1, max: 50, step: 1 },

  // Boss
  bossSpawnChapter: { value: 3, min: 1, max: 20, step: 1 }, // chapter index when boss appears
  bossHpMultiplier: { value: 15, min: 3, max: 50, step: 1 },
  bossDamageMultiplier: { value: 3, min: 1, max: 10, step: 0.5 },
  bossSizeMultiplier: { value: 2.0, min: 1.0, max: 5.0, step: 0.25 },
  bossGoldValue: { value: 100, min: 10, max: 1000, step: 10 },
  bossExpValue: { value: 200, min: 10, max: 2000, step: 10 },

  // Fog of war
  fogColor: { value: 0x000000, min: 0, max: 0xffffff, step: 0x111111 }, // not used as tune directly, stored as hex
  fogRadius: { value: 220, min: 80, max: 600, step: 20 }, // pixels cleared around player
  fogFadeSpeed: { value: 2.0, min: 0.1, max: 10, step: 0.1 }, // seconds for fog to return

  // Visual
  damageFloatTime: { value: 1.0, min: 0.3, max: 3, step: 0.1 }, // seconds damage text floats
  flashTime: { value: 0.15, min: 0.05, max: 1, step: 0.05 }, // seconds hit flash lasts
  shakeTime: { value: 0.25, min: 0.05, max: 1, step: 0.05 }, // seconds screen shake on big hit

  // Stamina (thể lực)
  staminaMax: { value: 100, min: 20, max: 500, step: 10 },
  staminaPerChapter: { value: 10, min: 0, max: 100, step: 5 }, // cost per chapter attempt (kept for reference)
  staminaPerLevel: { value: 5, min: 0, max: 100, step: 5 }, // cost per level/副本 cleared
  staminaRegenPerSec: { value: 5, min: 0, max: 50, step: 1 },

  // Chapters & levels
  levelsPerChapter: { value: 3, min: 1, max: 10, step: 1 }, // số level trong mỗi chapter
  levelGoalEnemies: { value: 5, min: 1, max: 30, step: 1 }, // số quái cần tiêu diệt mỗi level

  // Touch damage (quái chạm nhân vật)
  touchDamageCooldown: { value: 0.5, min: 0.1, max: 2, step: 0.1 }, // giây giữa các lần trừ máu va chạm
  touchDamageAmount: { value: 1, min: 0, max: 10, step: 1 }, // máu trừ mỗi lần va chạm (quái trung)
  touchDamageSmall: { value: 1, min: 0, max: 10, step: 1 }, // quái nhỏ: ít máu nhất
  touchDamageLarge: { value: 2, min: 0, max: 10, step: 1 }, // quái lớn: nhiều máu hơn
  touchDamageBoss: { value: 3, min: 0, max: 20, step: 1 }, // boss: nhiều máu nhất

  // Equipment (trang bị): mũ, nón, nhẫn, vòng tay, quần áo
  equipDropChance: { value: 0.15, min: 0, max: 1, step: 0.05 }, // xác suất rơi trang bị khi đánh chết quái
  equipBonusHat: { value: { hp: 10, dmg: 0, speed: 0 }, min: 0, max: 100, step: 1 },
  equipBonusHat2: { value: { hp: 5, dmg: 2, speed: 0 }, min: 0, max: 100, step: 1 }, // nón
  equipBonusRing: { value: { hp: 0, dmg: 6, speed: 0 }, min: 0, max: 100, step: 1 },
  equipBonusBracelet: { value: { hp: 0, dmg: 3, speed: 5 }, min: 0, max: 100, step: 1 },
  equipBonusClothing: { value: { hp: 25, dmg: 0, speed: 0 }, min: 0, max: 100, step: 1 },

  // Skills (2 kỹ năng cơ bản: 1 bị động, 1 chủ động tùy nhân vật)
  skillPassiveCritBonus: { value: 0.25, min: 0, max: 1, step: 0.05 }, // bị động:Crit chance thêm khi máu dưới 50%
  skillActiveDmgMult: { value: 3.0, min: 1, max: 10, step: 0.5 }, // chủ động:Damage nhấn đòn (×) cho mage
  skillActiveTankerBonus: { value: 2.0, min: 1, max: 10, step: 0.5 }, // chủ động tanker:Tăng dame ()
  skillActiveHealPct: { value: 0.30, min: 0, max: 1, step: 0.05 }, // chủ động support:Hồi % maxHp
  skillActiveCooldown: { value: 5.0, min: 1, max: 30, step: 0.5 }, // chủ động:Cooldown (giây)
};
