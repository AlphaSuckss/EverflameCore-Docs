---
title: "Alex's Caves biomes"
description: "Alex's Caves' cave biomes generate again when Regions Unexplored (through Lithostitched) is installed."
order: 7
---
With [Regions Unexplored](https://www.curseforge.com/minecraft/mc-mods/regions-unexplored) installed,
[Alex's Caves](https://www.curseforge.com/minecraft/mc-mods/alexs-caves-continued) generates none of its cave biomes:
no Magnetic Caves, Primordial Caves, Toxic Caves, Abyssal Chasm, Forlorn Hollows or Candy Cavity. Regions Unexplored
adds its biomes through Lithostitched, which wraps the world's biome source. Alex's Caves then can't tell which world
its biome source belongs to, so it never places a cave biome. This is a known Alex's Caves Continued bug
(issues [#11](https://github.com/Codx-org/AlexsCavesContinued/issues/11),
[#17](https://github.com/Codx-org/AlexsCavesContinued/issues/17) and
[#23](https://github.com/Codx-org/AlexsCavesContinued/issues/23)).

With Alex's Caves and Lithostitched both installed, Everflame Core tells Alex's Caves which world each biome source
belongs to when the world loads, before any chunks generate. The cave biomes then generate as they would without
Regions Unexplored, and `/locate biome` finds them.

Only chunks generated after the fix is in place get cave biomes. Areas players have already explored stay as they
are.

Only the server needs this part.

## Settings

In `config/everflame_core-alexs_caves.toml`, under `[alexs_caves]`:

| Setting | Default | What it does |
|---|---|---|
| `fixCaveBiomes` | `true` | Alex's Caves' cave biomes generate when Lithostitched wraps the world's biomes. Off: Alex's Caves is left as it is. A change needs a server restart. |
