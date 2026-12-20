---
title: "Overgeared"
description: "Forging the pack's metal gear on Overgeared's Smithing Anvil, quality on all gear, and structure loot."
order: 3
---
[Overgeared](https://www.curseforge.com/minecraft/mc-mods/overgeared) adds smithing with heated ingots, a forging
minigame, item quality and blueprints. Out of the box it only covers vanilla gear. Everflame Core brings in the rest
of the pack.

## Forging

Metal weapons, tools and armour from these mods are made on the Smithing Anvil instead of the crafting table:

Aquaculture 2, Darker Depths, Deep Waters, Dwarf's Tyranny, Echoes of Horizons, Farmer's Delight, Fight Club,
Goblin's Tyranny, Kings & Monsters, The Twilight Forest and Wan's Ancient Beasts.

- Ingots go in hot, like Overgeared's own recipes. Gold and gems are forged cold.
- Diamond versions of iron gear take Overgeared's diamond route: a smithing table and a diamond upgrade template.
- Modded ingots such as ironwood, knightmetal and neptunium can be heated.
- Leather, bone and cloth gear stays on the crafting table.

## Quality on all gear

Overgeared only changes the stats of vanilla-style swords and tools by quality. Everflame Core applies quality to
every weapon and piece of armour, including the mace, tridents and modded spears. Gear upgraded on the crafting table,
like a Fiery Sword from an Iron Sword, keeps its quality and maker.

## Structure loot

Overgeared puts steel ingots and diamond upgrade templates in vanilla chests only. Everflame Core adds them to the
pack's structure chests too.

## REI

REI shows every Overgeared recipe: forging, alloy smelting, nether alloy smelting, casting, knapping, cooling and
grinding.

## Jade

Overgeared adds a copper tier between stone and iron, and a steel tier between iron and diamond. Jade doesn't know
them, so it showed an iron pickaxe for iron ore, where copper is enough, and a diamond one for obsidian, where steel
is enough. Everflame Core makes Jade show Overgeared's copper and steel tools instead.

## Settings

In `config/everflame_core-common.toml`, under `[overgeared]`. Run `/reload` after changing recipe settings.

| Setting | Default | What it does |
|---|---|---|
| `enabled` | `true` | Everything on this page. |
| `jadeToolTiers` | `true` | Jade shows copper and steel tools as the tool a block needs. Each player's own setting, applies right away. |
| `forging.<mod id>` | `true` | Forge that mod's gear. `false` gives it back its normal recipes. |
| `forging.keepAsCrafting` | empty | Recipe ids to leave on the crafting table, like `twilightforest:equipment/ironwood_sword`. |
| `forging.heatModdedIngots` | `true` | Modded ingots can be heated. |
| `quality.qualityForAllGear` | `true` | Quality changes the stats of all gear. |
| `quality.keepQualityOnUpgrade` | `true` | Crafting-table upgrades keep quality and maker. |
| `loot.structureLoot` | `true` | Steel and templates in structure chests. |
| `loot.steelIngotChance` | `0.3` | Chance per chest of a steel ingot. |
| `loot.diamondTemplateChance` | `0.08` | Chance per chest of a diamond upgrade template. |
| `loot.lootTables` | the pack's chests | Loot tables that count as structure chests (regular expressions). |
| `loot.excludedLootTables` | pots, brushing, trial spawners | Tables to skip even if they match. |
