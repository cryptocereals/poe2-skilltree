export const THEORYCRAFT_REWORKS = [
  {
    id: "tc-warbringer-nebuloch-endurance-crit",
    title: "Nebuloch Auto-Crit Double-Endurance Slam Warbringer",
    author: "Theorycraft · 1.0.0",
    updated: "Dec 8, 2026",
    patch: "1.0",
    era: "theorycraft",
    className: "Warrior",
    ascendancy: "Warbringer",
    role: "Theorycraft · Boss Crusher",
    favorites: "1.0 Broken",
    skills: ["Nebuloch", "Serpent's Egg", "Break Endurance", "Earthshatter", "Ancestral Spirit Turtle"],
    verdict: "theorycraft",
    verdictReason:
      "Turns reworked Nebuloch ('Attacks consume an Endurance Charge to Critically Hit') into a 100%-Crit Slam monster without spending a single passive point on Crit Chance—fueled by reworked Serpent's Egg + Break Endurance + Warbringer's buffed Ancestral Spirits!",
    engineLoop:
      "Nebuloch guarantees a Critical Hit whenever you consume an Endurance Charge (at the cost of 100 Chaos DoT/sec per charge, easily neutralized by 75% Chaos Res + Life Regen or Warbringer's Wooden Wall/Armour). In 1.0, Break Endurance grants an Endurance Charge on Armour Break, Ancestral Spirit Turtle grants an Endurance Charge every 6s, Boneshatter grants Endurance Charges on Stun, and reworked Serpent's Egg DOUBLES every Endurance Charge gained (+1 extra charge)—giving you infinite 100% Crit Earthshatter (6–9 pillars) + Ancestral Jade Hulk (+25% Aftershock) nukes!",
    mappingPlaystyle:
      "Leap into packs, Armour Break with one swing to generate 2 Endurance Charges (Break Endurance + Serpent's Egg), and detonate guaranteed-Crit Earthshatter slams that clear screens while Ancestral Jade Hulk triggers bonus Aftershocks.",
    bossingPlaystyle:
      "Drop your Ancestral Spirit Turtle + Jade Hulk + Jadecaster (+20% Phys taken on Pin) totems, stack 75% Chaos Res + Regen to ignore Nebuloch's degen, and chain 100%-guaranteed-Crit Earthshatter / Supercharged Slams funded by infinite doubled Endurance Charges.",
    improvements: [
      "Core 1.0 Uniques: Reworked Nebuloch Execratus Hammer + reworked Serpent's Egg (doubles Endurance Charge gain!) + Kaom's Roots (+302 Life).",
      "Core 1.0 Ascendancy: Answered Call (Ancestral Spirit Turtle + Jade Hulk +25% Aftershock + Jadecaster +20% Phys taken) + Wooden Wall (30% hit redirect).",
      "Key Supports: Break Endurance + Brutality II (30% Extra Phys) + pure Crit Damage Bonus stacking (zero Crit Chance needed!).",
    ],
    matchers: [
      { re: /Reworked Unique item: Nebuloch/i },
      { re: /Reworked Unique item: Serpent's Egg/i },
      { re: /The Ancestral Spirit Turtle/i },
      { re: /The Ancestral Jade Hulk/i },
      { re: /^Earthshatter:/i },
    ],
  },
  {
    id: "tc-infernalist-hellhound-umbilicus-zoo",
    title: "Umbilicus Immortalis Unkillable Hellhound & Demon Magus Infernalist",
    author: "Theorycraft · 1.0.0",
    updated: "Dec 8, 2026",
    patch: "1.0",
    era: "theorycraft",
    className: "Witch",
    ascendancy: "Infernalist",
    role: "Theorycraft · Starter / Bossing",
    favorites: "1.0 New",
    skills: ["Loyal Pack", "Vassal of K'Tash", "Umbilicus Immortalis", "Siegebreaker", "The Watcher in the Dark"],
    verdict: "theorycraft",
    verdictReason:
      "Combines all three brand-new 1.0 Infernalist Minion nodes (Loyal Pack = 3 Infernal Hounds + Command Skill, Vassal of K'Tash = Reviving Demon Magus, Infernal Covenant) with reworked Umbilicus Immortalis so your minions literally CANNOT DIE during boss bursts!",
    engineLoop:
      "1.0 rebuilt Infernalist into a premier summoner: Loyal Pack adds 2 extra Infernal Hounds (3 total!) with an explosive charge Command Skill, Vassal of K'Tash summons a Reviving Demon Magus that casts your socketed Spells, and Crazed Minions grants 40% More Damage after revive. Reworked Umbilicus Immortalis makes your Life Flask apply to Minions AND makes Minions unkillable while affected—letting you sustain Crazed Minions / Demon Magus uptime through pinnacle boss AoEs while The Watcher in the Dark adds +133 Spirit and +1 all Minion Skills.",
    mappingPlaystyle:
      "Run forward while 3 Infernal Hounds + Demon Magus + Siegebreaker caustic/fire trails obliterate packs; tap the Hellhound Command Skill on rares to make all 3 hounds charge and explode in sync.",
    bossingPlaystyle:
      "Activate your Infernal Covenant area buff, command your 3 Loyal Pack Hellhounds to charge-explode, and press your Life Flask (Umbilicus Immortalis) whenever the boss winds up a wipe mechanic so your entire zoo stays alive at 100% DPS uptime.",
    improvements: [
      "Core 1.0 Ascendancy: Loyal Pack (3 Hounds + Command Skill) + Vassal of K'Tash (Reviving Demon Magus) + Infernal Covenant.",
      "Core 1.0 Uniques: Reworked Umbilicus Immortalis (Minions cannot die during Life Flask!) + The Watcher in the Dark (+133 Spirit, +1 Minion Skills) + Siegebreaker.",
      "Key Supports: Crazed Minions (40% More Damage after revive) + Arbiter's Reach (10% Life Guard).",
    ],
    matchers: [
      { re: /Loyal Pack, which grants Summon 2 additional Infernal Hounds/i },
      { re: /Vassal of K'Tash/i },
      { re: /Infernal Covenant/i },
      { re: /Reworked Unique item: Umbilicus Immortalis/i },
      { re: /New Unique item: (?:Siegebreaker|The Watcher in the Dark)/i },
    ],
  },
  {
    id: "tc-blood-mage-windscream-dominate-exsanguinate",
    title: "Windscream Zero-Delay Dominate & Exsanguinate Blood Mage",
    author: "Theorycraft · 1.0.0",
    updated: "Dec 8, 2026",
    patch: "1.0",
    era: "theorycraft",
    className: "Witch",
    ascendancy: "Blood Mage",
    role: "Theorycraft · Endgame",
    favorites: "1.0 Rework",
    skills: ["Exsanguinate", "Dominate", "Blood Reservoir", "Windscream", "Blood Price"],
    verdict: "theorycraft",
    verdictReason:
      "The true 1.0 replacement for dead Gore Spike Blood Mage: pairs Blood Mage's brand-new Dominate curse + chaining Exsanguinate + Blood Reservoir with reworked Windscream (ZERO Curse Activation Delay!) and Blood Price.",
    engineLoop:
      "Dominion of Blood's Dominate normally has a short activation delay before cursing and raising slain monsters as your minions—reworked Windscream ('Curses have no Activation Delay') removes that clunkiness completely! Every pack you tag with instant Dominate + chaining Exsanguinate tendrils immediately rises as dominated minions, while Blood Price starts every enemy in Presence missing 10% Life, reworked Ligurium Talisman bridges Life→ES, and Sanguine Tides' Blood Reservoir banks excess Life for huge sustain.",
    mappingPlaystyle:
      "Tap instant zero-delay Dominate (Windscream) onto packs and sweep with chaining Exsanguinate tendrils—slain mobs immediately rise as an expanding dominated army that snowballs through the entire map.",
    bossingPlaystyle:
      "Keep reworked Blood Boil (0.2–0.3% Corrupted Blood scaling) and instant Vulnerability/Dominate active, bank Life in Blood Reservoir for emergency recovery, and pump Brutality II (30% Extra Phys) + Controlled Destruction (30% More Hit) Exsanguinate into the boss.",
    improvements: [
      "Core 1.0 Uniques: Reworked Windscream (zero Curse activation delay!) + Blood Price (+180–220 Life, enemies missing 10% Life) + Ligurium Talisman.",
      "Core 1.0 Ascendancy: Dominion of Blood (Dominate) + Blood Barbs (Exsanguinate) + Sanguine Tides (Blood Reservoir) + reworked Blood Boil.",
      "Key Supports: Brutality II (30% Extra Phys) + Controlled Destruction (30% More Hit).",
    ],
    matchers: [
      { re: /Dominion of Blood/i },
      { re: /The Blood Barbs Ascendancy/i },
      { re: /The Sanguine Tides Ascendancy/i },
      { re: /Reworked Unique item: Windscream/i },
      { re: /Reworked Unique item: Blood Price/i },
    ],
  },
  {
    id: "tc-chayula-keeper-of-the-flame",
    title: "Order of the Keepers & Dreamer's Path Chaos-Freeze Chayula",
    author: "Theorycraft · 1.0.0",
    updated: "Dec 8, 2026",
    patch: "1.0",
    era: "theorycraft",
    className: "Monk",
    ascendancy: "Acolyte of Chayula",
    role: "Theorycraft · Endgame",
    favorites: "1.0 Rework",
    skills: ["Order of the Keepers", "Dreamer's Path", "Unravelling", "Pandemonius", "The Dancing Mirage"],
    verdict: "theorycraft",
    verdictReason:
      "Exploits Acolyte of Chayula's brand-new 1.0 tag-team engine: a Quarterstaff-wielding Keeper of the Flame Companion, Dreamer's Path body-explosion teleport swap, and deterministic Chaos→Freeze via Unravelling + Pandemonius.",
    engineLoop:
      "Order of the Keepers summons a Companion that executes your socketed Quarterstaff Attacks, while Shared Teachings grants Dreamer's Path—letting you swap positions with your Keeper and explode the body left behind! Picking Unravelling's Chaos→Freeze branch turns both your and your Keeper's Chaos hits into Freeze buildup, which activates reworked Pandemonius and locks bosses in place while reworked The Dancing Mirage adds retrace teleport mobility.",
    mappingPlaystyle:
      "Send your Keeper of the Flame charging into the next pack with Quarterstaff skills, then hit Dreamer's Path to swap places and detonate your old body—freezing and shattering the entire screen with Chaos-Freeze.",
    bossingPlaystyle:
      "Flank bosses with your Keeper of the Flame, build rapid Chaos-Freeze via Unravelling + Persistent Minion Quality (now scaling Commanded skills), and weave Dreamer's Path swaps to dodge slams while exploding your decoy right on the boss.",
    improvements: [
      "Core 1.0 Ascendancy: Order of the Keepers + Shared Teachings (Dreamer's Path) + Unravelling (Chaos→Freeze) + Chayula's Gift (20% Phys→Chaos).",
      "Core 1.0 Uniques: Reworked Pandemonius + The Dancing Mirage + Umbilicus Immortalis (unkillable Keeper during Life Flask).",
      "Key Supports: Crazed Minions + Herald of the Dreamer (Decay pops).",
    ],
    matchers: [
      { re: /Order of the Keepers/i },
      { re: /Shared Teachings/i },
      { re: /Your Chaos Damage also contributes to Freeze Buildup/i },
      { re: /Reworked Unique item: The Dancing Mirage/i },
      { re: /Reworked Unique item: Pandemonius/i },
    ],
  },
  {
    id: "tc-invoker-elemental-expression-unbound",
    title: "Elemental Expression Attack-Trigger Unbound Invoker",
    author: "Theorycraft · 1.0.0",
    updated: "Dec 8, 2026",
    patch: "1.0",
    era: "theorycraft",
    className: "Monk",
    ascendancy: "Invoker",
    role: "Theorycraft · All-Content",
    favorites: "1.0 Quad-Buff",
    skills: ["Elemental Expression", "Unbound Avatar", "I am the Blizzard", "I am the Thunder", "Pandemonius"],
    verdict: "theorycraft",
    verdictReason:
      "Builds around Invoker's massive 1.0 quadruple buff: Elemental Expression is now an ATTACK (95–296% base damage Fiery Explosion!), Unbound Avatar jumped to 50% more Elemental Damage, and Blizzard/Thunder both jumped to 15% Extra Cold/Lightning!",
    engineLoop:
      "Because Elemental Expression was reworked into an Attack in 1.0 (100% Phys→Fire, 95–296% base damage), it now scales directly with your Quarterstaff weapon damage, Attack Crit, Elemental Conflux (20% more Elemental Attack), AND both I am the Blizzard (15% Extra Cold) + I am the Thunder (15% Extra Lightning)! Activating Unbound Avatar adds 50% MORE Elemental Damage and forces every hit to contribute to Shock, Ignite, Chill, and Freeze simultaneously.",
    mappingPlaystyle:
      "Blitz packs with fast high-crit Ice Strike / Tempest Flurry—every crit triggers Attack-scaled Elemental Expression Fiery Explosions that scale off your weapon and blow up entire screens alongside Herald of Ice/Thunder.",
    bossingPlaystyle:
      "Drop Tempest Bell, activate Unbound Avatar (50% more Elemental Damage + omni-ailments), freeze the boss for Pandemonius Cold Res bypass, and machine-gun Attack-scaled Elemental Expression procs into the bell and boss simultaneously.",
    improvements: [
      "Core 1.0 Ascendancy: Reworked Elemental Expression (now an Attack!) + Unbound Avatar (50% more Ele) + I am the Blizzard (15%) + I am the Thunder (15%).",
      "Core 1.0 Uniques: Reworked Pandemonius + Blue Flame Bracers + Protect me from Harm (penalty cut to 25% less Evasion).",
      "Key Supports: Elemental Conflux (20% more Elemental Attack) + Catalysing Elements (0.5s CD).",
    ],
    matchers: [
      { re: /The Elemental Expression Skill/i },
      { re: /The Unbound Avatar Skill/i },
      { re: /The I am the Blizzard\.\.\. Ascendancy/i },
      { re: /The I am the Thunder\.\.\. Ascendancy/i },
      { re: /Protect me from Harm Ascendancy/i },
    ],
  },
  {
    id: "tc-smith-molten-forge-living-weapon",
    title: "Molten Forge & Living Weapon 400% Fire-on-Hit Smith of Kitava",
    author: "Theorycraft · 1.0.0",
    updated: "Dec 8, 2026",
    patch: "1.0",
    era: "theorycraft",
    className: "Warrior",
    ascendancy: "Smith of Kitava",
    role: "Theorycraft · Bossing",
    favorites: "1.0 Buffed",
    skills: ["Molten Forge", "Living Weapon", "Heat of the Forge", "Molten Blast", "Xoph's Blood"],
    verdict: "theorycraft",
    verdictReason:
      "Combines 1.0's brand-new Mace skill Molten Forge with Smith of Kitava's buffed Living Weapon (+50% more damage) and Heat of the Forge (now scaling socketed Fire Spells up to 400% increased damage at Lv20!).",
    engineLoop:
      "Heat of the Forge's 1.0 buff gives socketed Fire Spells 20–400% increased damage (plus 0–30% quality scaling), effectively giving a melee Warrior a free spellcaster's entire passive tree worth of Spell Damage! Molten Blast (now 100% Attack Speed + Ignite Breaks Armour) strips boss Armour automatically while Molten Forge + Living Weapon (+50% more damage Manifest Weapon) hammer bosses under Xoph's Blood's Avatar of Fire & Fire mitigation.",
    mappingPlaystyle:
      "Launch 100%-AS Molten Blast magma waves and slam Molten Forge into packs—every hit procs 400%-scaled Fire Spells from Heat of the Forge while your buffed Living Weapon cleaves stragglers.",
    bossingPlaystyle:
      "Ignite with Molten Blast to auto-break boss Armour (triggering Break Endurance for max Endurance Charges), summon your 50%-buffed Living Weapon, and alternate Molten Forge + Forge Hammer to rain continuous 400%-scaled Fire Spell on Hit bursts.",
    improvements: [
      "Core 1.0 Ascendancy: Heat of the Forge (20–400% increased Fire Spell on Hit) + Living Weapon (+50% more Manifest Weapon damage).",
      "Core 1.0 Skills: New Mace Skill Molten Forge + buffed Molten Blast (100% AS, Ignite Breaks Armour) + Forge Hammer (100% AS).",
      "Core 1.0 Uniques: Reworked Xoph's Blood + Ashrend + Birth of Fury + Radiant Grief.",
    ],
    matchers: [
      { re: /New Mace Skill: Molten Forge/i },
      { re: /Heat of the Forge Ascendancy/i },
      { re: /Living Weapon Ascendancy/i },
      { re: /^Molten Blast:/i },
      { re: /Reworked Unique item: Xoph's Blood/i },
    ],
  },
  {
    id: "tc-warbringer-ancestral-spirits-totem",
    title: "Answered Call & Wooden Wall Immortal Totem Warbringer",
    author: "Theorycraft · 1.0.0",
    updated: "Dec 8, 2026",
    patch: "1.0",
    era: "theorycraft",
    className: "Warrior",
    ascendancy: "Warbringer",
    role: "Theorycraft · Hardcore Tank",
    favorites: "1.0 Buffed",
    skills: ["Answered Call", "Wooden Wall", "Turtle Charm", "Earthshatter", "Obern's Bastion"],
    verdict: "theorycraft",
    verdictReason:
      "Stacks EVERY 1.0 Warbringer defensive and totem buff into an HC-immortal juggernaut: Wooden Wall (30% hit redirect to Totem), Turtle Charm (only 15% blocked damage), 8% small Block nodes, and all 4 buffed Ancestral Spirits!",
    engineLoop:
      "Wooden Wall now shunts 30% of ALL Hit Damage onto your nearest Totem (up from 20%), Turtle Charm cuts blocked hit damage taken to 15% (down from 20%), and small Block nodes jumped to 8% (from 6%). Meanwhile Answered Call's Ancestral Spirits now grant +25% Surpassing Aftershock chance (Jade Hulk), +20% Phys taken on Pin (Jadecaster), Strike Splash (Warhorn), and passive Endurance Charges every 6s (Spirit Turtle)!",
    mappingPlaystyle:
      "Shield Charge / Leap Slam between packs dropping Ancestral Warrior Totems—Earthshatter (6–9 pillars) + Warhorn Strike Splash + Jade Hulk Aftershocks erase screens while 30% of incoming hits vanish into your totems.",
    bossingPlaystyle:
      "Plant all Ancestral Spirits around the boss so Jadecaster pins for +20% Phys taken and Spirit Turtle feeds permanent Endurance Charges; block slams with Turtle Charm (15% dmg) + Obern's Bastion while totems + Earthshatter grind down any Uber boss safely.",
    improvements: [
      "Core 1.0 Ascendancy: Wooden Wall (30% redirect) + Turtle Charm (15% blocked hit) + Answered Call (all 4 buffed Ancestral Spirits).",
      "Core 1.0 Uniques: Reworked Obern's Bastion + Kaom's Roots (+302 Life, no knockback) + Tidebreaker (140–180% Phys) or Aegis Aurora.",
      "Core 1.0 Skills: Earthshatter (6–9 pillars) + Shield Wall (1s BAT) + Boneshatter (Endurance Charges on Stun).",
    ],
    matchers: [
      { re: /The Wooden Wall Ascendancy/i },
      { re: /The Turtle Charm Ascendancy/i },
      { re: /Ancestral Jade Hulk/i },
      { re: /The Ancestral Jadecaster/i },
      { re: /Reworked Unique item: Obern's Bastion/i },
    ],
  },
  {
    id: "tc-titan-earthbreaker-molten-forge",
    title: "Earthbreaker 35% Double-Aftershock Molten Forge Titan",
    author: "Theorycraft · 1.0.0",
    updated: "Dec 8, 2026",
    patch: "1.0",
    era: "theorycraft",
    className: "Warrior",
    ascendancy: "Titan",
    role: "Theorycraft · Bossing",
    favorites: "1.0 Buffed",
    skills: ["Earthbreaker", "Molten Forge", "Earthshatter", "Tidebreaker", "Kaom's Roots"],
    verdict: "theorycraft",
    verdictReason:
      "Weaponizes Titan's 1.0 Earthbreaker buff (35% Surpassing chance for an additional Aftershock, up from 25%) with the new Mace skill Molten Forge, 6–9 pillar Earthshatter, and reworked Tidebreaker.",
    engineLoop:
      "Surpassing Aftershock chance on Earthbreaker jumping from 25% → 35% means stacking Aftershock chance on tree/supports reliably procs DOUBLE Aftershocks on your biggest slams! Pair with reworked Tidebreaker (140–180% Phys + huge Heavy Stun) and Kaom's Roots (+302 Life + knockback immunity) so you can stand still and chain stunned-boss Aftershock nukes.",
    mappingPlaystyle:
      "Leap Slam into pack centers and press one Earthshatter or Molten Forge—35% Surpassing Aftershocks trigger cascading second/third waves that wipe entire screens.",
    bossingPlaystyle:
      "Build Heavy Stun rapidly with Tidebreaker + Boneshatter (gaining Endurance Charges on Stun), then unload Seismic Cry-empowered Molten Forge + Earthshatter during the stun window for double-Aftershock boss deletion.",
    improvements: [
      "Core 1.0 Buffs: Earthbreaker 35% Surpassing Aftershock chance + Earthshatter 6–9 Earthen Pillars + new Mace Skill Molten Forge.",
      "Core 1.0 Uniques: Reworked Tidebreaker (140–180% Phys) + Kaom's Roots (+302 Life, no knockback) + Abyssus.",
      "Key Supports: Brutality II (30% Extra Phys) + Break Endurance.",
    ],
    matchers: [
      { re: /The Earthbreaker Ascendancy/i },
      { re: /New Mace Skill: Molten Forge/i },
      { re: /^Earthshatter:/i },
      { re: /Reworked Unique item: Tidebreaker/i },
      { re: /New Unique item: Kaom's Roots/i },
    ],
  },
  {
    id: "tc-sorceress-solerai-byrnabas-tornado",
    title: "Spirits of Solerai & Byrnabas Tornado Auto-Bomber Stormweaver",
    author: "Theorycraft · 1.0.0",
    updated: "Dec 8, 2026",
    patch: "1.0",
    era: "theorycraft",
    className: "Sorceress",
    ascendancy: "Stormweaver",
    role: "Theorycraft · Auto-Mapper",
    favorites: "1.0 New",
    skills: ["Spirits of Solerai", "Byrnabas", "Catalysing Elements", "The Everlasting Gaze", "Stone of Lazhwar"],
    verdict: "theorycraft",
    verdictReason:
      "Pairs the brand-new 1.0 Sorceress Persistent Skill Spirits of Solerai with reworked Byrnabas (Storm Caster Tornadoes) and Catalysing Elements (0.5s CD) for a walking auto-bomber that exploits 1.0's triple-ground Wind buff.",
    engineLoop:
      "Reworked Byrnabas spawns Storm Caster Tornadoes that automatically benefit from 1.0's Wind rule (gaining bonuses from all 3 Elemental Ground surfaces at once!). Spirits of Solerai adds persistent Sorceress elemental scaling, Controlled Destruction gives 30% More Hit Damage, and reworked Stone of Lazhwar (Mana Block) + The Everlasting Gaze (Zealot's Oath + Blessing of Lunaris) create a rock-solid Mana/ES tank.",
    mappingPlaystyle:
      "Walk through maps keeping Spirits of Solerai active—Byrnabas Storm Caster Tornadoes and Catalysing Elements procs auto-clear packs around you while you pick up loot effortlessly.",
    bossingPlaystyle:
      "Lay Chilled + Shocked + Ignited ground beneath the boss so Byrnabas Tornadoes pick up triple Elemental Ground infusions, drop Conductivity + Sigil of Power, and weave Empowered Sparks I / Arc between movement.",
    improvements: [
      "Core 1.0 Uniques: Reworked Byrnabas (Storm Caster) + The Everlasting Gaze + Stone of Lazhwar (Mana Block).",
      "Core 1.0 Skills: New Sorceress Persistent Skill Spirits of Solerai + Spark / Orb of Storms.",
      "Key Supports: Catalysing Elements (0.5s CD) + Controlled Destruction (30% More Hit).",
    ],
    matchers: [
      { re: /New Sorceress Persistent Skill: Spirits of Solerai/i },
      { re: /Reworked Unique item: Byrnabas/i },
      { re: /^Catalysing Elements:/i },
      { re: /The Everlasting Gaze/i },
      { re: /Reworked Unique item: Stone of Lazhwar/i },
    ],
  },
  {
    id: "tc-tactician-double-glory-deathblow",
    title: "Double-Glory Banner & Deathblow Siege Tactician",
    author: "Theorycraft · 1.0.0",
    updated: "Dec 8, 2026",
    patch: "1.0",
    era: "theorycraft",
    className: "Mercenary",
    ascendancy: "Tactician",
    role: "Theorycraft · Bossing / Mapper",
    favorites: "1.0 Rework",
    skills: ["Whoever Pays Best", "Deathblow", "The Infinite Pursuit", "Supporting Fire", "Banners"],
    verdict: "theorycraft",
    verdictReason:
      "Reinvents Tactician around 1.0's reworked Whoever Pays Best (Skills store up to DOUBLE maximum Glory) + reworked Deathblow (Reaper's Touch per slain Rare/Unique Power + Culling Strike) + The Infinite Pursuit.",
    engineLoop:
      "Instead of defunct multi-Banner stacking, 1.0 Whoever Pays Best lets you bank 200% Glory on Banners and Glory skills—meaning you enter every boss or breach with double-charged Banner uptime. Reworked Deathblow gloves grant Culling Strike AND stack Reaper's Touch from every slain Rare/Unique's Power, snowballing map clear and boss execution, while reworked The Infinite Pursuit (+25% MS while afflicted by an Ailment) fuels high-tempo mapping.",
    mappingPlaystyle:
      "Blast packs with Crossbow bolts + Supporting Fire—Deathblow culls rares instantly and stacks Reaper's Touch buffs while banking 200% Glory so every ritual/breach gets an instant mega-Banner.",
    bossingPlaystyle:
      "Walk into the boss arena with 200% banked Glory from Whoever Pays Best, slam down a supercharged Banner, break Armour, and execute the boss below Cull threshold via Deathblow.",
    improvements: [
      "Core 1.0 Ascendancy: Reworked Whoever Pays Best (200% max Glory storage) + Tactician Banner/Pin nodes.",
      "Core 1.0 Uniques: Reworked Deathblow (Reaper's Touch + Culling Strike) + The Infinite Pursuit (+25% MS while afflicted) + Pragmatism.",
      "Key Supports: Brutality II (30% Extra Phys) + Elemental Conflux.",
    ],
    matchers: [
      { re: /The Whoever Pays Best Ascendancy/i },
      { re: /Reworked Unique item: Deathblow/i },
      { re: /Reworked Unique item: The Infinite Pursuit/i },
      { re: /Reworked Unique item: Pragmatism/i },
    ],
  },
  {
    id: "tc-oracle-first-sting-dustbloom-totems",
    title: "First Sting Poison & Harmony Within Totem Oracle",
    author: "Theorycraft · 1.0.0",
    updated: "Dec 8, 2026",
    patch: "1.0",
    era: "theorycraft",
    className: "Druid",
    ascendancy: "Oracle",
    role: "Theorycraft · Safe Mapper",
    favorites: "1.0 Buffed",
    skills: ["The Unseen Path", "Harmony Within", "Dustbloom", "Windscream", "Temporal Chains"],
    verdict: "theorycraft",
    verdictReason:
      "Sidesteps Oracle's Forced Outcome crit nerf completely by building around 1.0's TWO Oracle buffs: First Sting (via The Unseen Path: 50% Poison chance + 30% Poison Magnitude!) and Harmony Within (+50% Totem Cost Efficiency) + reworked Dustbloom!",
    engineLoop:
      "While everyone panicked over Forced Outcome's 50% crit penalty, GGG quietly buffed Oracle's First Sting notable (revealed by The Unseen Path) to 50% Poison chance vs non-Poisoned enemies + 30% Poison Magnitude AND gave Harmony Within 50% increased Cost Efficiency of Skills used by Totems! Pairing Spell/Plant Totems with reworked Dustbloom (up to 10 Fragile Regrowth = 5% max Life Regen/sec + 100% Mana Regen as long as you avoid hits!) lets totems tank and poison everything while you never get hit.",
    mappingPlaystyle:
      "Drop Poison Plant / Spell Totems ahead of packs and dodge stray projectiles to maintain 10/10 Dustbloom Fragile Regrowth stacks (5% Life/s + 100% Mana Regen) while First Sting + Accelerated Growth II melt screens.",
    bossingPlaystyle:
      "Surround the boss with cheap Harmony Within Totems (+50% Cost Efficiency), apply zero-delay Despair + Temporal Chains (Windscream, 8.4–9s duration) to extend First Sting's 30%-magnitude Poisons, and kite cleanly to keep Dustbloom stacked.",
    improvements: [
      "Core 1.0 Ascendancy: The Unseen Path → First Sting (50% Poison chance, 30% Poison Magnitude) + Harmony Within (50% Totem Cost Efficiency).",
      "Core 1.0 Uniques: Reworked Dustbloom (5% Life Regen + 100% Mana Regen at 10 stacks) + Windscream (zero-delay Temporal Chains).",
      "1.0 Buffs: Temporal Chains (8.4–9s) + Accelerated Growth II (2.5m explosion).",
    ],
    matchers: [
      { re: /The First Sting Notable Passive Skill/i },
      { re: /The Harmony Within Ascendancy/i },
      { re: /Reworked Unique item: Dustbloom/i },
      { re: /Reworked Unique item: Windscream/i },
      { re: /^Temporal Chains:/i },
    ],
  },
];
