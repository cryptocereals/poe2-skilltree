export const THEORYCRAFT_CLASSES = [
  {
    id: "tc-chayula-benevolence-chaos-ignite",
    title: "Benevolence Chaos-Ignite Crit Acolyte of Chayula",
    author: "Theorycraft · 1.0.0",
    updated: "Dec 8, 2026",
    patch: "1.0",
    era: "theorycraft",
    className: "Monk",
    ascendancy: "Acolyte of Chayula",
    role: "Theorycraft · Pinnacle Bossing",
    favorites: "1.0 Broken",
    skills: ["Benevolence", "Unravelling", "Radiant Grief", "Herald of Chayula", "Charged Slash"],
    verdict: "theorycraft",
    verdictReason:
      "Abuses the single nastiest hidden item-ascendancy combo in 1.0: Benevolence Commander Sword (+10.74% Base Crit, 144–295 flat Chaos, 212% increased Ignite Magnitude, Chaos Incarnate) paired with Acolyte of Chayula's reworked Unravelling (Chaos Damage contributes to Flammability & Ignite Magnitude) + Radiant Grief!",
    engineLoop:
      "Benevolence has +10.74% base Critical Hit Chance (practically guaranteed crits with minimal tree investment), massive flat Chaos, and +212% Ignite Magnitude—normally wasted on a Chaos sword. Acolyte of Chayula's 1.0 Unravelling multi-choice node makes ALL Chaos Damage contribute directly to Flammability & Ignite Magnitude, while reworked Radiant Grief converts Light Radius stacking into even more Ignite Magnitude, and Chayula's Gift mitigates 20% Phys taken as Chaos.",
    mappingPlaystyle:
      "Dash-cleave packs with Slicing Winds / Cyclone or fast Sword strikes—every crit triggers Herald of Chayula Decay explosions AND giant Chaos-scaled Ignites that proliferate across screens while Chayula's Gift + Evasion/ES keeps you safe.",
    bossingPlaystyle:
      "Apply Despair + Flammability + Withered, then charge a single guaranteed-crit Charged Slash / Worldcutter hit with Benevolence—the 144–295 flat Chaos + 212% weapon Ignite Magnitude + Radiant Grief Light Radius scaling drops a colossal Chaos-Ignite that melts boss phases while you kite.",
    improvements: [
      "Core 1.0 Uniques: Benevolence Commander Sword (+10.74% Crit, 144–295 Chaos, 212% Ignite Magnitude) + reworked Radiant Grief (Light Radius → Ignite Magnitude).",
      "Core 1.0 Ascendancy: Unravelling (Chaos→Ignite branch) + Herald of the Dreamer (Herald of Chayula Decay pops) + Chayula's Gift (20% Phys→Chaos).",
      "Key Supports: Combo Finisher I (40% More) + Candlemaker (30–50% Fire/Ignite scaling) + Temporal Chains (8.4–9s Ignite extension).",
    ],
    matchers: [
      { re: /New Unique item: Benevolence/i },
      { re: /Your Chaos Damage also contributes to Flammability and Ignite Magnitudes/i },
      { re: /Reworked Unique item: Radiant Grief/i },
      { re: /Herald of the Dreamer/i },
      { re: /Chayula's Gift Ascendancy/i },
    ],
  },
  {
    id: "tc-duelist-cyclone-worldcutter",
    title: "Cyclone & Worldcutter Soul-Eater Bleed/Impale Master at Arms",
    author: "Theorycraft · 1.0.0",
    updated: "Dec 8, 2026",
    patch: "1.0",
    era: "theorycraft",
    className: "Duelist",
    ascendancy: "Master at Arms",
    role: "Theorycraft · Speed Mapper",
    favorites: "1.0 New",
    skills: ["Cyclone", "Worldcutter", "Haemorrhage", "Hiltless", "Zerphi's Serape"],
    verdict: "theorycraft",
    verdictReason:
      "Pure Physical Duelist spin-to-win engine combining 1.0's Cyclone + Worldcutter + Haemorrhage with Hiltless / Abyssus and reworked Zerphi's Serape (Soul Eater) for absurd mapping attack speed and single-target Impale/Bleed nukes.",
    engineLoop:
      "Master at Arms scales Two-Hand Sword mastery + Bleed/Impale, while Brutality II grants 30% Extra Physical Damage and Break Endurance converts Armour Breaks into permanent Endurance Charges. Equipping reworked Zerphi's Serape gives Soul Eater on body armour—turning Cyclone into a hyper-speed blender in maps—while swapping to Abyssus (+250% Armour, 50% Crit) + Combo Finisher I (40% More) turns Worldcutter + Haemorrhage into a boss executioner.",
    mappingPlaystyle:
      "Hold Cyclone and carve straight through packs—every kill feeds Zerphi's Serape Soul Eater stacks, accelerating Cyclone spin rate and Rending Dash speed until you blur across the map while Gladiator's Prowess stays permanently capped.",
    bossingPlaystyle:
      "Spin around the boss with Cyclone + Perforate to strip Armour (triggering Break Endurance for max Endurance Charges) and stack Impale/Combo, then unleash a Combo-Finisher-boosted Worldcutter into Haemorrhage to pop massive Bleed/Impale burst.",
    improvements: [
      "Core 1.0 Uniques: Hiltless Arced Blade (99% Phys, 12% AS) + Zerphi's Serape (Soul Eater mapping chest) + Abyssus (+250% Armour, 50% Crit).",
      "Core 1.0 Skills: Cyclone (clear) + Worldcutter & Haemorrhage (bossing) + Perforate + Gladiator's Prowess.",
      "Key Supports: Brutality II (30% Extra Phys) + Break Endurance + Combo Finisher I (40% More).",
    ],
    matchers: [
      { re: /Added a new playable character class, the Duelist/i },
      { re: /New Ascendancy: The Master at Arms/i },
      { re: /New Skill: (?:Cyclone|Worldcutter|Haemorrhage)/i },
      { re: /New Unique item: (?:Hiltless|Abyssus)/i },
      { re: /Reworked Unique item: Zerphi's Serape/i },
    ],
  },
  {
    id: "tc-duelist-knight-oros-parry",
    title: "Arcane Parry & Oro's Sacrifice Ignite Counter-Knight",
    author: "Theorycraft · 1.0.0",
    updated: "Dec 8, 2026",
    patch: "1.0",
    era: "theorycraft",
    className: "Duelist",
    ascendancy: "The Knight",
    role: "Theorycraft · Bossing",
    favorites: "1.0 New",
    skills: ["Arcane Parry", "Blade Conduit", "Charged Slash", "Oro's Sacrifice", "Xoph's Blood"],
    verdict: "theorycraft",
    verdictReason:
      "Turns The Knight into an unkillable Fire counter-duelist around unused 1.0 Unique Oro's Sacrifice (248–384 pure Fire Sword) + reworked Xoph's Blood (Avatar of Fire + non-Fire taken as Fire) + The Leviathan.",
    engineLoop:
      "Oro's Sacrifice delivers enormous flat pure Fire damage without needing Phys-to-Fire conversion, letting reworked Xoph's Blood act purely as a defensive conversion engine (non-Fire taken as Fire, stacked with max Fire Res) plus Avatar of Fire. The Knight's Arcane Parry turns boss swings into empowered counter windows that feed directly into Charged Slash + Blade Conduit ignites boosted by Elemental Conflux (20% more Elemental Attack).",
    mappingPlaystyle:
      "Charge pack-to-pack with Rending Dash / Blade Plunge and cleave with Blade Conduit + Oro's Sacrifice; Birth of Fury leaves Ignited Ground behind you while The Leviathan (+30 Spirit, 230% Armour) powers full Herald of Ash + defensive reservations.",
    bossingPlaystyle:
      "Stand directly in front of pinnacle bosses, time Arcane Parry against telegraphed slams to trigger counter buffs, and immediately release a fully charged Charged Slash to inflict a huge pure-Fire Ignite while Xoph's Blood + max Fire Res trivializes incoming elemental damage.",
    improvements: [
      "Core 1.0 Uniques: Oro's Sacrifice Twilight Longsword (pure Fire) + reworked Xoph's Blood + The Leviathan (+30 Spirit, 230% Armour).",
      "Core 1.0 Skills: Arcane Parry + Blade Conduit + Charged Slash + Blade Plunge.",
      "Key Supports: Elemental Conflux (20% more Elemental Attack) + Candlemaker (30–50% Fire Damage) + Radiant Grief helm option.",
    ],
    matchers: [
      { re: /New Ascendancy: The Knight/i },
      { re: /New Skill: (?:Arcane Parry|Blade Conduit|Charged Slash)/i },
      { re: /New Unique item: Oro's Sacrifice/i },
      { re: /New Unique item: The Leviathan/i },
      { re: /Reworked Unique item: Xoph's Blood/i },
    ],
  },
  {
    id: "tc-duelist-slicing-winds-agnar",
    title: "Slicing Winds & Sand Scour Triple-Ground Sword Master at Arms",
    author: "Theorycraft · 1.0.0",
    updated: "Dec 8, 2026",
    patch: "1.0",
    era: "theorycraft",
    className: "Duelist",
    ascendancy: "Master at Arms",
    role: "Theorycraft · Endgame",
    favorites: "1.0 New",
    skills: ["Slicing Winds", "Sand Scour", "Sandblast", "Agnar", "Blue Flame Bracers"],
    verdict: "theorycraft",
    verdictReason:
      "Exploits 1.0's brand-new Wind rule—Wind skills now gain benefits from ALL THREE Elemental Ground Surfaces simultaneously—scaling level-based flat Cold from Agnar (3–5 Cold per Player Level + 5% Base Crit) into Cold + Ignite + Shock!",
    engineLoop:
      "At level 90, new Unique Agnar Vampiric Longsword provides 270–450 flat Cold Damage plus +5% Base Crit. Reworked Blue Flame Bracers lets all that Cold Damage also contribute to Ignite, while reworked Pandemonius shreds Frozen enemies' Cold Resistance. Layering Chilled + Ignited + Shocked ground underneath Sand Scour / Slicing Winds activates 1.0's triple-ground Wind multiplier simultaneously!",
    mappingPlaystyle:
      "Dash forward with Rending Dash leaving Birth of Fury Ignited Ground while Pandemonius Heart of Ice chills on approach; fire Slicing Winds and Sandblast waves that pick up multi-ground infusions and shatter entire corridors.",
    bossingPlaystyle:
      "Drop Chilled/Ignited/Shocked ground under the boss, freeze with Agnar's huge flat Cold to trigger Pandemonius Cold Res bypass, and channel Sand Scour + Slicing Winds boosted by Elemental Conflux (20% more Elemental Attack).",
    improvements: [
      "Core 1.0 Uniques: Agnar Vampiric Longsword (3–5 Added Cold per Level + 5% Base Crit) + Blue Flame Bracers + Pandemonius.",
      "Core 1.0 Skills: Slicing Winds + Sand Scour + Sandblast + Rending Dash.",
      "Key Supports: Elemental Conflux (20% more Elemental Attack) + Catalysing Elements (0.5s CD).",
    ],
    matchers: [
      { re: /New Skill: (?:Slicing Winds|Sand Scour|Sandblast)/i },
      { re: /New Unique item: Agnar/i },
      { re: /All Wind skills which can gain benefits from Elemental Ground Surfaces/i },
      { re: /Reworked Unique item: Blue Flame Bracers/i },
      { re: /Reworked Unique item: Pandemonius/i },
    ],
  },
  {
    id: "tc-shadow-infiltrator-multitrap",
    title: "Tri-Elemental Cluster Trap & Contingency Plan Infiltrator",
    author: "Theorycraft · 1.0.0",
    updated: "Dec 8, 2026",
    patch: "1.0",
    era: "theorycraft",
    className: "Shadow",
    ascendancy: "The Infiltrator",
    role: "Theorycraft · Bossing",
    favorites: "1.0 New",
    skills: ["Cluster Trap", "Fire Trap", "Freezing Trap", "Electrocution Trap", "Detonate"],
    verdict: "theorycraft",
    verdictReason:
      "Zero Trap guides exist on Mobalytics yet—builds the definitive 1.0 Infiltrator Trapper exploiting 20+ new Trap base types, Cluster Trap carpet-bombing, Contingency Plan, and Delayed Reaction hazard scaling.",
    engineLoop:
      "Infiltrator turns 20+ new Trap bases into a zero-reflect, pre-loadable boss deleter: Cluster Trap multiplies Fire Trap (Burning Ground), Freezing Trap (instant Freeze for Pandemonius), and Electrocution Trap (Electrocute lockdown), while Weaver's Trap + Contingency Plan + Detonate let you trigger entire minefields on demand with Controlled Destruction (30% More Hit) or Crit scaling.",
    mappingPlaystyle:
      "Hurl Cluster-supported Fire/Freezing Traps ahead of your stride and press Detonate (or let packs step into them)—enemies freeze, electrocute, and burn offscreen while you kite safely behind Gloomform / Briskwrap Evasion + Deflection.",
    bossingPlaystyle:
      "Pre-stack maximum Fire, Freezing, and Electrocution Traps on the boss spawn point with Delayed Reaction (2s base Hazard duration), then hit Detonate the instant the boss becomes targetable—locking the boss in Freeze → Electrocute while Contingency Plan triggers follow-up waves.",
    improvements: [
      "Core 1.0 Skills: Cluster Trap + Fire Trap + Freezing Trap + Electrocution Trap + Weaver's Trap + Contingency Plan + Detonate.",
      "Key Supports: Delayed Reaction (2s base Hazard duration) + Controlled Destruction (30% More Hit).",
      "Core 1.0 Uniques: Reworked Gloomform (100–150% Evasion/ES) + Briskwrap (Deflection Rating) + Pandemonius.",
    ],
    matchers: [
      { re: /New Ascendancy: The Infiltrator/i },
      { re: /Added over 20 Trap base item types/i },
      { re: /New Skill: (?:Cluster Trap|Fire Trap|Electrocution Trap|Detonate)/i },
      { re: /^Delayed Reaction:/i },
      { re: /Reworked Unique item: Gloomform/i },
    ],
  },
  {
    id: "tc-shadow-assassin-blade-vortex",
    title: "Blade Vortex & Ethereal Knives Soul-Eater Crit Assassin",
    author: "Theorycraft · 1.0.0",
    updated: "Dec 8, 2026",
    patch: "1.0",
    era: "theorycraft",
    className: "Shadow",
    ascendancy: "The Assassin",
    role: "Theorycraft · Speed Mapper",
    favorites: "1.0 New",
    skills: ["Blade Vortex", "Ethereal Knives", "Shadow Assault", "Zerphi's Serape", "Powertread"],
    verdict: "theorycraft",
    verdictReason:
      "Classic PoE Blade Vortex reborn for PoE 2 1.0 Assassin—pairs spinning Blade Vortex + Ethereal Knives with reworked Zerphi's Serape (Soul Eater) and Powertread (Power Leylines) for blistering map speed.",
    engineLoop:
      "Assassin's Crit scaling combines with 1.0 Dagger bases (or Winter's Bite for Cold BV + Pandemonius) and reworked Serpent's Egg (gain an additional Power Charge every time) + Powertread boots. Zerphi's Serape grants Soul Eater on body armour, letting you refresh max-stack Blade Vortex almost instantaneously as you dash through maps with Whirling Blades.",
    mappingPlaystyle:
      "Tap Blade Vortex to cap blades, then blitz through maps with Whirling Blades + Ethereal Knives—packs evaporate on contact with your spinning blades while Soul Eater ramps cast speed to absurd levels.",
    bossingPlaystyle:
      "Maintain max Blade Vortex stacks + Power Charges (via Serpent's Egg), pop Cloak of Darkness / Shroud to dodge telegraphed slams, and hug the boss with Shadow Assault + Ethereal Knives bursts during openings.",
    improvements: [
      "Core 1.0 Uniques: Zerphi's Serape (Soul Eater) + Serpent's Egg (double Power Charges) + Powertread (Power Leylines) + Winter's Bite / Benevolence.",
      "Core 1.0 Skills: Blade Vortex + Ethereal Knives + Whirling Blades + Cloak of Darkness / Shroud.",
      "Key Supports: Catalysing Elements (0.5s CD) + Controlled Destruction (non-crit variant).",
    ],
    matchers: [
      { re: /New Ascendancy: The Assassin/i },
      { re: /New Skill: (?:Blade Vortex|Ethereal Knives|Cloak of Darkness|Shroud)/i },
      { re: /Reworked Unique item: Zerphi's Serape/i },
      { re: /Reworked Unique item: Powertread/i },
      { re: /Reworked Unique item: Serpent's Egg/i },
    ],
  },
  {
    id: "tc-shadow-assassin-venom-sprint",
    title: "Viper Strike & Quatl's Molt Sprint-Venom Assassin",
    author: "Theorycraft · 1.0.0",
    updated: "Dec 8, 2026",
    patch: "1.0",
    era: "theorycraft",
    className: "Shadow",
    ascendancy: "The Assassin",
    role: "Theorycraft · Speed Mapper",
    favorites: "1.0 New",
    skills: ["Viper Strike", "Pestilent Volley", "Cobra Lash", "Quatl's Molt", "Temporal Chains"],
    verdict: "theorycraft",
    verdictReason:
      "Builds an entire Shadow Poison archetype around reworked Quatl's Molt (Serpent Bearer stores Venom while sprinting and unleashes it when you stop) + Shadow's new Poison Dagger suite + Windscream zero-delay Temporal Chains.",
    engineLoop:
      "Reworked Quatl's Molt turns movement itself into DPS: sprinting between packs with reworked Thunderstep boots banks Venom stacks, and stopping to strike unleashes a massive Poison nova. Combining this with Shadow's new Viper Strike, Viper's Bite, Pestilent Volley, and Cobra Lash—plus 1.0's buffed Temporal Chains (8.4–9s duration) applied instantly via Windscream—multiplies total Poison damage per stack.",
    mappingPlaystyle:
      "Sprint full-speed between packs with Thunderstep to bank Quatl's Molt Venom stacks; stop for a split second to fire Pestilent Volley / Cobra Lash—the Serpent Bearer detonation + Poison proliferation deletes the entire screen instantly.",
    bossingPlaystyle:
      "Apply instant Despair + Temporal Chains (Windscream, 8.4–9s duration), weave short sprints around boss telegraphs to bank Quatl's Molt Venom, and unload rapid Viper Strike + Poison Trap combos to cap Poison stacks.",
    improvements: [
      "Core 1.0 Uniques: Reworked Quatl's Molt (Serpent Bearer) + Thunderstep (MS + Evasion) + Windscream (zero-delay Temporal Chains).",
      "Core 1.0 Skills: Viper Strike + Viper's Bite + Pestilent Volley + Cobra Lash + Poison Trap.",
      "1.0 Buffs: Temporal Chains duration buffed to 8.4–9s extends every Poison stack.",
    ],
    matchers: [
      { re: /New Skill: (?:Viper Strike|Pestilent Volley|Cobra Lash|Poison Trap)/i },
      { re: /Reworked Unique item: Quatl's Molt/i },
      { re: /Reworked Unique item: Thunderstep/i },
      { re: /Reworked Unique item: Windscream/i },
      { re: /^Temporal Chains:/i },
    ],
  },
  {
    id: "tc-pathfinder-explosive-concoction-pragmatism",
    title: "Pragmatism Infinite-Charm Explosive Concoction Pathfinder",
    author: "Theorycraft · 1.0.0",
    updated: "Dec 8, 2026",
    patch: "1.0",
    era: "theorycraft",
    className: "Ranger",
    ascendancy: "Pathfinder",
    role: "Theorycraft · All-Content",
    favorites: "1.0 Mega-Buff",
    skills: ["Explosive Concoction", "Pragmatism", "Keelhaul", "Sustainable Practices", "Running Assault"],
    verdict: "theorycraft",
    verdictReason:
      "Explosive Concoction received a JAW-DROPPING 1.0 buff—100–408% Added Attack Damage Effectiveness (up from 70–185%!), 461–691 base Fire at Lv20, 2m radius, and Mini Flasks jumping to 80–327%—paired with reworked Pragmatism (Charms use no Charges)!",
    engineLoop:
      "Explosive Concoction's Added Attack Damage Effectiveness more than DOUBLED at gem level 20 (185% → 408%), meaning every point of flat added Fire/Elemental damage on rings, gloves, and quiver scales like a 2-handed slam at flask-throwing speed! Reworked Keelhaul generates 1–2 Flask Charges/sec for infinite boss sustain, Running Assault cuts attack MS penalty by 40%, Sustainable Practices turns 60% Evasion into Elemental DR, and reworked Pragmatism gives 200–300% Armour/Evasion + UNLIMITED FREE CHARM TRIGGERS.",
    mappingPlaystyle:
      "Sprint at near-full speed (Running Assault 40% less penalty) chucking 2m-radius Explosive Concoctions—Mini Flasks scatter across stragglers while Pragmatism triggers Freeze/Stun/Rarity/Guard Charms for zero charges.",
    bossingPlaystyle:
      "Stack flat added Fire on gear + Flammability + Exposure, circle-strafe bosses at high speed while Keelhaul passively refills Mana/Life flasks, and carpet-bomb the boss with 408%-effectiveness Explosive Concoctions + Mini Flask overlaps.",
    improvements: [
      "Core 1.0 Buffs: Explosive Concoction 100–408% eff (was 70–185%), Mini Flasks 80–327% eff, 2m radius + Running Assault (40% less MS penalty) + Sustainable Practices (60% Eva → Ele DR).",
      "Core 1.0 Uniques: Reworked Pragmatism (200–300% Armour/Eva + Charms use no Charges) + Keelhaul (1–2 Flask Charges/sec) + Radiant Grief.",
      "Key Supports: Elemental Conflux (20% more Elemental Attack) + Candlemaker (30–50% Fire).",
    ],
    matchers: [
      { re: /Explosive Concoction: Now has 100-408%/i },
      { re: /Explosive Concoction Mini Flasks: now has 80-327%/i },
      { re: /Reworked Unique item: Pragmatism/i },
      { re: /Reworked Unique item: Keelhaul/i },
      { re: /Sustainable Practices Ascendancy/i },
    ],
  },
  {
    id: "tc-pathfinder-shattering-concoction",
    title: "Shattering Concoction Perma-Freeze Crit Pathfinder",
    author: "Theorycraft · 1.0.0",
    updated: "Dec 8, 2026",
    patch: "1.0",
    era: "theorycraft",
    className: "Ranger",
    ascendancy: "Pathfinder",
    role: "Theorycraft · Starter",
    favorites: "1.0 Mega-Buff",
    skills: ["Shattering Concoction", "Pandemonius", "Keelhaul", "Sustainable Practices", "Freeze"],
    verdict: "theorycraft",
    verdictReason:
      "Shattering Concoction jumped to 90–281% effectiveness (was 70–185%), 12% Base Crit, 20% Freeze Duration, and 30% Exposure quality—creating a zero-weapon-cost perma-freeze boss killer with reworked Pandemonius.",
    engineLoop:
      "12% Base Critical Hit Chance on an attack skill with 281% Added Damage Effectiveness means effortless Crit capping without ever buying an expensive bow or spear! Every throw inflicts +30% Exposure and 20% longer Freezes, activating reworked Pandemonius's Cold Resistance bypass on Frozen bosses while Sustainable Practices (60% Evasion → Elemental DR) and Keelhaul (1–2 Flask Charges/sec) solve defense and sustain.",
    mappingPlaystyle:
      "Glide through maps with Running Assault (40% less MS penalty) lobbing Shattering Concoctions—every throw crits, freezes, and shatters whole packs via Herald of Ice while Bounty support refills 5 flask/charm charges on kill.",
    bossingPlaystyle:
      "Chain-freeze pinnacle bosses using 12% base Crit + 20% Freeze Duration + Heart of Ice (Pandemonius); while Frozen, bosses suffer Pandemonius Cold Res bypass + 30% Exposure quality while Keelhaul sustains infinite throws.",
    improvements: [
      "Core 1.0 Buffs: Shattering Concoction 90–281% eff, 12% Base Crit, 20% Freeze Duration, 30% Exposure quality.",
      "Core 1.0 Uniques: Reworked Pandemonius + Keelhaul (1–2 Flask Charges/sec) + Briskwrap (Deflection) or Pragmatism.",
      "Key Supports: Elemental Conflux (20% more Elemental Attack) + Bounty (5 Flask/Charm charges on kill).",
    ],
    matchers: [
      { re: /Shattering Concoction: Now has 90-281%/i },
      { re: /Shattering Concoction: Now has 12% Critical/i },
      { re: /Sustainable Practices Ascendancy/i },
      { re: /Reworked Unique item: Pandemonius/i },
      { re: /Reworked Unique item: Keelhaul/i },
    ],
  },
  {
    id: "tc-pathfinder-fulminating-concoction-shock",
    title: "Fulminating Concoction Over-Shock Pathfinder",
    author: "Theorycraft · 1.0.0",
    updated: "Dec 8, 2026",
    patch: "1.0",
    era: "theorycraft",
    className: "Ranger",
    ascendancy: "Pathfinder",
    role: "Theorycraft · Mapper",
    favorites: "1.0 Buffed",
    skills: ["Fulminating Concoction", "Keelhaul", "Running Assault", "Pragmatism", "Shock"],
    verdict: "theorycraft",
    verdictReason:
      "Fulminating Concoction jumped to 90–281% Added Attack Damage Effectiveness (was 70–185%), 9% Base Crit, and 30% MORE Shock Magnitude from quality—turning Pathfinder into a lightning shock-nuker.",
    engineLoop:
      "Quality on Fulminating Concoction now grants 30% MORE Magnitude of Shock inflicted (instead of mere Shock Chance), allowing massive Shock multipliers on pinnacle bosses. Pair with 281% Added Damage Effectiveness, Keelhaul passive flask charge generation, Running Assault (40% less MS penalty), and Pragmatism (free Charms) for a fast, tanky Lightning Concoction farmer.",
    mappingPlaystyle:
      "Sprint through maps throwing Fulminating Concoctions into dense packs—high-magnitude Shocks amplify Herald of Thunder / lightning chain pops to erase screens on the move.",
    bossingPlaystyle:
      "Open with Conductivity + Fulminating Concoction to apply a huge 30%-more-magnitude Shock on the boss, then spam flask throws while Keelhaul refills charges and Sustainable Practices mitigates 60% of Elemental Damage.",
    improvements: [
      "Core 1.0 Buffs: Fulminating Concoction 90–281% eff, 9% Base Crit, 30% MORE Shock Magnitude quality.",
      "Core 1.0 Uniques: Reworked Keelhaul (1–2 Flask Charges/sec) + Pragmatism (free Charms) + Thunderstep boots.",
      "Key Supports: Elemental Conflux (20% more Elemental Attack) + Catalysing Elements (0.5s CD).",
    ],
    matchers: [
      { re: /Fulminating Concoction: Now has 90-281%/i },
      { re: /Fulminating Concoction: Quality now grants 30% more Magnitude of Shock/i },
      { re: /Running Assault Ascendancy/i },
      { re: /Reworked Unique item: Keelhaul/i },
      { re: /Reworked Unique item: Pragmatism/i },
    ],
  },
  {
    id: "tc-huntress-riptide-blood-rage-spear",
    title: "Riptide & Blood Rage Frozen Snipe Amazon",
    author: "Theorycraft · 1.0.0",
    updated: "Dec 8, 2026",
    patch: "1.0",
    era: "theorycraft",
    className: "Huntress",
    ascendancy: "Amazon",
    role: "Theorycraft · Boss One-Shot",
    favorites: "1.0 New",
    skills: ["Riptide", "Blood Rage", "Snipe", "Sniper's Mark", "Pandemonius"],
    verdict: "theorycraft",
    verdictReason:
      "Combines brand-new 1.0 Unique Riptide Seaglass Spear (121–237 Cold + 25% Extra Cold vs Frozen), new Spear Skill Blood Rage, Sniper's Mark (3 Frenzy Charges on Unique), and buffed Snipe (50% less mana, 2337% Icy Blast!).",
    engineLoop:
      "Riptide gives massive flat Cold + 25% of Damage as Extra Cold against Frozen enemies, which stacks multiplicatively with reworked Pandemonius (Frozen enemies' Cold Resistance treated favourably). Sniper's Mark hands you 3 instant Frenzy Charges on any Unique boss, Blood Rage keeps attack speed & Frenzy capped, and 1.0 Snipe's Icy Blast now scales up to 2337% damage at half the old mana cost!",
    mappingPlaystyle:
      "Activate Blood Rage and pierce packs with Glacial Lance / Spear throws—every enemy freezes instantly via Riptide + Heart of Ice and shatters whole lanes while Blood Rage keeps your Frenzy Charges permanently capped.",
    bossingPlaystyle:
      "Mark the boss with Sniper's Mark for 3 instant Frenzy Charges, freeze it with Riptide to activate both +25% Extra Cold and Pandemonius Cold Res bypass, then release a perfectly timed 2337% Icy Blast Snipe to delete boss phases.",
    improvements: [
      "Core 1.0 Uniques: New Riptide Seaglass Spear + reworked Pandemonius + Blue Flame Bracers (adds Cold→Ignite).",
      "Core 1.0 Skills: New Spear Skill Blood Rage + Sniper's Mark (3 Frenzy on Unique) + buffed Snipe (50% less mana, 2337% Icy Blast).",
      "Key Supports: Elemental Conflux (20% more Elemental Attack) + Embitter (100% cost).",
    ],
    matchers: [
      { re: /New Unique item: Riptide/i },
      { re: /New Spear Skill: Blood Rage/i },
      { re: /^Snipe:/i },
      { re: /^Sniper's Mark:/i },
      { re: /Reworked Unique item: Pandemonius/i },
    ],
  },
];
