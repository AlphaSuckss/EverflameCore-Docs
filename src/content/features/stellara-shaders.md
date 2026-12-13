---
title: "Stellara and shaders"
description: "Keeping Stellara's sky visible with an Iris shader pack."
order: 1
---
Stellara adds night skies with stars, auroras, planets and
constellations. With an Iris shader pack on, most of that sky disappears or turns dark, because the pack repaints the
sky.

Everflame Core draws Stellara's sky itself and blends it into the shader pack's sky, in the Overworld, the End and the
Nether.

Tested with Complementary Unbound r5.10.1 and Euphoria Patches 1.11.7.

## Settings

In `config/everflame_core-client.toml`, or in game under Mods, Everflame Core, Config. Each player has their own.

| Setting | Default | What it does |
|---|---|---|
| `stellaraShaderFix` | `true` | Draw Stellara's sky so shader packs keep it. |
| `stellaraShaderBrightness` | `1.0` | How bright the sky is while a shader pack is on, from `0` to `4`. |
| `stellaraLateDimensions` | `the_end`, `the_nether` | Dimensions where the pack repaints the whole sky, so the sky is drawn later there. |

> [!NOTE]
> Stellara's Nether sky is only visible above the bedrock roof.
